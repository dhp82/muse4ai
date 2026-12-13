import { mkdirSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { setTimeout as sleep } from "node:timers/promises";
import { pathToFileURL } from "node:url";
import { canRetry, museClient, RequestError, telegramClient } from "./clients.mjs";
import { classifyMessage, findAssignment } from "./messages.mjs";

const POLL_INTERVAL = 5000;
const TERMINAL = new Set(["succeeded", "done", "failed", "cancelled", "needs_review"]);
const SUCCESS = new Set(["succeeded", "done"]);
const HELP = [
  "Bạn muốn làm gì hôm nay? Cứ nhắn như đang trò chuyện.",
  "Bạn có thể hỏi một câu, nhờ tạo ảnh hoặc video, hay giao việc cho một nhân viên Muse.",
].join("\n");

export function openStore(file) {
  const db = new DatabaseSync(file);
  try {
    db.exec(`
      PRAGMA locking_mode = EXCLUSIVE;
      BEGIN EXCLUSIVE;
      CREATE TABLE IF NOT EXISTS telegram_updates (
        update_id INTEGER PRIMARY KEY,
        received_at INTEGER NOT NULL,
        kind TEXT,
        work_id TEXT,
        progress INTEGER NOT NULL DEFAULT 0,
        next_check INTEGER NOT NULL DEFAULT 0,
        finished INTEGER NOT NULL,
        chat_prompt TEXT
      );
      CREATE TABLE IF NOT EXISTS telegram_conversation (
        slot INTEGER PRIMARY KEY CHECK (slot = 1),
        conversation_id TEXT
      );
      INSERT OR IGNORE INTO telegram_conversation (slot) VALUES (1);
    `);
    if (!db.prepare("PRAGMA table_info(telegram_updates)").all().some((column) => column.name === "chat_prompt")) {
      db.exec("ALTER TABLE telegram_updates ADD COLUMN chat_prompt TEXT");
    }
    db.exec("COMMIT");
  } catch (error) {
    db.close();
    if (error.errcode === 5) throw new Error("Đã có một bot dùng cơ sở dữ liệu này.");
    throw error;
  }
  const seen = db.prepare("SELECT 1 FROM telegram_updates WHERE update_id = ?");
  const save = db.prepare("INSERT OR IGNORE INTO telegram_updates (update_id, received_at, kind, work_id, finished) VALUES (?, ?, ?, ?, ?)");
  const queue = db.prepare("INSERT OR IGNORE INTO telegram_updates (update_id, received_at, kind, chat_prompt, finished) VALUES (?, ?, ?, ?, 0)");
  const attach = db.prepare("UPDATE telegram_updates SET work_id = ?, chat_prompt = NULL WHERE update_id = ?");
  const context = db.prepare("SELECT conversation_id FROM telegram_conversation WHERE slot = 1");
  const setContext = db.prepare("UPDATE telegram_conversation SET conversation_id = ? WHERE slot = 1");
  // Muse accepts one turn at a time in a conversation. A reset is ordered with chat turns.
  const due = db.prepare(`
    SELECT u.* FROM telegram_updates u
    WHERE u.finished = 0 AND u.next_check <= ?
      AND (u.kind NOT IN ('chat', 'reset') OR u.update_id = (
        SELECT update_id FROM telegram_updates
        WHERE finished = 0 AND kind IN ('chat', 'reset')
        ORDER BY received_at, update_id LIMIT 1
      ))
    ORDER BY u.next_check, u.update_id LIMIT 4
  `);
  const defer = db.prepare("UPDATE telegram_updates SET next_check = ? WHERE update_id = ?");
  const progress = db.prepare("UPDATE telegram_updates SET progress = ? WHERE update_id = ?");
  const finish = db.prepare("UPDATE telegram_updates SET finished = 1, chat_prompt = NULL WHERE update_id = ?");
  const prune = db.prepare("DELETE FROM telegram_updates WHERE finished = 1 AND received_at < ?");
  return {
    seen: (id) => !!seen.get(id),
    save: (id, kind = null, workId = null) => save.run(id, Date.now(), kind, workId, workId === null ? 1 : 0),
    queue: (id, kind, prompt = null) => queue.run(id, Date.now(), kind, prompt),
    attach: (id, workId) => attach.run(workId, id),
    context: () => context.get().conversation_id,
    setContext: (id) => setContext.run(id),
    due: () => due.all(Date.now()),
    defer: (id, ms) => defer.run(Date.now() + ms, id),
    progress: (id, index) => progress.run(index, id),
    finish: (id) => finish.run(id),
    prune: () => prune.run(Date.now() - 2 * 86_400_000),
    close: () => db.close(),
  };
}

function retryDelay(error, fallback) {
  return Math.max(fallback, (error.retryAfter || 0) * 1000);
}

function describeError(error) {
  if (error instanceof RequestError && error.service === "Muse4AI") return error.message.slice(0, 600);
  return "Không kết nối được với Muse4AI. Hãy kiểm tra ứng dụng và máy chủ API.";
}

function fileName(file) {
  return String(file.filename || file.name || file.asset_id || "muse4ai")
    .replace(/[/\\\u0000-\u001f\u007f]/g, "_").slice(0, 180);
}

export function createBot({ telegram, muse, store, tokenId, userId, signal, log = console.error }) {
  const tell = (text) => telegram.sendText(userId, text);
  const requestId = (updateId) => `telegram-${tokenId}-${updateId}`;

  async function reply(text) {
    try {
      await tell(text);
    } catch (error) {
      if (!signal.aborted) log(error instanceof RequestError ? `Telegram: HTTP ${error.status}` : "Không gửi được phản hồi Telegram.");
    }
  }

  async function handleUpdate(update) {
    const m = update.message;
    if (m?.chat?.type !== "private" || m.chat.id !== userId || m.from?.id !== userId || typeof m.text !== "string") return;
    if (!m.text.trim() || store.seen(update.update_id)) return;
    const work = classifyMessage(m.text);
    if (work.kind === "chat" || work.kind === "reset") {
      store.queue(update.update_id, work.kind, work.body?.prompt);
      return;
    }
    if (work.kind === "image" || work.kind === "video" || work.kind === "assign" || work.kind === "mention") {
      const kind = work.kind === "assign" || work.kind === "mention" ? "task" : work.kind;
      let id;
      try {
        const body = kind === "task" ? findAssignment(work.nameAndPrompt ?? work.prompt, await muse.employees()) : work.body;
        if (!body) {
          if (work.kind === "mention") {
            store.queue(update.update_id, "chat", work.prompt);
            return;
          }
          store.save(update.update_id);
          await reply("Mình chưa xác định được nhân viên hoặc nội dung. Bạn nhắn lại theo ví dụ «Giao cho Biên kịch: viết ba câu mở đầu» nhé.");
          return;
        }
        id = await muse.submit(kind, body, requestId(update.update_id));
      } catch (error) {
        if (signal.aborted) throw error;
        // A connection can fail after the app accepted the job. Retry the same incoming update and key.
        if (canRetry(error)) throw error;
        store.save(update.update_id);
        await reply(describeError(error));
        return;
      }
      store.save(update.update_id, kind, id);
      await reply(`Mình đã gửi yêu cầu sang Muse4AI. Mã việc ${id}, mình sẽ gửi kết quả ở đây.`);
      return;
    }
    store.save(update.update_id);
    if (work.kind === "status") {
      let info;
      try {
        info = await muse.status();
      } catch (error) {
        await reply(describeError(error));
        return;
      }
      await reply(`Muse4AI ${info.version}\nTài khoản sẵn sàng: ${info.accounts.ready}/${info.accounts.total}\nJob chưa xong của bot: ${info.key.unfinished_jobs}`);
    } else {
      await reply(HELP);
    }
  }

  async function deliver(row) {
    const { update_id: updateId, kind } = row;
    if (kind === "reset") {
      store.setContext(null);
      await tell("Mình đã bắt đầu cuộc trò chuyện mới.");
      store.finish(updateId);
      return;
    }
    let id = row.work_id;
    if (!id) {
      const conversation = store.context();
      const body = { kind: "chat", prompt: row.chat_prompt, ...(conversation ? { conversation_id: conversation } : {}) };
      id = await muse.submit(kind, body, requestId(updateId));
      store.attach(updateId, id);
    }
    const work = await muse.read(kind, id);
    if (!TERMINAL.has(work.status)) return;
    const success = SUCCESS.has(work.status);
    if (success && kind === "chat" && work.conversation_id) store.setContext(work.conversation_id);
    const text = success ? work.result?.text?.trim() : "";
    const heading = [`${id} · ${work.label || work.status}`, work.error?.message || work.note, work.status === "needs_review" ? "Mở Muse4AI để xem lại lượt này." : ""]
      .filter(Boolean).join("\n");
    const conversational = kind === "chat" && !!text;
    const truncated = work.result?.truncated || work.result?.text_truncated;
    const note = truncated ? "\nCâu trả lời trong API đã được rút gọn. Xem các tệp kết quả trong Muse4AI để đọc đầy đủ." : "";
    const inline = text && (conversational ? text.length : heading.length + text.length + 2) + note.length <= 4000;
    if (row.progress === 0) {
      const message = inline ? (conversational ? text : `${heading}\n\n${text}`) : heading;
      await tell(message.slice(0, 4000 - note.length) + note);
      store.progress(updateId, 1);
    }
    if (!success) {
      store.finish(updateId);
      return;
    }
    let part = 1;
    if (text && !inline) {
      if (row.progress <= part) {
        await telegram.sendFile(userId, `${id}.txt`, new Blob([text], { type: "text/plain" }));
        store.progress(updateId, part + 1);
      }
      part++;
    }
    const files = kind === "task" ? work.result?.files : work.outputs;
    for (const file of files ?? []) {
      if (row.progress <= part) {
        const name = fileName(file);
        let blob = null;
        if (file.download_url) {
          try {
            blob = await muse.download(file);
          } catch (error) {
            if (canRetry(error)) throw error;
          }
        }
        if (blob) await telegram.sendFile(userId, name, blob);
        else await tell(`${id} · Không thể gửi tệp ${name} qua Telegram. Bạn có thể mở tệp trong Muse4AI.`);
        store.progress(updateId, part + 1);
      }
      part++;
    }
    store.finish(updateId);
  }

  async function flush() {
    for (const row of store.due()) {
      if (signal.aborted) return;
      store.defer(row.update_id, POLL_INTERVAL);
      try {
        await deliver(row);
      } catch (error) {
        if (signal.aborted) return;
        if (canRetry(error)) {
          store.defer(row.update_id, retryDelay(error, 15_000));
        } else {
          store.finish(row.update_id);
          const prefix = row.work_id ? `${row.work_id} · ` : "";
          if (error.service === "Muse4AI") {
            const reset = row.kind === "chat" && error.status === 404 && store.context()
              ? " Bạn có thể nhắn «Bắt đầu cuộc trò chuyện mới»." : "";
            await reply(prefix + describeError(error) + reset);
          } else await reply(prefix + "Telegram không nhận được kết quả. Bạn có thể xem trong Muse4AI.");
        }
      }
    }
  }

  async function run() {
    let offset;
    let failedAttempts = 0;
    while (!signal.aborted) {
      await flush();
      try {
        const updates = await telegram.getUpdates(offset, 3);
        if (!updates.length) offset = undefined;
        else store.prune();
        for (const update of updates) {
          if (signal.aborted) return;
          await handleUpdate(update);
          offset = update.update_id + 1;
        }
        failedAttempts = 0;
      } catch (error) {
        if (signal.aborted) return;
        if (!canRetry(error)) throw error;
        failedAttempts++;
        log(error instanceof RequestError ? `${error.service}: HTTP ${error.status}. Sẽ thử lại.` : "Mất kết nối. Sẽ thử lại.");
        await sleep(retryDelay(error, Math.min(30_000, 1000 * 2 ** Math.min(failedAttempts, 5))), undefined, { signal }).catch(() => {});
      }
    }
  }
  return { handleUpdate, flush, run };
}

export function readConfig(env) {
  const token = env.TELEGRAM_BOT_TOKEN?.trim();
  const tokenId = /^(\d+):[A-Za-z0-9_-]+$/.exec(token ?? "")?.[1];
  if (!tokenId) throw new Error("Đặt TELEGRAM_BOT_TOKEN từ BotFather.");
  const userId = Number(env.TELEGRAM_USER_ID);
  if (!Number.isSafeInteger(userId) || userId <= 0) throw new Error("Đặt TELEGRAM_USER_ID bằng user ID Telegram của bạn.");
  const key = env.MUSE4AI_KEY?.trim();
  if (!key?.startsWith("msk_")) throw new Error("Đặt MUSE4AI_KEY bằng khoá quyền Tạo và huỷ trong Muse4AI.");
  const url = URL.parse(env.MUSE4AI_URL || "http://127.0.0.1:47821");
  if (
    !url || url.protocol !== "http:" || !["127.0.0.1", "localhost", "[::1]"].includes(url.hostname) ||
    url.username || url.password || !["/", "/v1", "/v1/"].includes(url.pathname) || url.search || url.hash
  ) {
    throw new Error("MUSE4AI_URL phải là địa chỉ HTTP loopback của Muse4AI, ví dụ http://127.0.0.1:47821.");
  }
  return { token, tokenId, userId, key, origin: url.origin };
}

async function main() {
  try {
    process.loadEnvFile(".env.telegram");
  } catch (error) {
    if (error.code !== "ENOENT") throw new Error("Không đọc được .env.telegram.");
  }
  const config = readConfig(process.env);
  const root = process.platform === "win32"
    ? process.env.LOCALAPPDATA || os.homedir()
    : process.env.XDG_STATE_HOME || path.join(os.homedir(), ".local", "state");
  const dir = path.join(root, "muse4ai-telegram");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const store = openStore(path.join(dir, `${config.tokenId}-${config.userId}.sqlite`));
  const controller = new AbortController();
  const stop = () => controller.abort();
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
  try {
    const signal = controller.signal;
    const telegram = telegramClient(config.token, signal);
    const muse = museClient(config.origin, config.key, signal);
    console.log("Bot đang chờ lệnh Telegram.");
    await createBot({ ...config, signal, telegram, muse, store }).run();
  } finally {
    store.close();
    process.off("SIGINT", stop);
    process.off("SIGTERM", stop);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((error) => {
    if (error instanceof RequestError && error.service === "Telegram" && error.status === 409) {
      console.error("Telegram đang dùng webhook hoặc một tiến trình khác đang nhận cập nhật cho bot này.");
    } else {
      console.error(error instanceof RequestError ? `${error.service}: HTTP ${error.status}` : error.message);
    }
    process.exitCode = 1;
  });
}
