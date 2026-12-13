import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { afterEach, expect, it, vi } from "vitest";
import { createBot, openStore, readConfig } from "../telegram/bot.mjs";
import { museClient, telegramClient } from "../telegram/clients.mjs";
import { classifyMessage, findAssignment } from "../telegram/messages.mjs";
import { FakeHttpChannel } from "../src/main/adapter/fakeGateway";
import { makeApi } from "./apiHelpers";
import { seedAccounts, settle } from "./helpers";
import { makeStaffHarness } from "./staffHarness";

const userId = 12345;
const signal = new AbortController().signal;
const update = (id, text, from = userId, type = "private") => ({
  update_id: id,
  message: { text, from: { id: from }, chat: { id: userId, type } },
});

let h;
let rig;
let store;
afterEach(async () => {
  store?.close();
  store = undefined;
  await rig?.close();
  rig = undefined;
  if (h) {
    await h.staff.idle();
    await h.coord.stop();
    h.close();
    h = undefined;
  }
});

it("accepts plain private messages only from the owner, through the actual jobs and tasks API", async () => {
  h = makeStaffHarness();
  const [account] = await seedAccounts(h, ["Tài khoản nhân viên", "Tài khoản Studio"]);
  FakeHttpChannel.fsOf(account).seed("IDENTITY.md", "Biên kịch");
  const employee = await h.staff.createFromAccount({ name: "Biên kịch", accountId: account });
  rig = await makeApi(h, { deps: { staff: { employees: h.staff, tasks: h.tasks } } });
  store = openStore(":memory:");
  const muse = museClient(rig.base, rig.gen, signal);
  const telegram = { sendText: vi.fn(), sendFile: vi.fn() };
  const bot = createBot({ muse, telegram, store, userId, tokenId: "100", signal });
  await bot.handleUpdate(update(1, "Xin chào từ người lạ", 54321));
  await bot.handleUpdate(update(2, "Tạo ảnh từ nhóm", userId, "group"));
  expect(telegram.sendText).not.toHaveBeenCalled();

  await bot.handleUpdate(update(3, "Xin chào"));
  await bot.handleUpdate(update(3, "Xin chào"));
  await bot.handleUpdate(update(4, "Nhờ Biên kịch viết kịch bản"));
  expect(telegram.sendText).toHaveBeenCalledTimes(1);
  const pending = store.due();
  expect(pending).toHaveLength(2);
  const taskId = pending.find((row) => row.kind === "task").work_id;
  await bot.flush();
  const jobs = await rig.req("GET", "/v1/jobs", { token: rig.gen });
  expect(jobs.json.jobs).toMatchObject([{ kind: "chat", prompt: "Xin chào" }]);
  const task = await muse.read("task", taskId);
  expect(task).toMatchObject({ employee: { handle: employee.handle }, prompt: "viết kịch bản" });
  await settle(h);
  expect(await muse.read("task", task.id)).toMatchObject({ status: "done", result: { text: expect.any(String) } });
  store.defer(3, 0);
  store.defer(4, 0);
  await bot.flush();
  expect(telegram.sendText).toHaveBeenCalledTimes(3);
  expect(telegram.sendText).toHaveBeenCalledWith(userId, "Trả lời: Xin chào");
  expect(store.due()).toEqual([]);
});

