import type { IncomingMessage, ServerResponse } from "node:http";
import {
  SCOPE_LABEL,
  authorizationServerMetadata,
  bearerChallenge,
  parseForm,
  protectedResourceMetadata,
  type OAuthScope,
} from "../../../shared/api/oauth";
import { tl, type Locale } from "../../../shared/i18n";
import { OAuthError, oauthProblem, type ConsentView, type OAuthService } from "./service";

// The browser half of the authorization server (spec rev 8 R131–R141). Every page here is self-contained:
// no external script, style or font, so nothing a registered app says can reach the user's machine.
// Texts are Vietnamese source strings (R120–R122); the request's locale is already set by the API server.

const HEADERS: Record<string, string> = {
  "Cache-Control": "no-store",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "X-Frame-Options": "DENY",
  "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'",
};

/**
 * Pages that carry the consent form (Build 4.0 AC-OAU-01). Under `no-referrer` a browser serialises the origin of a
 * form POST as `Origin: null` (Fetch, "serializing a request origin"), which the API's own-origin gate (R33) rightly
 * refuses — so the right code still ended in 403 `origin_forbidden`. `same-origin` lets the form name this app as its
 * origin and still sends neither `Referer` nor a usable `Origin` to any other site.
 */
const PAGE_HEADERS: Record<string, string> = { ...HEADERS, "Referrer-Policy": "same-origin" };

const OAUTH_BODY_MAX = 64 * 1024;

const esc = (s: string): string =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const page = (locale: Locale, title: string, body: string, head = ""): string => `<!doctype html>
<html lang="${locale}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">${head}
<title>${esc(title)}</title>
<style>
  :root { color-scheme: light dark; }
  * { box-sizing: border-box; }
  body { margin: 0; padding: 24px 16px; font: 15px/1.55 ui-sans-serif, system-ui, "Segoe UI", sans-serif;
         background: #f6f7fb; color: #14161f; display: flex; justify-content: center; }
  .card { width: 100%; max-width: 430px; background: #fff; border: 1px solid #e6e8f0; border-radius: 18px;
          padding: 26px 24px; box-shadow: 0 12px 34px rgba(20,22,31,.08); }
  h1 { font-size: 19px; margin: 0 0 6px; letter-spacing: -0.2px; }
  p { margin: 8px 0; color: #4a4f61; }
  .tag { display: inline-block; font-size: 11.5px; text-transform: uppercase; letter-spacing: .08em;
         color: #6b7280; margin-bottom: 10px; }
  .row { display: flex; justify-content: space-between; gap: 12px; padding: 9px 0; border-top: 1px solid #eef0f6; font-size: 14px; }
  .row b { font-weight: 600; text-align: right; word-break: break-all; }
  ul { margin: 6px 0 0; padding: 0; list-style: none; }
  li { padding: 7px 0 7px 22px; position: relative; color: #2a2e3b; font-size: 14px; }
  li:before { content: ""; position: absolute; left: 2px; top: 13px; width: 8px; height: 8px; border-radius: 50%; background: #6c5ce7; }
  .code { margin: 18px 0 4px; }
  .code label { display: block; font-size: 13px; color: #4a4f61; margin-bottom: 6px; }
  input { width: 100%; padding: 11px 13px; font-size: 19px; letter-spacing: .28em; text-align: center;
          border: 1px solid #d5d9e6; border-radius: 11px; background: #fbfbfe; }
  input:focus { outline: 2px solid #6c5ce7; outline-offset: 1px; }
  .grant { display: flex; gap: 10px; align-items: flex-start; margin: 14px 0 0; padding: 11px 12px; border: 1px solid #fed7aa; background: #fff7ed; border-radius: 11px; font-size: 13.5px; color: #7c2d12; cursor: pointer; }
  .grant input { width: 18px; height: 18px; flex: none; margin: 1px 0 0; padding: 0; letter-spacing: 0; accent-color: #6c5ce7; }
  .grant small { display: block; margin-top: 3px; font-size: 12.5px; color: #9a3412; }
  .hint { font-size: 12.5px; color: #6b7280; margin: 6px 0 0; }
  .btns { display: flex; gap: 10px; margin-top: 18px; }
  button, .btns a { flex: 1; padding: 11px 14px; font: inherit; font-weight: 600; border-radius: 11px; cursor: pointer; }
  .btns a { text-align: center; text-decoration: none; }
  .btns a:focus-visible, button:focus-visible { outline: 2px solid #14161f; outline-offset: 2px; }
  .ok { background: #6c5ce7; color: #fff; border: 1px solid #6c5ce7; }
  .no { background: #fff; color: #4a4f61; border: 1px solid #d5d9e6; }
  .warn { background: #fff7ed; border: 1px solid #fed7aa; color: #7c2d12; border-radius: 11px; padding: 10px 12px; font-size: 13.5px; margin: 14px 0 0; }
</style></head><body><main class="card">${body}</main></body></html>`;

