import { FACTS } from "./facts";
import type { L } from "./types";

/**
 * Muse4AI 2.0 — the "AI workforce" story (Build 5.0). Every sentence here states something
 * `docs/build-5.0/claims.md` lists as proven; numbers come from FACTS so the page cannot drift
 * from the product. The same checks as the rest of content/ run over it (translations,
 * forbidden claims, links).
 */

const l = (en: string, vi: string): L => ({ en, vi });
const S = FACTS.staff;

/** MCP tools an agent sees: the 1.0 tools plus one per employee/task operation. */
export const STAFF_TOOL_COUNT = new Set(S.operations.map((o) => o.tool).filter((t): t is NonNullable<typeof t> => t !== null)).size;
export const MCP_TOOL_COUNT = FACTS.mcpTools.length + STAFF_TOOL_COUNT;
export const CLI_COMMAND_COUNT = S.cliCommands.length;

/** Lines every 2.0 surface repeats word for word (messaging.md §1). */
export const MESSAGE = {
  promise: l("One founder. An entire AI workforce.", "Một nhà sáng lập. Cả một đội ngũ AI."),
  keep: l("Change the account. Keep the employee.", "Đổi tài khoản. Giữ nguyên nhân viên."),
  literal: l(
    "Muse4AI is a free, open-source desktop app that turns each of your Muse accounts into a named AI employee with its own identity, memory and skills — and lets Claude, ChatGPT, Cursor or any MCP or REST agent brief and manage them.",
    "Muse4AI là app máy tính miễn phí, mã nguồn mở, biến mỗi tài khoản Muse của bạn thành một nhân viên AI có tên, có danh tính, trí nhớ và kỹ năng riêng — và để Claude, ChatGPT, Cursor hay bất kỳ agent MCP, REST nào giao việc và quản lý họ.",
  ),
  status: l(
    "Muse4AI 2.0 is in public beta. Windows is tested with real Muse; the Linux build is experimental.",
    "Muse4AI 2.0 đang ở bản beta công khai. Bản Windows đã kiểm với Muse thật; bản Linux là bản thử nghiệm.",
  ),
  independent: l(
    "Independent research project, not affiliated with Meta or Muse. It works with your own Muse account, and following Muse's terms is your responsibility.",
    "Dự án nghiên cứu độc lập, không liên kết với Meta hay Muse. App dùng tài khoản Muse của chính bạn, và bạn tự chịu trách nhiệm tuân theo điều khoản của Muse.",
  ),
};