it("uploads a real Muse4AI output to Telegram as a file and keeps its delivery state after reopen", async () => {
  h = makeStaffHarness();
  await seedAccounts(h, ["Tài khoản thử"]);
  rig = await makeApi(h);
  const db = path.join(h.dir, "telegram.sqlite");
  store = openStore(db);
  expect(() => openStore(db)).toThrow("Đã có một bot");
  const muse = museClient(rig.base, rig.gen, signal);
  const calls = [];
  let rejectedUpload = false;
  const telegram = telegramClient("100:mock", signal, async (url, options) => {
    calls.push({ url, options });
    if (url.endsWith("/sendDocument") && !rejectedUpload) {
      rejectedUpload = true;
      return Response.json({ ok: false, error_code: 429, parameters: { retry_after: 5 } }, { status: 429 });
    }
    return Response.json({ ok: true, result: {} });
  });
  const start = () => createBot({ muse, telegram, store, userId, tokenId: "100", signal });
  await start().handleUpdate(update(1, "Bạn có thể tạo giúp mình một ảnh cốc cà phê không?"));
  const [row] = store.due();
  expect(row).toBeDefined();
  await settle(h);
  expect(await muse.read(row.kind, row.work_id)).toMatchObject({ status: "succeeded" });
  store.close();
  store = openStore(db);
  const restarted = start();
  await restarted.handleUpdate(update(1, "Bạn có thể tạo giúp mình một ảnh cốc cà phê không?"));
  await restarted.flush();
  store.close();
  store = openStore(db);
  store.defer(row.update_id, 0);
  await start().flush();
  await start().flush();
  expect(calls.map(({ url }) => url.split("/").at(-1))).toEqual(["sendMessage", "sendMessage", "sendDocument", "sendDocument"]);
  const form = calls[3].options.body;
  expect(form.get("chat_id")).toBe(String(userId));
  expect(form.get("document").size).toBeGreaterThan(0);
  expect(store.due()).toEqual([]);
});

it("polls Telegram and acknowledges the update only after recording the accepted job", async () => {
  store = openStore(":memory:");
  const abort = new AbortController();
  const requests = [];
  const telegram = telegramClient("100:mock", abort.signal, async (url, { body }) => {
    const method = url.split("/").at(-1);
    const input = JSON.parse(body);
    requests.push([method, input]);
    if (method === "getUpdates" && input.offset === undefined) {
      return Response.json({ ok: true, result: [update(15, "Làm một video mưa đêm")] });
    }
    if (method === "getUpdates") {
      expect(store.seen(15)).toBe(true);
      abort.abort();
      return Response.json({ ok: true, result: [] });
    }
    return Response.json({ ok: true, result: {} });
  });
  const muse = { submit: vi.fn().mockResolvedValue("J-15"), read: vi.fn().mockResolvedValue({ status: "running" }) };
  await createBot({ muse, telegram, store, userId, tokenId: "100", signal: abort.signal }).run();
  expect(requests.map(([method]) => method)).toEqual(["getUpdates", "sendMessage", "getUpdates"]);
  expect(requests[2][1]).toMatchObject({ offset: 16, allowed_updates: ["message"] });
});

it("reuses the same idempotency key when submission has an uncertain result", async () => {
  store = openStore(":memory:");
  const submit = vi.fn().mockRejectedValueOnce(new TypeError("fetch failed")).mockResolvedValueOnce("J-1");
  const telegram = { sendText: vi.fn() };
  const bot = createBot({ muse: { submit }, telegram, store, userId, tokenId: "100", signal });
  const event = update(25, "Làm một video mưa đêm");
  await expect(bot.handleUpdate(event)).rejects.toThrow("fetch failed");
  await bot.handleUpdate(event);
  expect(submit.mock.calls[0]).toEqual(submit.mock.calls[1]);
  expect(submit.mock.calls[1][2]).toBe("telegram-100-25");
  expect(telegram.sendText).toHaveBeenCalledTimes(1);
});