function consentHtml(locale: Locale, v: ConsentView, error: string | null, staffTicked = false): string {
  const title = tl(locale, "Kết nối {client} với Muse4AI", { client: v.clientName });
  // Build 4.0 AC-API-04 — the permission that reaches the employees is never part of the plain list: the user grants
  // it with its own box (not ticked to begin with), so approving in a hurry gives the app everything else but that.
  const scopes = v.scopes
    .filter((sc) => sc !== "staff")
    .map((sc: OAuthScope) => `<li>${esc(tl(locale, SCOPE_LABEL[sc]))}</li>`)
    .join("");
  const staff = v.scopes.includes("staff")
    ? `<label class="grant"><input type="checkbox" id="grant_staff" name="grant_staff" value="1"${staffTicked ? " checked" : ""}>
    <span><b>${esc(tl(locale, SCOPE_LABEL.staff))}</b><small>${esc(tl(locale, "Chỉ tích khi bạn tin ứng dụng này như chính mình. Không tích thì ứng dụng vẫn kết nối được, với các quyền còn lại."))}</small></span></label>`
    : "";
  const body = `<div class="tag">Muse4AI · MCP</div>
<h1>${esc(title)}</h1>
<p>${esc(tl(locale, "{client} muốn dùng Muse4AI theo tài khoản của bạn.", { client: v.clientName }))}</p>
<p>${esc(tl(locale, "Bạn đang ra quyết định trên máy tính của mình, nơi Muse4AI đang chạy."))}</p>
<div class="row"><span>${esc(tl(locale, "Nhà phát triển ứng dụng"))}</span><b>${esc(v.clientName)}</b></div>
<div class="row"><span>${esc(tl(locale, "Ứng dụng sẽ quay về"))}</span><b>${esc(v.redirectHost)}</b></div>
<div style="padding-top:10px"><b style="font-size:13px">${esc(tl(locale, "Quyền được xin"))}</b><ul>${scopes || `<li>${esc(tl(locale, SCOPE_LABEL.read))}</li>`}</ul></div>
${error ? `<div class="warn">${esc(error)}</div>` : ""}
<form method="post" action="/oauth/authorize">
  <input type="hidden" name="authorization_id" value="${esc(v.id)}">
  ${staff}
  <div class="code">
    <label for="pairing">${esc(tl(locale, "Mã xác nhận"))}</label>
    <input id="pairing" name="pairing" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code"
           placeholder="123456" required autofocus>
    <p class="hint">${esc(tl(locale, "Nhập đúng 6 số đang hiện trong cửa sổ Muse4AI."))}</p>
  </div>
  <div class="btns">
    <button class="ok" name="decision" value="approve">${esc(tl(locale, "Cho phép kết nối"))}</button>
    <button class="no" name="decision" value="deny" formnovalidate>${esc(tl(locale, "Hủy kết nối"))}</button>
  </div>
</form>
<p class="hint" style="margin-top:14px">${esc(tl(locale, "Muse4AI vẫn tự quyết định quyền theo cài đặt và chính sách của bạn; ứng dụng không vượt qua được điều đó."))}</p>`;
  return page(locale, title, body);
}

/**
 * The page an approval ends on (Build 4.0 AC-OAU-01). The browser is sent on to the connecting app from here, by a
 * refresh and a visible link, instead of by a 302 answer to the form: Chromium applies the consent page's
 * `form-action 'self'` to every redirect that follows a form submission and silently blocked the hop to the app's own
 * address — the code was spent and the user stayed on the form. A plain navigation from this page is not a form
 * submission, so the form keeps its strict policy and any redirect chain the app runs afterwards still works.
 */
function returnHtml(locale: Locale, clientName: string, target: string): string {
  const title = tl(locale, "Đã kết nối {client}", { client: clientName });
  const body = `<div class="tag">Muse4AI · MCP</div>
<h1>${esc(title)}</h1>
<p>${esc(tl(locale, "Đang quay về {client}…", { client: clientName }))}</p>
<p class="hint">${esc(tl(locale, "Nếu trang không tự chuyển sau vài giây, hãy bấm Tiếp tục."))}</p>
<div class="btns"><a class="ok" id="continue" href="${esc(target)}">${esc(tl(locale, "Tiếp tục"))}</a></div>`;
  return page(locale, title, body, `\n<meta http-equiv="refresh" content="0;url=${esc(target)}">`);
}

function messageHtml(locale: Locale, title: string, text: string): string {
  return page(locale, title, `<div class="tag">Muse4AI · MCP</div><h1>${esc(title)}</h1><p>${esc(text)}</p>`);
}

export interface OAuthHttpDeps {
  svc: OAuthService;
  log: (level: "info" | "warn" | "error", msg: string, data?: Record<string, unknown>) => void;
}

/** Protocol paths this server owns; the API server dispatches exactly these before any key check. */
const OAUTH_PATHS = new Set([
  "/.well-known/oauth-protected-resource",
  "/.well-known/oauth-authorization-server",
  "/oauth/jwks",
  "/oauth/register",
  "/oauth/authorize",
  "/oauth/token",
  "/oauth/revoke",
]);
export function isOAuthPath(pathname: string): boolean {
  return OAUTH_PATHS.has(pathname);
}