export const WORKFORCE = {
  eyebrow: l("Muse4AI 2.0 · public beta", "Muse4AI 2.0 · bản beta công khai"),
  h1: l("Build your own AI team", "Tự xây đội ngũ AI của riêng bạn"),
  lead: l(
    "Muse4AI turns each of your Muse accounts into a named AI employee with its own identity, memory and skills. Brief them yourself, or let Claude, ChatGPT, Cursor or any agent that speaks MCP or REST hand out the work and collect the results — on your own computer.",
    "Muse4AI biến mỗi tài khoản Muse của bạn thành một nhân viên AI có tên, có danh tính, trí nhớ và kỹ năng riêng. Bạn tự giao việc, hoặc để Claude, ChatGPT, Cursor hay bất kỳ agent nào dùng MCP, REST giao việc rồi nhận kết quả — ngay trên máy của bạn.",
  ),
  ctaDownload: l("Download Muse4AI", "Tải Muse4AI"),
  ctaGuide: l("Create your first employee", "Tạo nhân viên đầu tiên"),
  heroAlt: l(
    "One founder at a desk with a team of friendly Muse4AI mascots, each holding a different kind of work",
    "Một nhà sáng lập bên bàn làm việc cùng đội mascot Muse4AI, mỗi bạn cầm một loại công việc khác nhau",
  ),

  definitionTitle: l("What is a Muse4AI employee?", "Nhân viên Muse4AI là gì?"),
  definition: l(
    "A Muse4AI employee is a lasting profile — identity, soul, memory and skills, kept as files you can read and edit — that works on one of your Muse accounts at a time. It is not a separately trained AI model: Muse does the thinking under that account. Muse4AI keeps the profile, gives every piece of work a task code and backs it all up on your computer.",
    "Nhân viên Muse4AI là một hồ sơ bền — danh tính, linh hồn, trí nhớ và kỹ năng, lưu thành các tệp bạn đọc và sửa được — làm việc trên một tài khoản Muse của bạn tại một thời điểm. Đây không phải một mô hình AI được huấn luyện riêng: phần suy nghĩ do Muse đảm nhận bằng tài khoản đó. Muse4AI giữ hồ sơ, gắn mã cho từng việc và sao lưu tất cả ngay trên máy bạn.",
  ),

  pillarsTitle: l("Six things that make it a team", "Sáu điều làm nên một đội ngũ"),
  pillars: [
    {
      id: "profile",
      title: l("An employee, not an account", "Nhân viên, không phải tài khoản"),
      body: l(
        "Each employee has an Identity, a Soul and a Memory you can open and edit, plus the skills you give it. When you save a change, the app writes it to Muse, reads it back and compares it before the change counts.",
        "Mỗi nhân viên có Danh tính, Linh hồn và Trí nhớ mà bạn mở ra đọc, sửa được, cùng các kỹ năng bạn trao. Khi bạn lưu thay đổi, app ghi lên Muse, đọc lại và so khớp rồi mới tính là xong.",
      ),
      shot: "employee-page",
      href: "/docs/employees",
    },
    {
      id: "tasks",
      title: l("Brief by name, follow by code", "Giao việc bằng tên, theo dõi bằng mã"),
      body: l(
        `Give work in plain words to @${S.sampleHandle}; it comes back as task ${S.taskCodeExample} with the answer, any files Muse returned and a full log. One employee works on several tasks at once — ${S.concurrentDefault} by default, up to ${S.concurrentMax}.`,
        `Giao việc bằng lời thường cho @${S.sampleHandle}; việc trở về dưới mã ${S.taskCodeExample} kèm câu trả lời, các tệp Muse trả lại và nhật ký đầy đủ. Một nhân viên làm nhiều việc cùng lúc — mặc định ${S.concurrentDefault}, tối đa ${S.concurrentMax}.`,
      ),
      shot: "task-detail",
      href: "/docs/tasks-and-codes",
    },
    {
      id: "switch",
      title: MESSAGE.keep,
      body: l(
        `When an account is signed out or you reorganise your accounts, move the employee to another Muse account of yours in ${S.swapSteps} checked steps. Its identity, memory and skills go with it; old conversations stay behind, and no usage is added.`,
        `Khi một tài khoản bị đăng xuất hoặc bạn sắp xếp lại tài khoản, hãy chuyển nhân viên sang một tài khoản Muse khác của bạn qua ${S.swapSteps} bước có kiểm tra. Danh tính, trí nhớ và kỹ năng đi theo; hội thoại cũ ở lại, và không có thêm lượt dùng nào.`,
      ),
      shot: "employee-swap",
      href: "/docs/switch-account",
    },
    {
      id: "backup",
      title: l("Backed up on your own computer", "Sao lưu ngay trên máy bạn"),
      body: l(
        `The app copies each profile to your computer after work ends and keeps the ${S.snapshotsKept} latest backups plus one per day for 30 days. Restore any of them, or export an employee as a ZIP and import it on another computer.`,
        `App chép hồ sơ về máy bạn sau mỗi lượt việc và giữ ${S.snapshotsKept} bản sao lưu gần nhất, cộng mỗi ngày một bản trong 30 ngày. Bạn khôi phục bản nào cũng được, hoặc xuất nhân viên thành tệp ZIP rồi nhập ở máy khác.`,
      ),
      shot: "employee-swap-history",
      href: "/docs/employees",
    },
    {
      id: "agents",
      title: l("Your agent is the manager", "Agent của bạn là người quản lý"),
      body: l(
        `Agents reach the team through ${MCP_TOOL_COUNT} MCP tools, a REST API and the muse4ai command line (${CLI_COMMAND_COUNT} commands). You decide how far each key goes: see only, create and assign, or manage employees.`,
        `Agent làm việc với đội qua ${MCP_TOOL_COUNT} công cụ MCP, REST API và dòng lệnh muse4ai (${CLI_COMMAND_COUNT} lệnh). Bạn quyết định mỗi khoá được đi tới đâu: chỉ xem, tạo và giao việc, hay quản lý nhân viên.`,
      ),
      shot: "settings-api-staff",
      href: "/docs/employee-api",
    },
    {
      id: "local",
      title: l("Yours, on your computer", "Của bạn, trên máy bạn"),
      body: l(
        "Profiles, tasks and backups live on your disk. There is no Muse4AI account and nothing is sent to its maker. The whole app is open source under the MIT license, so you can read exactly what it does.",
        "Hồ sơ, việc và bản sao lưu nằm trên ổ đĩa của bạn. Không có tài khoản Muse4AI và không có gì được gửi cho người làm ra nó. Toàn bộ app là mã nguồn mở theo giấy phép MIT, nên bạn đọc được chính xác nó làm gì.",
      ),
      shot: "accounts-employee",
      href: "/open-source",
    },
  ],

  flowTitle: l("How one task travels", "Một việc đi như thế nào"),
  flowLead: l(
    "The same four steps whether the work comes from you in the app or from an agent over MCP, REST or the command line.",
    "Vẫn bốn bước ấy, dù việc đến từ bạn trong app hay từ agent qua MCP, REST hoặc dòng lệnh.",
  ),
  flow: [
    {
      title: l("You or your agent assigns it", "Bạn hoặc agent giao việc"),
      body: l(
        `“Write three opening lines for the launch video” goes to @${S.sampleHandle} and gets a task code such as ${S.taskCodeExample} straight away.`,
        `“Viết ba câu mở đầu cho video ra mắt” được giao cho @${S.sampleHandle} và nhận ngay một mã việc, ví dụ ${S.taskCodeExample}.`,
      ),
    },
    {
      title: l("Muse4AI lines it up", "Muse4AI xếp việc"),
      body: l(
        "The task waits its turn on that employee's own account, runs alongside the employee's other tasks up to the account's limit, and is sent to Muse exactly once.",
        "Việc chờ tới lượt trên chính tài khoản của nhân viên đó, chạy song song với các việc khác của nhân viên trong giới hạn của tài khoản, và chỉ được gửi tới Muse đúng một lần.",
      ),
    },
    {
      title: l("Muse answers as that employee", "Muse trả lời trong vai nhân viên đó"),
      body: l(
        "The answer is written with the employee's identity, memory and skills. The text and any files Muse returns are saved with the task on your computer.",
        "Câu trả lời được viết bằng danh tính, trí nhớ và kỹ năng của nhân viên. Phần chữ và mọi tệp Muse trả lại được lưu cùng việc ngay trên máy bạn.",
      ),
    },
    {
      title: l("You follow up, or move on", "Bạn nhắn tiếp, hoặc sang việc khác"),
      body: l(
        "Reply inside the same task to refine it. If the account cannot be used, the task waits for an account instead of being lost, and the app never resends a message behind your back.",
        "Nhắn tiếp ngay trong việc đó để chỉnh sửa. Nếu tài khoản chưa dùng được, việc sẽ chờ tài khoản chứ không mất, và app không bao giờ tự gửi lại một tin sau lưng bạn.",
      ),
    },
  ],

  teamsTitle: l("Teams you can build", "Những đội bạn có thể dựng"),
  teamsLead: l(
    "A department here is simply how you name and group your employees — Muse4AI has no built-in org chart, and employees do not hand work to each other. Your agent, or you, is the manager. These are examples of roles you can create; the roles and the work are yours to define.",
    "Phòng ban ở đây đơn giản là cách bạn đặt tên và gom các nhân viên — Muse4AI không có sơ đồ tổ chức dựng sẵn, và nhân viên không tự chuyển việc cho nhau. Người quản lý là agent của bạn, hoặc chính bạn. Đây là ví dụ về các vai trò bạn có thể tạo; vai trò và công việc do bạn đặt.",
  ),
  teamRoles: l("Example roles", "Vai trò ví dụ"),
  teamBrief: l("A brief you might give", "Một việc bạn có thể giao"),
  teamOutside: l("Stays outside Muse4AI", "Phần nằm ngoài Muse4AI"),
  teams: [
    {
      id: "marketing",
      name: l("AI marketing department", "Phòng marketing AI"),
      handles: ["strategist", "social-writer", "seo"],
      roles: [
        l("Marketing strategist", "Chiến lược marketing"),
        l("Social media content writer", "Viết nội dung mạng xã hội"),
        l("SEO content specialist", "Chuyên viên nội dung SEO"),
        l("Video scriptwriter", "Biên kịch video"),
        l("Email marketing specialist", "Chuyên viên email marketing"),
        l("Market researcher", "Nghiên cứu thị trường"),
      ],
      brief: l(
        "“Plan next week's posts for the ceramics shop in our usual voice, then draft the three strongest.”",
        "“Lên kế hoạch bài đăng tuần tới cho tiệm gốm theo đúng giọng quen thuộc, rồi viết nháp ba bài tốt nhất.”",
      ),
      outside: l(
        "Posting, scheduling and reading the numbers need your own tools. Pictures and clips come from Muse4AI's image and video jobs, which your agent can ask for next.",
        "Đăng bài, hẹn giờ và đọc số liệu cần công cụ của riêng bạn. Ảnh và clip đến từ phần tạo ảnh, tạo video của Muse4AI — agent của bạn gọi tiếp được.",
      ),
    },
    {
      id: "sales",
      name: l("AI sales department", "Phòng bán hàng AI"),
      handles: ["lead-research", "outreach", "sales-report"],
      roles: [
        l("Lead researcher", "Nghiên cứu khách hàng tiềm năng"),
        l("Sales strategist", "Chiến lược bán hàng"),
        l("Outreach content specialist", "Viết nội dung tiếp cận"),
        l("Customer research specialist", "Nghiên cứu khách hàng"),
        l("Sales assistant", "Trợ lý bán hàng"),
        l("Sales reporting analyst", "Phân tích báo cáo bán hàng"),
      ],
      brief: l(
        "“Here are this month's 40 enquiries. Group them by need and draft a first reply for each group.”",
        "“Đây là 40 lượt hỏi của tháng này. Hãy gom theo nhu cầu và viết nháp câu trả lời đầu tiên cho từng nhóm.”",
      ),
      outside: l(
        "Sending emails, updating your customer list and making calls stay with you or your agent's own connections. Employees work from what you give them.",
        "Gửi email, cập nhật danh sách khách và gọi điện vẫn là việc của bạn hoặc các kết nối riêng của agent. Nhân viên làm việc trên những gì bạn đưa cho.",
      ),
    },
    {
      id: "engineering",
      name: l("AI engineering department", "Phòng kỹ thuật AI"),
      handles: ["architect", "qa", "docs-writer"],
      roles: [
        l("Software architect", "Kiến trúc sư phần mềm"),
        l("Frontend engineer", "Kỹ sư frontend"),
        l("Backend engineer", "Kỹ sư backend"),
        l("QA engineer", "Kỹ sư kiểm thử"),
        l("Security reviewer", "Rà soát bảo mật"),
        l("Technical documentation specialist", "Chuyên viên tài liệu kỹ thuật"),
        l("DevOps engineer", "Kỹ sư DevOps"),
      ],
      brief: l(
        "“Review this API design for the booking service and list the three riskiest decisions, with a safer option for each.”",
        "“Rà soát bản thiết kế API cho dịch vụ đặt lịch này và nêu ba quyết định rủi ro nhất, kèm phương án an toàn hơn cho từng cái.”",
      ),
      outside: l(
        "Employees review, draft and document. Editing your code, running tests and deploying stay with your coding agent — Cursor, Claude Code, Codex and the like.",
        "Nhân viên rà soát, viết nháp và làm tài liệu. Sửa code, chạy kiểm thử và triển khai vẫn do agent lập trình của bạn đảm nhận — Cursor, Claude Code, Codex và tương tự.",
      ),
    },
    {
      id: "creative",
      name: l("AI creative studio", "Studio sáng tạo AI"),
      handles: ["creative-director", "storyboard", "scriptwriter"],
      roles: [
        l("Creative director", "Giám đốc sáng tạo"),
        l("Graphic designer", "Thiết kế đồ hoạ"),
        l("Storyboard artist", "Hoạ sĩ storyboard"),
        l("Scriptwriter", "Biên kịch"),
        l("Video producer", "Sản xuất video"),
        l("Creative quality reviewer", "Kiểm duyệt chất lượng sáng tạo"),
      ],
      brief: l(
        "“Turn this product brief into a six-scene storyboard with the exact prompt for each scene.”",
        "“Biến bản mô tả sản phẩm này thành storyboard sáu cảnh, kèm prompt chính xác cho từng cảnh.”",
      ),
      outside: l(
        "The finished pictures and clips are made by Muse through Muse4AI's Studio, Batches or the muse_generate tool. Employees supply the direction, the prompts and the review.",
        "Ảnh và clip hoàn chỉnh do Muse tạo qua Studio, Hàng loạt hoặc công cụ muse_generate của Muse4AI. Nhân viên lo phần định hướng, prompt và kiểm duyệt.",
      ),
    },
    {
      id: "research-ops",
      name: l("AI research & operations department", "Phòng nghiên cứu & vận hành AI"),
      handles: ["research-analyst", "ops-assistant", "knowledge"],
      roles: [
        l("Research analyst", "Chuyên viên nghiên cứu"),
        l("Business analyst", "Phân tích kinh doanh"),
        l("Data analyst", "Phân tích dữ liệu"),
        l("Operations assistant", "Trợ lý vận hành"),
        l("Knowledge manager", "Quản lý tri thức"),
        l("Reporting specialist", "Chuyên viên báo cáo"),
      ],
      brief: l(
        "“Summarise this week's customer feedback in one page and add what changed since last week.”",
        "“Tóm tắt phản hồi của khách tuần này trong một trang và ghi thêm điều gì đã thay đổi so với tuần trước.”",
      ),
      outside: l(
        "Hand them the data to work with. Live access to your spreadsheets, databases or inbox needs your agent's own connections, and schedules are set in your agent, not in Muse4AI.",
        "Hãy đưa dữ liệu cho họ làm việc. Truy cập trực tiếp vào bảng tính, cơ sở dữ liệu hay hộp thư cần kết nối riêng của agent, còn lịch chạy được đặt ở agent, không phải ở Muse4AI.",
      ),
    },
  ],

  /** Sixth card of the grid: the roles are the reader's to define. */
  teamsOwn: {
    title: l("Or a team of your own", "Hoặc một đội của riêng bạn"),
    body: l(
      "Name the roles your work needs — a bookkeeper's assistant, a lesson planner, a proofreader. Start with one employee and add the next when the first one is doing its job.",
      "Hãy đặt tên những vai trò công việc của bạn cần — một trợ lý sổ sách, một người soạn giáo án, một người soát lỗi chữ. Bắt đầu với một nhân viên, rồi thêm người tiếp theo khi người đầu tiên đã làm tốt việc của mình.",
    ),
  },

  keepTitle: MESSAGE.keep,
  keepLead: l(
    `An AI employee should not disappear because one account did. Switching moves the profile to another Muse account of yours in ${S.swapSteps} steps: back up, read the target, plan, write, read back and compare, attach, record. If any step fails, the employee stays where it was and you can retry or undo.`,
    `Một nhân viên AI không nên biến mất chỉ vì một tài khoản gặp chuyện. Thao tác đổi chuyển hồ sơ sang một tài khoản Muse khác của bạn qua ${S.swapSteps} bước: sao lưu, đọc tài khoản đích, lập kế hoạch, ghi, đọc lại và so khớp, gắn, ghi nhận. Bước nào hỏng thì nhân viên ở nguyên chỗ cũ, và bạn có thể thử lại hoặc hoàn tác.`,
  ),
  keptTitle: l("Goes with the employee", "Đi theo nhân viên"),
  kept: [
    l("Identity, Soul and the other home files", "Danh tính, Linh hồn và các tệp nhà khác"),
    l("Memory — MEMORY.md and everything under memory/", "Trí nhớ — MEMORY.md và mọi thứ trong memory/"),
    l("The skills you added", "Các kỹ năng bạn đã thêm"),
    l("Its handle, task codes and task history in Muse4AI", "Tên gọi cho agent, mã việc và lịch sử việc trong Muse4AI"),
    l("Every backup already on your computer", "Mọi bản sao lưu đã có trên máy bạn"),
  ],
  notKeptTitle: l("Stays with the old account", "Ở lại tài khoản cũ"),
  notKept: [
    l("Old Muse conversations — a follow-up starts a new conversation with a short summary", "Các hội thoại Muse cũ — tin nhắn tiếp theo mở hội thoại mới kèm một bản tóm tắt ngắn"),
    l("The sign-in and the account's connections to other services", "Phiên đăng nhập và các kết nối của tài khoản với dịch vụ khác"),
    l("The account's own settings files — backed up, never written to another account", "Các tệp thiết lập riêng của tài khoản — có sao lưu, không bao giờ ghi sang tài khoản khác"),
    l("The usage limit — every Muse account keeps its own, set by Muse", "Hạn mức sử dụng — mỗi tài khoản Muse giữ hạn mức riêng, do Muse đặt"),
  ],
  keepNote: l(
    "Switching accounts adds no usage and is not a way around Muse's limits. Use only accounts that are yours, and follow Muse's terms. An optional setting can replace the account by itself — off by default, and only when the account is signed out or out of usage and a spare account is ready.",
    "Đổi tài khoản không thêm lượt dùng và không phải là cách né hạn mức của Muse. Chỉ dùng tài khoản của chính bạn và tuân theo điều khoản của Muse. Có một tuỳ chọn để app tự thay tài khoản — mặc định tắt, và chỉ chạy khi tài khoản bị đăng xuất hoặc hết lượt mà đang có sẵn một tài khoản rảnh.",
  ),
  keepLink: l("How switching works, step by step", "Cách đổi tài khoản, từng bước"),
  keepAlt: l(
    "A Muse4AI mascot carrying its notebooks across a small bridge from one little house to another",
    "Một bạn mascot Muse4AI ôm sổ ghi chép đi qua cây cầu nhỏ, từ ngôi nhà này sang ngôi nhà khác",
  ),

  accessTitle: l("Three ways in, three levels of trust", "Ba lối vào, ba mức tin cậy"),
  accessLead: l(
    "Every agent gets its own key or its own connection, and you choose what it may do. A key that only assigns tasks sees just the tasks it assigned.",
    "Mỗi agent có khoá riêng hoặc kết nối riêng, và bạn chọn nó được làm gì. Khoá chỉ dùng để giao việc thì chỉ thấy những việc do chính nó giao.",
  ),
  surfaces: [
    {
      name: "MCP",
      body: l(
        `${MCP_TOOL_COUNT} tools: ${FACTS.mcpTools.length} for pictures, videos and answers, ${STAFF_TOOL_COUNT} for employees and tasks.`,
        `${MCP_TOOL_COUNT} công cụ: ${FACTS.mcpTools.length} cho ảnh, video và câu trả lời, ${STAFF_TOOL_COUNT} cho nhân viên và việc.`,
      ),
      href: "/docs/mcp-tools",
    },
    {
      name: "REST",
      body: l("The same operations as plain HTTP under /v1, described by an OpenAPI file.", "Cùng các thao tác đó dưới dạng HTTP thường tại /v1, có tệp OpenAPI mô tả."),
      href: "/docs/employee-api",
    },
    {
      name: "CLI",
      body: l(
        `The muse4ai command (${CLI_COMMAND_COUNT} commands) for terminals, scripts and agents that run shell commands.`,
        `Lệnh muse4ai (${CLI_COMMAND_COUNT} lệnh) cho cửa sổ lệnh, script và các agent chạy lệnh shell.`,
      ),
      href: "/docs/cli",
    },
  ],
  scopesTitle: l("What each permission allows", "Mỗi quyền cho phép làm gì"),
  scopeHead: { scope: l("Permission", "Quyền"), can: l("What the agent can do", "Agent làm được gì") },
  scopes: [
    {
      id: "read",
      label: l("See status only", "Chỉ xem tình trạng"),
      can: l("List employees, read their status and the tasks it may see.", "Xem danh sách nhân viên, tình trạng của họ và những việc nó được thấy."),
    },
    {
      id: "generate",
      label: l("Create and cancel", "Tạo và huỷ"),
      can: l(
        "Everything above, plus assign tasks, reply, cancel, run again, and create pictures, videos and answers.",
        "Mọi thứ ở trên, thêm giao việc, nhắn tiếp, huỷ, chạy lại, và tạo ảnh, video, câu trả lời.",
      ),
    },
    {
      id: "staff",
      label: l("Manage employees", "Quản lý nhân viên"),
      can: l(
        "Everything above, plus create and edit employees, read and write profile files, back up, restore, export, and switch accounts. Give it only to tools you trust as yourself.",
        "Mọi thứ ở trên, thêm tạo và sửa nhân viên, đọc và ghi tệp hồ sơ, sao lưu, khôi phục, xuất, và đổi tài khoản. Chỉ trao cho công cụ mà bạn tin như chính mình.",
      ),
    },
  ],
  exampleTitle: l("One task, two ways to send it", "Một việc, hai cách gửi"),
  exampleCliCaption: l("From a terminal or a script", "Từ cửa sổ lệnh hoặc script"),
  exampleCli: `muse4ai assign ${S.sampleHandle} "Write three opening lines for the launch video" --request-id launch-01 --wait`,
  exampleAgentCaption: l("In plain words, to an agent connected over MCP", "Bằng lời thường, cho một agent đã kết nối qua MCP"),
  exampleAgent: l(
    `Ask @${S.sampleHandle} for three opening lines for the launch video, wait for the answer, then show it to me with the task code.`,
    `Nhờ @${S.sampleHandle} viết ba câu mở đầu cho video ra mắt, chờ câu trả lời rồi đưa cho tôi kèm mã việc.`,
  ),

  numbersTitle: l("What we measured", "Những gì chúng tôi đã đo"),
  numbersLead: l(
    "Results of our own tests, with the conditions. They describe one run each, not a promise about your accounts.",
    "Kết quả từ các lần thử của chính chúng tôi, kèm điều kiện. Mỗi con số mô tả một lần chạy, không phải lời hứa cho tài khoản của bạn.",
  ),
  numbers: [
    {
      value: `${S.concurrentMax}`,
      label: l("tasks at once for one employee", "việc cùng lúc cho một nhân viên"),
      note: l(
        "On real Muse, one employee on one account: 20 of 20 finished after 31 seconds, with no answers mixed up (07/12/2026).",
        "Trên Muse thật, một nhân viên trên một tài khoản: 20/20 việc xong sau 31 giây, không lẫn câu trả lời (07/12/2026).",
      ),
    },
    {
      value: "96–190 s",
      label: l("to move an employee to another account", "để chuyển một nhân viên sang tài khoản khác"),
      note: l(
        "Two real account changes: 96 seconds with “Clean, then load”, 190 seconds with “Load on top”. The employee then answered who it was on the new account.",
        "Hai lần chuyển tài khoản thật: 96 giây với “Làm sạch rồi nạp”, 190 giây với “Nạp thêm”. Sau đó nhân viên trả lời đúng nó là ai trên tài khoản mới.",
      ),
    },
    {
      value: `${MCP_TOOL_COUNT}`,
      label: l("MCP tools", "công cụ MCP"),
      note: l(
        `${FACTS.mcpTools.length} from 1.0 plus ${STAFF_TOOL_COUNT} for employees and tasks, each with the permission it needs.`,
        `${FACTS.mcpTools.length} công cụ từ 1.0 cộng ${STAFF_TOOL_COUNT} công cụ cho nhân viên và việc, mỗi công cụ ghi rõ quyền cần có.`,
      ),
    },
    {
      value: "1,243",
      valueVi: "1.243",
      label: l("automated checks", "bài kiểm tự động"),
      note: l(
        "The app's own test suite at version 2.1.0-beta.2. Tests find mistakes; they are not a warranty.",
        "Bộ kiểm thử của chính app ở phiên bản 2.1.0-beta.2. Bài kiểm giúp tìm lỗi, không phải lời bảo hành.",
      ),
    },
  ],

  limitsTitle: l("Good to know before you build a team", "Cần biết trước khi dựng đội"),
  limits: [
    l(
      "One employee uses one Muse account at a time, and one account works for at most one employee. Your team is as large as the Muse accounts you own.",
      "Một nhân viên dùng một tài khoản Muse tại một thời điểm, và một tài khoản phục vụ nhiều nhất một nhân viên. Đội của bạn lớn tới đâu tuỳ số tài khoản Muse bạn có.",
    ),
    l(
      "Every turn of a task is one Muse answer and counts against that account's usage limit. Muse4AI changes no limit.",
      "Mỗi lượt của một việc là một câu trả lời của Muse và tính vào hạn mức của tài khoản đó. Muse4AI không thay đổi hạn mức nào.",
    ),
    l(
      "The app works while your computer is on and the app is open. Schedules and hand-offs between employees are your agent's job.",
      "App làm việc khi máy bạn đang bật và app đang mở. Lịch chạy và việc chuyển giao giữa các nhân viên là phần của agent.",
    ),
    l(
      "Answers are shown as Muse wrote them. Muse4AI does not check facts — verify anything that matters before you use it.",
      "Câu trả lời hiện đúng như Muse viết. Muse4AI không kiểm chứng nội dung — hãy tự xác minh những gì quan trọng trước khi dùng.",
    ),
    MESSAGE.status,
    MESSAGE.independent,
  ],

  faqTitle: l("Questions people ask", "Những câu hỏi thường gặp"),
  faq: [
    {
      q: l("Is a Muse4AI employee a separate AI model?", "Nhân viên Muse4AI có phải một mô hình AI riêng không?"),
      a: l(
        "No. It is a profile — identity, soul, memory and skills — that Muse reads when it answers under one of your accounts. Muse4AI stores that profile, backs it up and moves it between your accounts.",
        "Không. Đó là một hồ sơ — danh tính, linh hồn, trí nhớ và kỹ năng — mà Muse đọc khi trả lời bằng một tài khoản của bạn. Muse4AI lưu hồ sơ đó, sao lưu và chuyển nó giữa các tài khoản của bạn.",
      ),
    },
    {
      q: l("How many employees can I have?", "Tôi có thể có bao nhiêu nhân viên?"),
      a: l(
        "As many as the Muse accounts you own and keep signed in: each employee needs one account, and one account serves one employee. Muse4AI sets no number of its own.",
        "Bằng số tài khoản Muse bạn có và đang đăng nhập: mỗi nhân viên cần một tài khoản, và một tài khoản phục vụ một nhân viên. Muse4AI không tự đặt con số nào.",
      ),
    },
    {
      q: l("Can my AI agent create and manage employees by itself?", "Agent AI của tôi có tự tạo và quản lý nhân viên được không?"),
      a: l(
        "Yes, if you give its key the “Manage employees” permission. With the ordinary “Create and cancel” permission it can assign tasks and read results, but cannot change profiles or accounts.",
        "Được, nếu bạn cấp cho khoá của nó quyền “Quản lý nhân viên”. Với quyền “Tạo và huỷ” thông thường, nó giao việc và đọc kết quả được, nhưng không sửa được hồ sơ hay tài khoản.",
      ),
    },
    {
      q: l("What happens when a Muse account stops working?", "Khi một tài khoản Muse ngừng dùng được thì sao?"),
      a: l(
        "The employee shows why, its tasks wait, and its profile is still safe in the latest backup on your computer. Sign the account in again, or switch the employee to another of your accounts.",
        "Nhân viên hiện rõ lý do, các việc của nó chờ lại, và hồ sơ vẫn an toàn trong bản sao lưu gần nhất trên máy bạn. Bạn đăng nhập lại tài khoản, hoặc chuyển nhân viên sang một tài khoản khác của bạn.",
      ),
    },
    {
      q: l("Does switching accounts give me more usage?", "Đổi tài khoản có cho tôi thêm lượt dùng không?"),
      a: l(
        "No. Each Muse account has its own limit set by Muse, and Muse4AI changes none of them. Switching keeps one profile alive when an account is signed out or you reorganise your accounts.",
        "Không. Mỗi tài khoản Muse có hạn mức riêng do Muse đặt, và Muse4AI không đổi hạn mức nào. Việc đổi giúp một hồ sơ tiếp tục tồn tại khi tài khoản bị đăng xuất hoặc khi bạn sắp xếp lại tài khoản.",
      ),
    },
    {
      q: l("Do employees work while my computer is off?", "Nhân viên có làm việc khi máy tôi tắt không?"),
      a: l(
        "No. Muse4AI is a desktop app: it runs while your computer is on and the app is open. Tasks given in the meantime are refused by the API and can be sent again once the app is back.",
        "Không. Muse4AI là app máy tính: nó chạy khi máy bạn đang bật và app đang mở. Việc gửi tới trong lúc đó bị API từ chối và có thể gửi lại khi app chạy trở lại.",
      ),
    },
    {
      q: l("Is this an official Meta or Muse product?", "Đây có phải sản phẩm chính thức của Meta hay Muse không?"),
      a: l(
        "No. Muse4AI is an independent, non-commercial research project. It works with your own Muse account, and following Muse's terms is your responsibility.",
        "Không. Muse4AI là dự án nghiên cứu độc lập, phi thương mại. App dùng tài khoản Muse của chính bạn, và bạn tự chịu trách nhiệm tuân theo điều khoản của Muse.",
      ),
    },
    {
      q: l("Does it still make pictures and videos like 1.0?", "App có còn tạo ảnh và video như bản 1.0 không?"),
      a: l(
        "Yes. Studio, the Queue with pictures, Batches, the Library, video extension and remote access are all still there, and the 1.0 tools and addresses did not change.",
        "Có. Studio, Hàng chờ có hình, Hàng loạt, Thư viện, kéo dài video và truy cập từ xa đều còn nguyên, và các công cụ, địa chỉ của bản 1.0 không đổi.",
      ),
    },
    {
      q: l("Which systems does it run on?", "App chạy trên hệ điều hành nào?"),
      a: l(
        "Windows 10 and 11 (64-bit) is the tested build. A Linux x64 archive is available as an experimental build: it was tested with a stand-in for Muse, and signing in to the real Muse on Linux has not been tested by us yet.",
        "Windows 10 và 11 (64-bit) là bản đã được kiểm. Có thêm gói Linux x64 ở dạng thử nghiệm: bản này đã thử với một bản giả lập Muse, còn đăng nhập Muse thật trên Linux thì chúng tôi chưa thử.",
      ),
    },
  ],

  ctaTitle: l("Start with one employee", "Bắt đầu với một nhân viên"),
  ctaBody: l(
    "Install the app, sign in to a Muse account, and turn it into your first employee in a few minutes. Add the rest of the team when you need them.",
    "Cài app, đăng nhập một tài khoản Muse, và biến nó thành nhân viên đầu tiên của bạn trong vài phút. Cần thêm ai thì bổ sung sau.",
  ),
};