it("keeps follow-up turns in the same Muse conversation after restart and orders a natural-language reset", async () => {
  h = makeStaffHarness();
  await seedAccounts(h, ["Tài khoản thử"]);
  rig = await makeApi(h);
  const db = path.join(h.dir, "telegram-chat.sqlite");
  const telegram = { sendText: vi.fn() };
  const muse = museClient(rig.base, rig.gen, signal);
  const start = () => createBot({ muse, telegram, store, userId, tokenId: "100", signal });
  store = openStore(db);
  const bot = start();
  await bot.handleUpdate(update(1, "Mình đang viết giới thiệu cho một quán cà phê."));
  await bot.handleUpdate(update(2, "Viết ngắn hơn nhé."));
  await bot.flush();
  store.defer(1, 0);
  const [first] = store.due();
  expect(first).toMatchObject({ update_id: 1, chat_prompt: null });
  expect(store.due()).toHaveLength(1);
  await settle(h);
  store.close();
  store = openStore(db);
  const restarted = start();
  await restarted.flush();
  const conversation = store.context();
  expect(conversation).toEqual(expect.any(String));
  await restarted.handleUpdate(update(3, "Bắt đầu cuộc trò chuyện mới"));
  await restarted.handleUpdate(update(4, "Cho mình một ý tưởng khác."));
  await restarted.flush();
  store.defer(2, 0);
  const [followUp] = store.due();
  expect(await muse.read("chat", followUp.work_id)).toMatchObject({ conversation_id: conversation, prompt: "Viết ngắn hơn nhé." });
  await settle(h);
  await restarted.flush();
  await restarted.flush();
  expect(store.context()).toBe(null);
  expect(telegram.sendText).toHaveBeenCalledWith(userId, "Mình đã bắt đầu cuộc trò chuyện mới.");
  await restarted.flush();
  await settle(h);
  store.defer(4, 0);
  await restarted.flush();
  expect(store.context()).toEqual(expect.any(String));
  expect(store.context()).not.toBe(conversation);
});

it("recognizes clear requests without turning questions about media into generation jobs", () => {
  expect(classifyMessage("Tạo ảnh bằng cách nào?").kind).toBe("chat");
  expect(classifyMessage("Tạo ảnh được không?").kind).toBe("chat");
  expect(classifyMessage("Làm sao để tạo một video?").kind).toBe("chat");
  expect(classifyMessage("Tạo giúp mình một đoạn video trời mưa").kind).toBe("video");
  expect(classifyMessage("Cho mình một tấm ảnh trời mưa").kind).toBe("image");
  expect(classifyMessage("Nhờ bạn giải thích chủ đề này").kind).toBe("chat");
  expect(classifyMessage("Muse4AI đang hoạt động không?").kind).toBe("status");
  const employees = [{ name: "Biên", handle: "bien" }, { name: "Biên kịch", handle: "bien-kich" }];
  expect(findAssignment("Bien kich: viết mở đầu", employees)).toEqual({ employee: "bien-kich", prompt: "viết mở đầu" });
  expect(findAssignment("Biên kịch", employees)).toBe(null);
});

it("opens the original bot database without dropping tracked jobs", () => {
  h = makeStaffHarness();
  const file = path.join(h.dir, "telegram-original.sqlite");
  const old = new DatabaseSync(file);
  old.exec(`
    CREATE TABLE telegram_updates (
      update_id INTEGER PRIMARY KEY, received_at INTEGER NOT NULL,
      kind TEXT, work_id TEXT, progress INTEGER NOT NULL DEFAULT 0,
      next_check INTEGER NOT NULL DEFAULT 0, finished INTEGER NOT NULL
    );
    INSERT INTO telegram_updates (update_id, received_at, kind, work_id, finished) VALUES (1, 0, 'image', 'J-old', 0);
  `);
  old.close();
  store = openStore(file);
  expect(store.due()).toMatchObject([{ work_id: "J-old", chat_prompt: null }]);
  expect(store.context()).toBe(null);
  store.queue(2, "chat", "Xin chào!");
  expect(store.due()).toMatchObject([{ update_id: 1 }, { update_id: 2, chat_prompt: "Xin chào!" }]);
});

it("refuses remote Muse4AI endpoints and never follows a file link off the configured origin", async () => {
  expect(() => readConfig({ TELEGRAM_BOT_TOKEN: "100:mock", TELEGRAM_USER_ID: "12345", MUSE4AI_KEY: "msk_fake", MUSE4AI_URL: "http://example.invalid" })).toThrow("loopback");
  const fetchFn = vi.fn();
  const muse = museClient("http://127.0.0.1:47821", "msk_fake", signal, fetchFn);
  await expect(muse.download({ download_url: "http://example.invalid/v1/assets/id/content", bytes: 1 })).rejects.toMatchObject({ status: 400 });
  await expect(muse.download({ download_url: "/v1/assets/id/content", bytes: 50_000_001 })).resolves.toBe(null);
  expect(fetchFn).not.toHaveBeenCalled();
});

