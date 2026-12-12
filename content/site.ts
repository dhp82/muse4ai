import type { Release } from "./types";

/**
 * Public origin used for canonical, hreflang, sitemap, og:image and the app's update manifest (R3-WEB.2, AC-WEB-01).
 * The custom domain is the primary address; muse4ai.lovable.app answers with a 302 to it (measured 06/11/2026).
 */
export const SITE_URL = "https://muse4ai.andrewbabo.com";

/**
 * The public source repository (MIT). One entry so the site, the guide and the
 * machine mirrors can never point at different addresses.
 */
export const REPO = {
  owner: "andrew-babo",
  name: "muse4ai",
  url: "https://github.com/andrew-babo/muse4ai",
  cloneUrl: "https://github.com/andrew-babo/muse4ai.git",
  issuesUrl: "https://github.com/andrew-babo/muse4ai/issues",
  license: "MIT",
  language: "TypeScript",
  /** Top-level folders a reader can open straight away. */
  folders: ["desktop", "content", "agent-kit", "scripts", "docs"],
} as const;

/** Newest first. `url = null` keeps the download page in "private beta" mode. */
export const RELEASES: Release[] = [
  {
    version: "2.1.0-beta.2",
    date: "2026-12-07",
    bytes: 175053033,
    sha256: "97D0AF758F3D8B8A08CD248A65983C425D002FC1EDBD084EAD28C209CAFD9A9B",
    url: "/__l5e/assets-v1/6fb8a21c-fb8d-4cee-b525-001b061ae081/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/4a6b1e63-b8f0-4719-825e-3393bc8594eb/muse4ai-linux-x64.tar.gz",
      bytes: 138374086,
      sha256: "54d4ab011b7725c0b12617200860dbe248b4bf82864a92c2a8b0882d5d6ea93d",
    },
    notes: [
      { en: "For AI agents: an agent can now tidy up after itself. With DELETE /v1/assets/{id} or the MCP tool muse_delete_output, a key or a connected app moves a result it created to your computer's Recycle Bin. Nothing is erased for good: you can put the file back from the Recycle Bin, and the task stays in the queue.", vi: "Cho AI agent: agent giờ tự dọn được phần mình tạo ra. Với DELETE /v1/assets/{id} hoặc công cụ MCP muse_delete_output, một khoá hay một ứng dụng đã kết nối chuyển kết quả do chính nó tạo vào Thùng rác của máy bạn. Không có gì bị xoá hẳn: bạn lấy lại tệp từ Thùng rác được, và việc vẫn nằm trong Hàng chờ." },
      { en: "An agent can only remove its own results. Files made by another key, by you in the app or by an employee's task are out of its reach, and so is a video that a running extension chain still needs. No new permission is added: this is part of “create”, and a read-only key cannot do it.", vi: "Agent chỉ bỏ được kết quả của chính nó. Tệp do khoá khác tạo, do bạn tạo trong app hay của việc giao cho nhân viên đều nằm ngoài tầm với, và video mà một chuỗi kéo dài đang chạy còn cần cũng vậy. Không thêm quyền mới: việc này thuộc quyền “tạo”, khoá chỉ xem không làm được." },
      { en: "Settings › API & agent › API call log now shows the name of a connected app on each of its calls instead of “—”, so you can see who created or removed what.", vi: "Cài đặt › API & agent › Nhật ký gọi API giờ ghi tên ứng dụng đã kết nối ở từng lời gọi của nó thay cho dấu “—”, để bạn biết ai đã tạo hay bỏ thứ gì." },
      { en: "Updating from 2.1.0-beta.1 keeps your accounts, employees, queue and library. This version does not change the app's data, so you can still go back to 2.1.0-beta.1 from Settings › About.", vi: "Cập nhật từ 2.1.0-beta.1 vẫn giữ tài khoản, nhân viên, hàng chờ và thư viện của bạn. Bản này không đổi dữ liệu của app, nên bạn vẫn quay lại 2.1.0-beta.1 được trong Cài đặt › Giới thiệu." },
    ],
  },
  {
    version: "2.1.0-beta.1",
    date: "2026-12-07",
    bytes: 174920148,
    sha256: "939939A16E0E8AD03322727FF572160E31C17C6A0B6AF6B8B7A05BE22080C109",
    url: "/__l5e/assets-v1/731a4e8a-ed35-4cc1-9e5c-aeb355f5bb49/muse4ai-setup-win-x64.exe",
    linux: {
      url: "/__l5e/assets-v1/43f1cfb1-9991-4bba-bba4-94b4152422f6/muse4ai-linux-x64.tar.gz",
      bytes: 137998343,
      sha256: "c17e7a694efb2299443391b2f1b706979075985fc1efc907e8d4ab569641f863",
    },
    notes: [
      { en: "New: Muse employees. Give the identity, memory and skills that live in a Muse account a name, and Muse4AI keeps a copy of them on your computer: backups you can restore, files you can read and edit, and a ZIP you can export or import.", vi: "Mới: Nhân viên Muse. Đặt tên cho phần danh tính, bộ nhớ và skill đang nằm trong một tài khoản Muse, Muse4AI giữ một bản trên máy bạn: có bản sao lưu để khôi phục, có tệp để xem và sửa, có gói ZIP để xuất hoặc nhập." },
      { en: "Assign tasks to an employee and follow each one by its task code (such as V-0001): status, result, follow-up messages in the same conversation, cancel and run again. One employee can work on several tasks at once, up to the account's “Maximum concurrent jobs” setting (1–20, default 10).", vi: "Giao việc cho nhân viên và theo dõi từng việc bằng mã việc (ví dụ V-0001): trạng thái, kết quả, nhắn tiếp trong cùng hội thoại, huỷ và chạy lại. Một nhân viên làm được nhiều việc cùng lúc, tối đa bằng mục “Tối đa việc cùng lúc” của tài khoản (1–20, mặc định 10)." },
      { en: "Move an employee to another of your Muse accounts in seven checked steps: the target account is backed up first, you choose Load on top or Clean, then load, every file is read back and compared, and you can undo. Old conversations stay in the old account. This is for moving your own work between your own accounts, not for getting around Muse's limits or terms.", vi: "Chuyển nhân viên sang một tài khoản Muse khác của bạn qua bảy bước có kiểm: tài khoản đích được sao lưu trước, bạn chọn Nạp thêm hoặc Làm sạch rồi nạp, từng tệp được đọc lại và so khớp, và có thể hoàn tác. Hội thoại cũ ở lại tài khoản cũ. Tính năng này để chuyển việc của chính bạn giữa các tài khoản của bạn, không phải để vượt hạn mức hay điều khoản của Muse." },
      { en: "For AI agents: new REST routes and MCP tools for employees and tasks, behind a separate “staff” permission that you grant per key or per connected app, plus a muse4ai command line for Windows and Linux.", vi: "Cho AI agent: thêm tuyến REST và công cụ MCP cho nhân viên và việc, nằm sau một quyền “staff” riêng do bạn cấp cho từng khoá hoặc từng ứng dụng kết nối; kèm dòng lệnh muse4ai cho Windows và Linux." },
      { en: "An experimental Linux build (x64, tar.gz) is now on the download page. It is the same app; signing in to Muse on Linux needs a screen and has not been tested by us with the real Muse yet.", vi: "Trang tải về giờ có bản Linux thử nghiệm (x64, tar.gz). Đây vẫn là app đó; đăng nhập Muse trên Linux cần màn hình và chúng tôi chưa thử với Muse thật." },
      { en: "Accounts whose Muse machine was asleep no longer pause themselves after a few failed connections: the app wakes the machine, waits for it, and replaces a hidden Muse page that failed to load when the app started.", vi: "Tài khoản có máy Muse đang ngủ không còn tự tạm dừng sau vài lần kết nối hỏng: app đánh thức máy, chờ máy sẵn sàng và thay trang Muse ẩn bị tải hỏng lúc app khởi động." },
      { en: "Connecting an agent without a key (OAuth) no longer stops with 403 on the approval page. MCP clients now get caching hints for the tool list, and the app's built-in browser engine is updated to Electron 45.5.0.", vi: "Kết nối agent không cần khoá (OAuth) không còn dừng với lỗi 403 ở trang đồng ý. Ứng dụng MCP giờ nhận gợi ý lưu đệm cho danh sách công cụ, và lõi trình duyệt bên trong app được cập nhật lên Electron 45.5.0." },
      { en: "Updating keeps your accounts, queue and library. The first start upgrades the app's data once and makes a backup first; after that, “go back to the previous version” is not offered for 2.0.0-beta.35, because that version cannot read the upgraded data.", vi: "Cập nhật vẫn giữ tài khoản, hàng chờ và thư viện của bạn. Lần mở đầu tiên app nâng cấp dữ liệu một lần và sao lưu trước; sau đó mục “quay lại bản trước” không hiện cho 2.0.0-beta.35 vì bản đó không đọc được dữ liệu đã nâng cấp." },
    ],
  },
  {
    version: "2.0.0-beta.35",
    date: "2026-11-10",
    bytes: 171759492,
    sha256: "D485A6A635257183DC7821E4636B7472242017E06A54FA71C0DDB59F6A519151",
    url: "/__l5e/assets-v1/aace6d3f-c440-4263-9bf4-9c29845d0207/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "When one Muse account cannot connect, new jobs now go to your healthy accounts first. A job that has not been sent yet waits at most about a minute and a half, then moves to another account by itself — no more jobs stuck on “Preparing”.", vi: "Khi một tài khoản Muse không kết nối được, việc mới giờ được giao cho các tài khoản khoẻ trước. Việc chưa gửi đi chỉ chờ tối đa khoảng một phút rưỡi rồi tự chuyển sang tài khoản khác — không còn kẹt ở “Đang chuẩn bị”." },
      { en: "For AI agents: the REST API now also accepts request_id in the body (same as MCP), so one recipe works on both.", vi: "Cho AI agent: cổng REST giờ cũng nhận request_id trong nội dung gửi (giống MCP), một cách gọi dùng được cho cả hai." },
    ],
  },
  {
    version: "2.0.0-beta.34",
    date: "2026-11-06",
    bytes: 171756320,
    sha256: "B59214CAEDCF71C45F68DDC9ADFE0CCD405F8B9F941E07286A561D844B4655C5",
    url: "/__l5e/assets-v1/8670ef65-b3f2-4b3a-a2ec-5ed06c9a2dbb/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "Muse4AI now checks for new versions by itself. When one is out, open Settings › About and choose Download and install: it downloads, checks the file, installs and opens again in about a minute — your accounts, queue and library stay as they are.", vi: "Muse4AI giờ tự kiểm tra bản mới. Khi có bản mới, mở Cài đặt › Giới thiệu và chọn Tải và cài: app tự tải, kiểm tệp, cài rồi mở lại sau khoảng một phút — tài khoản, hàng chờ và thư viện vẫn nguyên." },
      { en: "If a new version gives you trouble, go back to the previous one from the same screen. The app only offers this when that version can still read your data.", vi: "Nếu bản mới có vấn đề, bạn quay lại bản trước ngay trên màn hình đó. App chỉ mời quay lại khi bản đó còn đọc được dữ liệu của bạn." },
      { en: "Muse4AI now appears in Windows Settings › Apps. Uninstalling opens a small window in your language: your image and video library is always kept, and you choose whether to keep accounts and settings for later.", vi: "Muse4AI giờ có trong Cài đặt Windows › Ứng dụng. Khi gỡ, một cửa sổ nhỏ hiện bằng ngôn ngữ của bạn: thư viện ảnh và video luôn được giữ, còn tài khoản và cài đặt thì bạn chọn giữ lại hay xoá." },
      { en: "Pages opened from the Muse window now show each site's own icon on their tabs.", vi: "Các trang mở từ cửa sổ Muse giờ hiện biểu tượng riêng của từng trang trên thẻ tab." },
    ],
  },
  {
    version: "2.0.0-beta.33",
    date: "2026-11-06",
    bytes: 171737324,
    sha256: "C650505DD6BFFC6EDCE6E8ED3FB5843C62412CEDD43E3BCFFAFEF2E6E69C2C48",
    url: "/__l5e/assets-v1/ca7c4aba-2f74-4829-88d3-5a2ea37285d3/muse4ai-setup-win-x64.exe",
    notes: [
      { en: "If Muse4AI is open when you install, setup now closes it for you (the normal way, like choosing Quit) and carries on — no need to quit first.", vi: "Nếu Muse4AI đang mở lúc cài, bộ cài giờ tự đóng app (đóng bình thường, như khi chọn Thoát) rồi cài tiếp — không cần thoát trước nữa." },
      { en: "When setup cannot finish, it now tells you the real reason. It also works on computers where it is started from the newer PowerShell 7.", vi: "Khi không cài xong, bộ cài giờ nói rõ lý do. Bộ cài cũng chạy được trên máy mở nó từ PowerShell 7 đời mới." },
      { en: "A friendlier first screen in the installer, and the app's built-in browser engine (Electron 45.2.1) and other parts are updated to their latest patch releases.", vi: "Màn hình đầu của bộ cài thân thiện hơn; lõi trình duyệt bên trong app (Electron 45.2.1) và các thành phần khác được cập nhật lên bản vá mới nhất." },
    ],
  },
  {
    version: "2.0.0-beta.32",
    date: "2026-11-04",
    bytes: 171775932,
    sha256: "801F598845920E829EEA5AD4C98555F0600938D002AE132FA56AFD9661810274",
    url: null,
    notes: [
      { en: "When adding an account, each proxy now says which accounts already use it. Sharing a proxy is allowed — you just see it clearly.", vi: "Khi thêm tài khoản, mỗi proxy giờ ghi rõ đang dùng cho tài khoản nào. Vẫn dùng chung được — chỉ là nhìn ra rõ ràng." },
      { en: "In the Muse sign-in window, small pop-ups (like a tool's Connect or OAuth step) and links that open a new page now show up — the window itself stays as clean as before.", vi: "Trong cửa sổ đăng nhập Muse, cửa sổ nhỏ (như bước Connect hay OAuth của công cụ) và link mở trang mới giờ hiện được — cửa sổ chính vẫn gọn như cũ." },
    ],
  },
  {
    version: "2.0.0-beta.31",
    date: "2026-11-03",
    bytes: 171741048,
    sha256: "8BC00D84E495EDD18CDDFA3BF6D074F2FAF10FCB090F27308AB271F2A17B8B8A",
    url: null,
    notes: [
      { en: "Settings › API & agent now shows a no-key OAuth setup, and OAuth also works through your own domain, not only the temporary tunnel.", vi: "Cài đặt › API & agent giờ có mục kết nối không cần khoá (OAuth), và OAuth chạy được cả qua tên miền riêng chứ không chỉ đường tunnel tạm." },
    ],
  },
  {
    version: "2.0.0-beta.30",
    date: "2026-11-03",
    bytes: 171746215,
    sha256: "041A799FFE0FAAB007B30A1FEAB0DAA535090F56D9F6EC90D2C8717058CF53AE",
    url: null,
    notes: [
      { en: "Agents can now connect with OAuth: you approve each app by typing the 6-digit code shown in the Muse4AI window, and can disconnect it any time.", vi: "Agent giờ kết nối được bằng OAuth: bạn duyệt từng app bằng mã 6 số hiện trong cửa sổ Muse4AI, và ngắt được bất cứ lúc nào." },
    ],
  },
  {
    version: "2.0.0-beta.29",
    date: "2026-11-03",
    bytes: 171709298,
    sha256: "3BE1ADE96B0A3C235D2BC6D9AB6691B6A22A0B9DC782F5E701BDFA77E3EF600E",
    url: null,
    notes: [
      { en: "The installer now shows the app's own mascot art and friendly bilingual steps — no command window.", vi: "Bộ cài giờ hiện ảnh các bạn mascot của app cùng các bước song ngữ dễ chịu — không còn cửa sổ dòng lệnh." },
      { en: "A video made through HTTP/API can now be extended, and every step follows the video's own path.", vi: "Video tạo qua HTTP/API đã kéo dài được, và mỗi bước đi đúng đường của video nguồn." },
    ],
  },
  {
    version: "2.0.0-beta.28",
    date: "2026-11-03",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Extend always follows the source video's path: agents calling REST or MCP never have to change an account setting.", vi: "Kéo dài luôn đi đúng đường của video nguồn: agent gọi qua REST hay MCP không cần đổi chế độ tài khoản." },
    ],
  },
  {
    version: "2.0.0-beta.27",
    date: "2026-11-03",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "The Extend button and the API say why a video cannot be extended before you click.", vi: "Nút Kéo dài và API nói rõ vì sao video không kéo dài được trước khi bạn bấm." },
      { en: "A video conversation now reports its extend steps and its newest video.", vi: "Hội thoại video nay báo các bước kéo dài và video mới nhất." },
    ],
  },
  {
    version: "2.0.0-beta.24",
    date: "2026-11-02",
    bytes: 162840722,
    sha256: "ED1D97D94111017F713D455479BE8A928FCAE7AAE6A8ADD966C981767DD5CE31",
    url: null,
    notes: [
      { en: "New name: Muse4AI (your data and settings stay where they were).", vi: "Tên mới: Muse4AI (dữ liệu và cài đặt của bạn giữ nguyên)." },
      { en: "Installer and app in English and Vietnamese.", vi: "Bộ cài và ứng dụng có tiếng Anh và tiếng Việt." },
    ],
  },
  {
    version: "2.0.0-beta.23",
    date: "2026-11-02",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Queue shows a picture and the prompt for every job, with a quick preview on hover.", vi: "Hàng chờ hiện hình và prompt của từng việc, rê chuột để xem nhanh." },
      { en: "The whole app is available in English and Vietnamese; English is the default.", vi: "Toàn bộ ứng dụng có tiếng Anh và tiếng Việt; mặc định là tiếng Anh." },
      { en: "Faster Queue filtering and smooth scrolling with thousands of jobs.", vi: "Lọc Hàng chờ nhanh hơn, cuộn mượt với hàng nghìn việc." },
    ],
  },
  {
    version: "2.0.0-beta.19",
    date: "2026-11-02",
    bytes: null,
    sha256: null,
    url: null,
    notes: [
      { en: "Answers in Ask are shown as tidy articles (headings, lists, tables).", vi: "Câu trả lời trong Hỏi đáp hiện như bài viết gọn (tiêu đề, danh sách, bảng)." },
      { en: "Muse4AI now works with Muse only; support for another site was removed.", vi: "Muse4AI giờ chỉ làm việc với Muse; đã bỏ hỗ trợ một trang khác." },
    ],
  },
];

export const LATEST_RELEASE: Release = RELEASES[0] as Release;
