import type { DocArticle } from "../types";
import { FACTS } from "../facts";
import { REPO } from "../site";

// Build 4.0 (AC-LNX-03) — the experimental Linux build. Source of truth: desktop/linux/README.txt, which ships in the
// archive. Stated plainly: experimental, what was and was not tested, a screen is needed to sign in to Muse, and
// secrets are only encrypted when the desktop has a key store.

const LX = FACTS.linux;

export const DOCS_LINUX: DocArticle[] = [
  {
    slug: "install-linux",
    chapter: "start",
    order: 4,
    advanced: true,
    title: { en: `Run ${FACTS.productName} on Linux (experimental)`, vi: `Chạy ${FACTS.productName} trên Linux (thử nghiệm)` },
    summary: {
      en: "Start the experimental Linux build, fix the sandbox notice, sign in to Muse with a screen and know how secrets are stored.",
      vi: "Chạy bản Linux thử nghiệm, xử lý thông báo về sandbox, đăng nhập Muse bằng một màn hình và biết bí mật được lưu thế nào.",
    },
    before: [
      {
        en: `The Linux build is experimental. It runs the same app as Windows and was tested on Ubuntu 24.04 with a stand-in for Muse: starting on a virtual screen, the agent API, the \`muse4ai\` command line and Muse employees. Signing in to the real Muse on Linux has not been tested by us yet.`,
        vi: `Bản Linux là bản thử nghiệm. Nó chạy đúng app như trên Windows và đã được thử trên Ubuntu 24.04 với một bản giả lập Muse: khởi động trên màn hình ảo, API cho agent, dòng lệnh \`muse4ai\` và nhân viên Muse. Việc đăng nhập Muse thật trên Linux thì chúng tôi chưa thử.`,
      },
      {
        en: `You need ${LX.requires.en}, plus the libraries any Chromium app needs: GTK 3, NSS, ALSA, libgbm and libxss.`,
        vi: `Bạn cần ${LX.requires.vi}, cùng các thư viện mà mọi app Chromium đều cần: GTK 3, NSS, ALSA, libgbm và libxss.`,
      },
      {
        en: `${FACTS.productName} is a non-commercial, open-source research project and is not affiliated with Meta. Get the archive from the [download page](/download) when one is listed there, or build it from the [source code](${REPO.url}) in the \`desktop\` folder.`,
        vi: `${FACTS.productName} là dự án nghiên cứu phi thương mại, mã nguồn mở và không liên kết với Meta. Lấy gói ở [trang tải về](/download) khi trang đó có gói Linux, hoặc tự dựng từ [mã nguồn](${REPO.url}) trong thư mục \`desktop\`.`,
      },
    ],
    steps: [
      {
        title: { en: "Extract and check the archive", vi: "Giải nén và kiểm gói" },
        body: {
          en: `The archive is named \`${LX.archive}\` and comes with a \`.sha256\` file. Check it, then extract it into a folder **whose path has no space in it**, such as \`~/Muse4AI\`: the sandbox helper refuses to start from a path with a space.`,
          vi: `Gói có tên \`${LX.archive}\` và đi kèm một tệp \`.sha256\`. Kiểm gói rồi giải nén vào một thư mục **có đường dẫn không chứa dấu cách**, ví dụ \`~/Muse4AI\`: bộ trợ giúp sandbox từ chối chạy từ đường dẫn có dấu cách.`,
        },
        code: { lang: "bash", text: `sha256sum -c ${LX.archive}.sha256\nmkdir -p ~/Muse4AI && tar -xzf ${LX.archive} -C ~/Muse4AI --strip-components=1` },
      },
      {
        title: { en: "Start the app", vi: "Mở app" },
        body: {
          en: `Run \`./muse4ai\` in that folder as a normal user; running as root is refused. \`./install.sh\` adds ${FACTS.productName} to the application menu and puts the \`muse4ai\` command line in \`${LX.cliDir}\`. If a library is missing, the terminal names it.`,
          vi: `Chạy \`./muse4ai\` trong thư mục đó bằng người dùng thường; chạy bằng root sẽ bị từ chối. \`./install.sh\` thêm ${FACTS.productName} vào trình đơn ứng dụng và đặt dòng lệnh \`muse4ai\` vào \`${LX.cliDir}\`. Thiếu thư viện nào thì cửa sổ dòng lệnh nêu tên thư viện đó.`,
        },
        code: { lang: "bash", text: "cd ~/Muse4AI\n./muse4ai\n./install.sh" },
      },
      {
        title: { en: "If it mentions the sandbox", vi: "Nếu app nhắc tới sandbox" },
        body: {
          en: "Chromium’s sandbox needs either user namespaces for ordinary programs or its own helper. Ubuntu 24.04 and later, and most containers, restrict the first. When `./muse4ai` says so, run `./install.sh --sandbox` once; it asks for your password to set up the helper.\n\n`--no-sandbox` also starts the app, but web pages then run unconfined. Use it only on a machine you fully control.",
          vi: "Sandbox của Chromium cần user namespace cho chương trình thường hoặc bộ trợ giúp riêng của nó. Ubuntu 24.04 trở lên và phần lớn container hạn chế cách thứ nhất. Khi `./muse4ai` báo như vậy, chạy `./install.sh --sandbox` một lần; lệnh sẽ hỏi mật khẩu của bạn để thiết lập bộ trợ giúp.\n\n`--no-sandbox` cũng mở được app, nhưng khi đó trang web chạy không bị giới hạn. Chỉ dùng trên máy bạn kiểm soát hoàn toàn.",
        },
        code: { lang: "bash", text: "./install.sh --sandbox" },
      },
      {
        title: { en: "Sign in to Muse with a screen", vi: "Đăng nhập Muse bằng một màn hình" },
        body: {
          en: "Signing in to Muse opens a browser window, so it needs a screen you can see: a desktop session, or VNC to a virtual screen (for example `x11vnc`). After signing in, the app can keep running on a server with no one watching.\n\nOn a server with no screen, start the app on a virtual one with `xvfb-run -a ./muse4ai` (package `xvfb`). Stop it with `./muse4ai --quit` from a terminal on the same screen, or `kill <pid>`; it closes its data store first.",
          vi: "Đăng nhập Muse mở một cửa sổ trình duyệt, nên cần một màn hình bạn nhìn thấy được: phiên desktop, hoặc VNC vào màn hình ảo (ví dụ `x11vnc`). Đăng nhập xong, app có thể chạy tiếp trên máy chủ mà không cần ai ngồi trước.\n\nTrên máy chủ không có màn hình, mở app trên màn hình ảo bằng `xvfb-run -a ./muse4ai` (gói `xvfb`). Dừng app bằng `./muse4ai --quit` từ một cửa sổ dòng lệnh trên cùng màn hình đó, hoặc `kill <pid>`; app đóng kho dữ liệu trước khi thoát.",
        },
        code: { lang: "bash", text: "xvfb-run -a ./muse4ai" },
      },
      {
        title: { en: "Check how secrets are stored", vi: "Kiểm cách lưu bí mật" },
        body: {
          en: `Open **Settings › Security**. Proxy passwords, the tunnel token and signing keys are stored in one of two ways, and the screen says which:\n- **With a desktop key store** (GNOME Keyring, KWallet) — encrypted for your account.\n- **Without one** — a bare server or a virtual screen — stored **not encrypted** in \`${LX.dataDir}/vault.json\`, readable only by your Linux account.\n\nSecrets saved with a key store cannot be opened in a session without it. If you run the same data both ways, start the app with \`--password-store=basic\` every time so nothing depends on the key store.`,
          vi: `Mở **Cài đặt › Bảo mật**. Mật khẩu proxy, token đường hầm và khoá ký được lưu theo một trong hai cách, và màn hình ghi rõ đang là cách nào:\n- **Có kho khoá của desktop** (GNOME Keyring, KWallet) — được mã hoá cho tài khoản của bạn.\n- **Không có** — máy chủ trần hoặc màn hình ảo — lưu **không mã hoá** trong \`${LX.dataDir}/vault.json\`, chỉ tài khoản Linux của bạn đọc được.\n\nBí mật đã lưu bằng kho khoá thì không mở được trong phiên không có kho khoá. Nếu bạn chạy cùng một dữ liệu theo cả hai cách, hãy luôn mở app với \`--password-store=basic\` để không gì phụ thuộc vào kho khoá.`,
        },
        shot: "linux-security",
      },
      {
        title: { en: "Update, remove and find your data", vi: "Cập nhật, gỡ và tìm dữ liệu" },
        body: {
          en: `**Settings › About** shows “experimental Linux build” and tells you when a newer version is out; on Linux the app does not install it by itself. To update, extract the new archive next to the old one, run its \`./install.sh\`, then delete the old folder.\n\n\`./uninstall.sh\` removes the menu entry, the command and the autostart entry of that copy. Your data is outside the folder and stays: \`${LX.dataDir}\` holds the store, logs, employees and the browser profiles of your Muse accounts; \`~/Pictures/Muse4AI\` holds the media library.\n\nClosing the window keeps the app running in the tray. On a desktop without a tray, such as plain GNOME, run \`./muse4ai\` again to bring the window back.`,
          vi: `**Cài đặt › Giới thiệu** ghi “bản Linux thử nghiệm” và báo khi có phiên bản mới; trên Linux app không tự cài bản mới. Muốn cập nhật, giải nén gói mới bên cạnh thư mục cũ, chạy \`./install.sh\` của gói mới rồi xoá thư mục cũ.\n\n\`./uninstall.sh\` gỡ mục trong trình đơn, lệnh và mục tự khởi động của bản đó. Dữ liệu nằm ngoài thư mục nên vẫn còn: \`${LX.dataDir}\` chứa kho dữ liệu, nhật ký, nhân viên và hồ sơ trình duyệt của các tài khoản Muse; \`~/Pictures/Muse4AI\` chứa thư viện media.\n\nĐóng cửa sổ thì app vẫn chạy ở khay hệ thống. Trên desktop không có khay, như GNOME gốc, chạy lại \`./muse4ai\` để hiện cửa sổ.`,
        },
      },
    ],
    success: {
      en: "The Muse4AI window opens, Settings › About shows the experimental Linux build label, and muse4ai status answers in a terminal.",
      vi: "Cửa sổ Muse4AI mở ra, Cài đặt › Giới thiệu ghi nhãn bản Linux thử nghiệm, và muse4ai status trả lời trong cửa sổ dòng lệnh.",
    },
    troubleshoot: [
      {
        q: { en: "The app exits at once with a message about the sandbox.", vi: "App thoát ngay kèm thông báo về sandbox." },
        a: {
          en: "Run ./install.sh --sandbox once, and make sure the folder path has no space. Do not run the app as root; Chromium refuses it.",
          vi: "Chạy ./install.sh --sandbox một lần, và kiểm đường dẫn thư mục không có dấu cách. Đừng chạy app bằng root; Chromium từ chối việc đó.",
        },
      },
      {
        q: { en: "It says a library is missing.", vi: "App báo thiếu thư viện." },
        a: {
          en: "Install the package that provides the named library with your distribution’s package manager. The usual ones are GTK 3, NSS, ALSA, libgbm and libxss.",
          vi: "Cài gói chứa thư viện được nêu tên bằng trình quản lý gói của bản Linux bạn dùng. Thường gặp là GTK 3, NSS, ALSA, libgbm và libxss.",
        },
      },
      {
        q: { en: "Saved secrets cannot be opened after I moved to a server.", vi: "Chuyển sang máy chủ thì không mở được bí mật đã lưu." },
        a: {
          en: "They were encrypted with a desktop key store that the server session does not have. The app keeps them and does not overwrite them. Open the app again in a session with that key store, or enter the secrets again.",
          vi: "Chúng đã được mã hoá bằng kho khoá của desktop mà phiên trên máy chủ không có. App giữ nguyên, không ghi đè. Mở lại app trong phiên có kho khoá đó, hoặc nhập lại các bí mật.",
        },
      },
      {
        q: { en: "I cannot sign in to Muse on a server.", vi: "Tôi không đăng nhập Muse được trên máy chủ." },
        a: {
          en: "Sign-in needs a visible screen. Connect with VNC to the virtual screen the app runs on, sign in there, then disconnect. We have not tested sign-in to the real Muse on Linux, so please report what you see.",
          vi: "Đăng nhập cần một màn hình nhìn thấy được. Nối VNC vào màn hình ảo app đang chạy, đăng nhập ở đó rồi ngắt. Chúng tôi chưa thử đăng nhập Muse thật trên Linux, nên rất mong bạn báo lại điều bạn gặp.",
        },
      },
    ],
    related: ["install", "first-open", "cli", "privacy-and-data"],
    appRoute: "/settings/about",
    updated: "2026-12-05",
  },
];