export class OAuthHttp {
  constructor(private d: OAuthHttpDeps) {}

  /** True when this module answered — the caller must then write nothing more. */
  async handle(
    req: IncomingMessage,
    res: ServerResponse,
    url: URL,
    base: string,
    locale: Locale,
    readBody: (req: IncomingMessage, res: ServerResponse, max: number) => Promise<Buffer>,
  ): Promise<boolean> {
    const path = url.pathname;
    const method = req.method ?? "GET";
    try {
      if (method === "GET" && path === "/.well-known/oauth-protected-resource") return this.json(res, 200, protectedResourceMetadata(base));
      if (method === "GET" && path === "/.well-known/oauth-authorization-server") return this.json(res, 200, authorizationServerMetadata(base));
      if (method === "GET" && path === "/oauth/jwks") return this.json(res, 200, this.d.svc.jwks());
      if (method === "POST" && path === "/oauth/register") {
        const buf = await readBody(req, res, OAUTH_BODY_MAX);
        let body: unknown = {};
        if (buf.length) {
          try {
            body = JSON.parse(buf.toString("utf8"));
          } catch {
            throw new OAuthError(400, "invalid_client_metadata", "Thân yêu cầu phải là JSON");
          }
        }
        return this.json(res, 201, this.d.svc.register(body));
      }
      if (method === "GET" && path === "/oauth/authorize") {
        const { consent } = this.d.svc.authorize(url.searchParams);
        return this.html(res, 200, consentHtml(locale, this.d.svc.consentView(consent), null));
      }
      if (method === "POST" && path === "/oauth/authorize") {
        const buf = await readBody(req, res, OAUTH_BODY_MAX);
        const form = parseForm(buf.toString("utf8"));
        const id = form.authorization_id ?? "";
        const decision = form.decision === "approve" ? "approve" : "deny";
        // read before deciding: an answered request is no longer in the waiting list
        const asked = this.d.svc.pending().find((c) => c.id === id) ?? null;
        try {
          const out = this.d.svc.decide(id, decision, form.pairing ?? null, locale, { staff: form.grant_staff === "1" });
          if (out.decision === "deny")
            return this.html(res, 200, messageHtml(locale, tl(locale, "Đã hủy kết nối"), tl(locale, "Không có quyền nào được cấp. Bạn có thể thử lại bất cứ lúc nào.")));
          return this.html(res, 200, returnHtml(locale, asked?.clientName ?? tl(locale, "ứng dụng"), out.redirect), HEADERS);
        } catch (e) {
          if (e instanceof OAuthError) {
            // A wrong code is recoverable on the same page; anything else means the request is gone.
            if (e.retryable) {
              const waiting = this.d.svc.pending().find((c) => c.id === id);
              if (waiting)
                return this.html(res, 400, consentHtml(locale, waiting, tl(locale, "Mã chưa đúng — hãy xem lại cửa sổ Muse4AI rồi nhập lại."), form.grant_staff === "1"));
            }
            return this.html(
              res,
              400,
              messageHtml(locale, tl(locale, "Không kết nối được"), tl(locale, "Yêu cầu kết nối này đã hết hạn hoặc đã được trả lời. Hãy bật lại kết nối trong ứng dụng.")),
            );
          }
          throw e;
        }
      }
      if (method === "POST" && (path === "/oauth/token" || path === "/oauth/revoke")) {
        const buf = await readBody(req, res, OAUTH_BODY_MAX);
        const form = parseForm(buf.toString("utf8"));
        if (path === "/oauth/token") return this.json(res, 200, this.d.svc.token(form, base));
        this.d.svc.revoke(form);
        return this.json(res, 200, {});
      }
      return false;
    } catch (e) {
      if (e instanceof OAuthError) {
        this.d.log("warn", "oauth request refused", { path, error: e.code });
        if (path === "/oauth/authorize") return this.html(res, e.status, messageHtml(locale, tl(locale, "Không kết nối được"), tl(locale, e.description)));
        return this.json(res, e.status, oauthProblem(e, locale));
      }
      this.d.log("error", "oauth handler failed", { path, error: String(e) });
      return this.json(res, 500, { error: "server_error", error_description: tl(locale, "Muse4AI không hoàn thành được yêu cầu này") });
    }
  }

  /** The `WWW-Authenticate` header a client needs to discover how to authorize (RFC 9728 §5.1). */
  challenge(base: string, error: "missing_token" | "invalid_token"): string {
    return bearerChallenge(base, error);
  }

  private json(res: ServerResponse, status: number, body: unknown): boolean {
    res.writeHead(status, { ...HEADERS, "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(body));
    return true;
  }
  private html(res: ServerResponse, status: number, body: string, headers: Record<string, string> = PAGE_HEADERS): boolean {
    res.writeHead(status, { ...headers, "Content-Type": "text/html; charset=utf-8" });
    res.end(body);
    return true;
  }
}
