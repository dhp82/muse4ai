import type { JsonLdKind, L } from "./types";

export interface StaticPage {
  id: string;
  path: string;
  title: L;
  description: L;
  jsonLd: JsonLdKind[];
  ogImage: boolean;
  /** Shown in the footer "Product"/"Project" columns and breadcrumbs. */
  label: L;
}

/** Fixed pages of the website (screens §3). Titles ≤ 60, descriptions 70–160 characters (AC-WEB-SEO-01). */
export const STATIC_PAGES: StaticPage[] = [
  {
    id: "home",
    path: "/",
    label: { en: "Home", vi: "Trang chủ" },
    title: { en: "Muse4AI — One Founder. An Entire AI Workforce.", vi: "Muse4AI — Một nhà sáng lập. Cả một đội ngũ AI." },
    description: {
      en: "Free, open-source desktop app that turns each of your Muse accounts into a named AI employee with identity, memory and skills, managed by your AI agents.",
      vi: "App máy tính miễn phí, mã nguồn mở, biến mỗi tài khoản Muse của bạn thành một nhân viên AI có danh tính, trí nhớ, kỹ năng, do AI agent của bạn quản lý.",
    },
    jsonLd: ["WebSite", "SoftwareApplication"],
    ogImage: true,
  },
  {
    id: "workforce",
    path: "/workforce",
    label: { en: "AI workforce", vi: "Đội ngũ AI" },
    title: { en: "AI Workforce — Build a Team of AI Employees | Muse4AI", vi: "Đội ngũ AI — Tự xây đội nhân viên AI | Muse4AI" },
    description: {
      en: "What a Muse4AI employee is, how tasks and task codes work, what moves when you switch accounts, and how Claude, ChatGPT or Cursor manage the team.",
      vi: "Nhân viên Muse4AI là gì, giao việc và mã việc ra sao, đổi tài khoản thì giữ được gì, và cách Claude, ChatGPT hay Cursor quản lý cả đội.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "features",
    path: "/features",
    label: { en: "Features", vi: "Tính năng" },
    title: { en: "Features — AI Employees, Tasks, Studio and Agents | Muse4AI", vi: "Tính năng — Nhân viên AI, việc, Studio, agent | Muse4AI" },
    description: {
      en: "Everything Muse4AI does: AI employees with memory, tasks with codes, account switching, backups, Studio, a visual Queue, Batches, and MCP, REST and CLI.",
      vi: "Mọi thứ Muse4AI làm: nhân viên AI có trí nhớ, việc có mã, đổi tài khoản, sao lưu, Studio, Hàng chờ có hình, Hàng loạt, cùng MCP, REST và dòng lệnh.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "how-it-works",
    path: "/how-it-works",
    label: { en: "How it works", vi: "Cách hoạt động" },
    title: { en: "How Muse4AI Works — Agent, Your PC, Your Muse", vi: "Muse4AI hoạt động thế nào — Agent, máy bạn, Muse" },
    description: {
      en: "A plain-language picture: your AI agent sends a task or a request, Muse4AI on your computer runs it in your own Muse account, and the result comes back.",
      vi: "Giải thích dễ hiểu: AI agent gửi một việc hay một yêu cầu, Muse4AI trên máy bạn chạy bằng tài khoản Muse của chính bạn, rồi trả kết quả về.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "agents",
    path: "/agents",
    label: { en: "AI agents", vi: "AI agent" },
    title: { en: "Connect Your AI Agent to Muse — MCP Guides | Muse4AI", vi: "Kết nối AI agent với Muse — Hướng dẫn MCP | Muse4AI" },
    description: {
      en: "Step-by-step MCP setup for Claude Code, Claude, Cursor, Codex, VS Code, Antigravity, Lovable and more, with what was tested and what still needs work.",
      vi: "Hướng dẫn kết nối MCP từng bước cho Claude Code, Claude, Cursor, Codex, VS Code, Antigravity, Lovable và nhiều agent khác, ghi rõ phần đã kiểm.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "use-cases",
    path: "/use-cases",
    label: { en: "Use cases", vi: "Tình huống" },
    title: { en: "Use Cases — Videos and Images with Muse via AI Agents", vi: "Tình huống — Tạo video, ảnh bằng Muse qua AI agent" },
    description: {
      en: "Affiliate and sales videos, lesson clips for teachers, short ads, storyboards, Remotion B-roll and data-report videos — workflows with honest limits.",
      vi: "Video affiliate và bán hàng, clip bài giảng cho giáo viên, quảng cáo ngắn, storyboard, B-roll cho Remotion, video báo cáo số liệu — kèm giới hạn rõ ràng.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "docs",
    path: "/docs",
    label: { en: "Docs", vi: "Tài liệu" },
    title: { en: "Muse4AI Guide — From Install to Connecting Agents", vi: "Hướng dẫn Muse4AI — Từ cài đặt tới kết nối agent" },
    description: {
      en: "The complete Muse4AI guide in plain language, with real screenshots: install, add a Muse account, create in Studio, Queue, Batches, Library and AI agents.",
      vi: "Hướng dẫn Muse4AI đầy đủ, dễ hiểu, có ảnh chụp thật: cài đặt, thêm tài khoản Muse, tạo trong Studio, Hàng chờ, Hàng loạt, Thư viện và AI agent.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "download",
    path: "/download",
    label: { en: "Download", vi: "Tải về" },
    title: { en: "Download Muse4AI for Windows", vi: "Tải Muse4AI cho Windows" },
    description: {
      en: "Current Muse4AI version, Windows requirements, file checksum, and how to install, update and remove the app while keeping your data safe.",
      vi: "Phiên bản Muse4AI hiện tại, yêu cầu Windows, mã kiểm tra tệp, cách cài, cập nhật và gỡ ứng dụng mà vẫn giữ an toàn dữ liệu của bạn.",
    },
    jsonLd: ["SoftwareApplication", "BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "open-source",
    path: "/open-source",
    label: { en: "Open source", vi: "Mã mở" },
    title: { en: "Open Source & Credits — Projects Behind Muse4AI", vi: "Mã mở & ghi nguồn — Các dự án phía sau Muse4AI" },
    description: {
      en: "Muse4AI's own source code is public on GitHub under MIT, plus the muse2api projects it learned from and every library, font and tool behind it.",
      vi: "Mã nguồn Muse4AI công khai trên GitHub theo giấy phép MIT, cùng các dự án muse2api nó học hỏi và mọi thư viện, font, công cụ phía sau.",
    },

    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "about",
    path: "/about",
    label: { en: "About Muse4AI", vi: "Giới thiệu Muse4AI" },
    title: { en: "About the Muse4AI Project", vi: "Giới thiệu dự án Muse4AI" },
    description: {
      en: "Learn how Muse4AI, a free open-source desktop app, connects AI agents to Muse and keeps your work on your computer.",
      vi: "Tìm hiểu vì sao có Muse4AI và cách ứng dụng mã nguồn mở miễn phí, phi thương mại này hoạt động.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "disclaimer",
    path: "/legal/disclaimer",
    label: { en: "Disclaimer & trademarks", vi: "Miễn trừ & nhãn hiệu" },
    title: { en: "Disclaimer & Trademarks | Muse4AI", vi: "Miễn trừ trách nhiệm & nhãn hiệu | Muse4AI" },
    description: {
      en: "Muse4AI is an independent app, not affiliated with or endorsed by Meta or any AI agent maker. What that means for you and your Muse account.",
      vi: "Muse4AI là ứng dụng độc lập, không liên kết và không được Meta hay hãng AI agent nào chứng thực. Điều đó có nghĩa gì với bạn và tài khoản Muse.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "privacy",
    path: "/legal/privacy",
    label: { en: "Privacy", vi: "Quyền riêng tư" },
    title: { en: "Privacy — Your Data Stays on Your PC | Muse4AI", vi: "Quyền riêng tư — Dữ liệu ở trên máy bạn | Muse4AI" },
    description: {
      en: "This website sets no cookies and loads no trackers. The Muse4AI app keeps your jobs, files and keys on your own Windows PC.",
      vi: "Website này không đặt cookie, không tải công cụ theo dõi. Ứng dụng Muse4AI giữ việc, tệp và khoá của bạn ngay trên máy Windows của bạn.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
  {
    id: "changelog",
    path: "/changelog",
    label: { en: "What's new", vi: "Có gì mới" },
    title: { en: "What's New in Muse4AI — Release Notes", vi: "Có gì mới trong Muse4AI — Ghi chú phát hành" },
    description: {
      en: "Release notes for every Muse4AI version in plain words: new features, fixes and anything you should know before you update.",
      vi: "Ghi chú từng phiên bản Muse4AI bằng lời dễ hiểu: tính năng mới, lỗi đã sửa và những điều nên biết trước khi cập nhật.",
    },
    jsonLd: ["BreadcrumbList"],
    ogImage: true,
  },
];

export function staticPage(id: string): StaticPage {
  const page = STATIC_PAGES.find((p) => p.id === id);
  if (!page) throw new Error(`Unknown static page ${id}`);
  return page;
}