/** Home page blocks for 2.0, written for office workers (no code on the first screen). */
export const HOME2 = {
  h1: MESSAGE.promise,
  lead: l(
    "Muse4AI is a free, open-source desktop app that turns each of your Muse accounts into a named AI employee with its own identity, memory and skills. Give them work in plain words — or let Claude, ChatGPT or Cursor manage the team for you.",
    "Muse4AI là app máy tính miễn phí, mã nguồn mở, biến mỗi tài khoản Muse của bạn thành một nhân viên AI có tên, có danh tính, trí nhớ và kỹ năng riêng. Bạn giao việc bằng lời thường — hoặc để Claude, ChatGPT, Cursor quản lý cả đội giúp bạn.",
  ),
  eyebrow: l(
    "Free · open source · public beta · works with your own Muse account",
    "Miễn phí · mã nguồn mở · bản beta công khai · dùng tài khoản Muse của chính bạn",
  ),
  ctaTeam: l("Meet the AI workforce", "Xem đội ngũ AI"),
  teamTitle: l("Not another chatbot. A team with names.", "Không phải thêm một chatbot. Là một đội có tên."),
  teamBody: l(
    "Every employee remembers who it is and what it has learned, and takes on work you can follow from start to finish.",
    "Mỗi nhân viên nhớ mình là ai, đã học được gì, và nhận những việc bạn theo dõi được từ đầu đến cuối.",
  ),
  team: [
    {
      title: l("A name and a memory", "Có tên và có trí nhớ"),
      body: l(
        "Give each employee an identity, a way of working and things to remember. You can read and edit all of it.",
        "Trao cho mỗi nhân viên một danh tính, một cách làm việc và những điều cần nhớ. Tất cả đều đọc và sửa được.",
      ),
    },
    {
      title: l("Work you can follow", "Việc theo dõi được"),
      body: l(
        `Each task gets a code such as ${S.taskCodeExample}. Open it to read the answer, see the files and send a follow-up.`,
        `Mỗi việc có một mã như ${S.taskCodeExample}. Mở ra là đọc được câu trả lời, xem tệp và nhắn tiếp.`,
      ),
    },
    {
      title: l("Several things at once", "Nhiều việc cùng lúc"),
      body: l(
        `One employee can work on up to ${S.concurrentMax} tasks at the same time, each kept separate.`,
        `Một nhân viên làm được tới ${S.concurrentMax} việc cùng một lúc, việc nào ra việc nấy.`,
      ),
    },
  ],
  teamLink: l("See how the team works", "Xem đội ngũ hoạt động thế nào"),
  keepTitle: MESSAGE.keep,
  keepBody: l(
    "Your AI employee should not depend on a single account. When one is signed out, move the employee to another Muse account of yours: its identity, memory and skills come along, and a backup stays on your computer.",
    "Nhân viên AI của bạn không nên phụ thuộc vào một tài khoản duy nhất. Khi tài khoản bị đăng xuất, hãy chuyển nhân viên sang một tài khoản Muse khác của bạn: danh tính, trí nhớ và kỹ năng đi theo, còn bản sao lưu nằm trên máy bạn.",
  ),
  keepNote: l(
    "Old conversations stay with the old account, and switching adds no usage.",
    "Hội thoại cũ ở lại tài khoản cũ, và việc đổi không thêm lượt dùng nào.",
  ),
  keepLink: l("What moves and what stays", "Cái gì đi theo, cái gì ở lại"),
  managerTitle: l("Let your AI assistant run the team", "Để trợ lý AI của bạn điều hành cả đội"),
  managerBody: l(
    "The assistant you already use can list your employees, hand out tasks, wait for answers and bring them back to you. You choose what it is allowed to do.",
    "Trợ lý bạn đang dùng có thể xem danh sách nhân viên, giao việc, chờ câu trả lời rồi mang về cho bạn. Bạn chọn nó được phép làm gì.",
  ),
  chatYou: l(
    "Ask our scriptwriter for three opening lines for the launch video.",
    "Nhờ bạn biên kịch viết ba câu mở đầu cho video ra mắt nhé.",
  ),
  chatAgent: l(
    `Done — @${S.sampleHandle} finished task ${S.taskCodeExample}. Here are the three lines.`,
    `Xong rồi — @${S.sampleHandle} đã hoàn tất việc ${S.taskCodeExample}. Đây là ba câu mở đầu.`,
  ),
  classicTitle: l("Everything from 1.0 is still here", "Mọi thứ của bản 1.0 vẫn còn nguyên"),
  classicBody: l(
    "Pictures, short videos and answers from Muse, a Queue with pictures, Batches and a Library on your disk — and now a team to plan the work around them.",
    "Ảnh, video ngắn và câu trả lời từ Muse, Hàng chờ có hình, Hàng loạt và Thư viện trên ổ đĩa — và giờ có thêm một đội ngũ để lên kế hoạch quanh những thứ đó.",
  ),
};
