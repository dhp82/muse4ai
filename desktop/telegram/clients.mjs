const MAX_FILE_BYTES = 50_000_000;

export class RequestError extends Error {
  constructor(service, status, detail = "", retryAfter = 0) {
    super(detail || `${service}: HTTP ${status}`);
    this.service = service;
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

export function canRetry(error) {
  return !(error instanceof RequestError) || error.status === 429 || error.status >= 500;
}

async function request(url, options, signal, timeout, fetchFn) {
  return fetchFn(url, {
    ...options,
    redirect: "error",
    signal: AbortSignal.any([signal, AbortSignal.timeout(timeout)]),
  });
}

export function telegramClient(token, signal, fetchFn = fetch) {
  async function call(method, body, timeout = 15_000) {
    const options = body instanceof FormData
      ? { method: "POST", body }
      : { method: "POST", body: JSON.stringify(body), headers: { "Content-Type": "application/json" } };
    const res = await request(`https://api.telegram.org/bot${token}/${method}`, options, signal, timeout, fetchFn);
    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      throw new RequestError("Telegram", data?.error_code ?? (res.ok ? 502 : res.status), "", data?.parameters?.retry_after);
    }
    return data.result;
  }
  return {
    getUpdates: (offset, timeout) => call("getUpdates", { offset, timeout, allowed_updates: ["message"], limit: 20 }, (timeout + 10) * 1000),
    sendText: (chatId, text) => call("sendMessage", { chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
    sendFile(chatId, name, file) {
      const form = new FormData();
      const video = file.type === "video/mp4";
      form.set("chat_id", String(chatId));
      form.set(video ? "video" : "document", file, name);
      return call(video ? "sendVideo" : "sendDocument", form, 120_000);
    },
  };
}

export function museClient(origin, key, signal, fetchFn = fetch) {
  const auth = { Authorization: `Bearer ${key}`, "Accept-Language": "vi" };
  async function json(path, body, idempotencyKey) {
    const headers = { ...auth, Accept: "application/json" };
    const options = { headers };
    if (body !== undefined) {
      headers["Content-Type"] = "application/json";
      headers["Idempotency-Key"] = idempotencyKey;
      options.method = "POST";
      options.body = JSON.stringify(body);
    }
    const res = await request(origin + path, options, signal, 10_000, fetchFn);
    const data = await res.json().catch(() => null);
    if (!res.ok || !data) {
      throw new RequestError("Muse4AI", res.ok ? 502 : res.status, data?.detail, Number(res.headers.get("retry-after")) || 0);
    }
    return data;
  }
  return {
    status: () => json("/v1/status"),
    async employees() {
      const data = await json("/v1/employees");
      if (!Array.isArray(data.employees)) throw new RequestError("Muse4AI", 502);
      return data.employees;
    },
    async submit(kind, payload, requestId) {
      const data = await json(kind === "task" ? "/v1/tasks" : "/v1/jobs", payload, requestId);
      const id = kind === "task" ? data.task?.id : data.jobs?.[0]?.id;
      if (!id) throw new RequestError("Muse4AI", 502);
      return id;
    },
    async read(kind, id) {
      const data = await json(`/v1/${kind === "task" ? "tasks" : "jobs"}/${encodeURIComponent(id)}`);
      const work = kind === "task" ? data.task : data;
      if (!work?.status) throw new RequestError("Muse4AI", 502);
      return work;
    },
    async download(file) {
      if (file.bytes > MAX_FILE_BYTES) return null;
      const url = new URL(file.download_url, origin);
      if (url.origin !== origin || url.username || url.password || !/^\/v1\/assets\/[^/]+\/content$/.test(url.pathname)) {
        throw new RequestError("Muse4AI", 400);
      }
      const res = await request(url, { headers: auth }, signal, 60_000, fetchFn);
      if (!res.ok || !res.body) {
        await res.body?.cancel();
        throw new RequestError("Muse4AI", res.ok ? 502 : res.status);
      }
      if (Number(res.headers.get("content-length")) > MAX_FILE_BYTES) {
        await res.body.cancel();
        return null;
      }
      const parts = [];
      let size = 0;
      const reader = res.body.getReader();
      try {
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          size += value.byteLength;
          if (size > MAX_FILE_BYTES) {
            await reader.cancel();
            return null;
          }
          parts.push(value);
        }
      } finally {
        reader.releaseLock();
      }
      return new Blob(parts, { type: file.mime ?? "application/octet-stream" });
    },
  };
}
