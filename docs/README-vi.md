<div align="center">

<img src="assets/2.0/banner.vi.jpg" alt="Muse4AI — Một nhà sáng lập. Cả một đội ngũ AI." width="100%" />

# Muse4AI

### Một nhà sáng lập. Cả một đội ngũ AI.

Muse4AI là app máy tính miễn phí, mã nguồn mở, biến mỗi tài khoản Muse của bạn thành một nhân viên AI có tên, có danh tính, trí nhớ và kỹ năng riêng — và để Claude, ChatGPT, Cursor hay bất kỳ agent MCP, REST nào giao việc và quản lý họ.

[**Website**](https://muse4ai.andrewbabo.com/vi) ·
[**Đội ngũ AI**](https://muse4ai.andrewbabo.com/vi/workforce) ·
[**Tải về**](https://muse4ai.andrewbabo.com/vi/download) ·
[**Hướng dẫn**](https://muse4ai.andrewbabo.com/vi/docs) ·
[**Cho agent**](https://muse4ai.andrewbabo.com/vi/agents) ·
[Nhật ký thay đổi](../CHANGELOG.md) ·
[English](../README.md)

![giấy phép MIT](https://img.shields.io/badge/gi%E1%BA%A5y%20ph%C3%A9p-MIT-2D664D?style=flat-square)
![phiên bản 2.1.0-beta.2 · beta công khai](https://img.shields.io/badge/phi%C3%AAn%20b%E1%BA%A3n-2.1.0--beta.2%20%C2%B7%20beta%20c%C3%B4ng%20khai-B4762B?style=flat-square)
![Windows 10 / 11](https://img.shields.io/badge/Windows-10%20%2F%2011-1A50D7?style=flat-square)
![Linux x64 thử nghiệm](https://img.shields.io/badge/Linux%20x64-th%E1%BB%AD%20nghi%E1%BB%87m-5F5A52?style=flat-square)
![bài kiểm 1.243](https://img.shields.io/badge/b%C3%A0i%20ki%E1%BB%83m-1.243-2D664D?style=flat-square)

</div>

> Muse4AI 2.0 đang ở bản beta công khai. Bản Windows đã kiểm với Muse thật; bản Linux là bản thử nghiệm. Dự án nghiên cứu độc lập, không liên kết với Meta hay Muse. App dùng tài khoản Muse của chính bạn, và bạn tự chịu trách nhiệm tuân theo điều khoản của Muse. Dự án không nhằm mục đích thương mại.

## Một việc, từ đầu đến cuối

<img src="assets/2.0/demo-assign-task.vi.gif" alt="Bốn ảnh chụp thật của Muse4AI: đội nhân viên, giao việc cho Biên kịch, danh sách việc có mã, câu trả lời nằm ngay trong việc" width="100%" />

Bạn giao việc cho một nhân viên bằng tên, nói bằng lời thường. Việc đó thành một đầu việc có mã như `V-0012`; nhân viên trả lời bằng danh tính, trí nhớ và kỹ năng của riêng nó, còn câu trả lời cùng các tệp được lưu chung với việc ngay trên máy bạn.

## Bắt đầu nhanh

1. **Cài đặt.** Windows 10 / 11: chạy bộ cài ở [trang Tải về](https://muse4ai.andrewbabo.com/vi/download). Bộ cài chưa được ký số nên hãy chọn **More info → Run anyway** (trang tải có ghi mã SHA-256). Linux x64, thử nghiệm: tệp `.tar.gz` ở cùng trang — [Cài trên Linux](https://muse4ai.andrewbabo.com/vi/docs/install-linux).
2. **Thêm một tài khoản Muse.** Mở **Tài khoản → Thêm tài khoản** rồi đăng nhập Muse trong cửa sổ app mở ra. [Từng bước](https://muse4ai.andrewbabo.com/vi/docs/add-muse-account).
3. **Tạo một nhân viên.** Mở **Nhân viên → Tạo nhân viên**, chọn tài khoản vừa thêm và đặt một tên gọi như `@scriptwriter`. [Nhân viên Muse](https://muse4ai.andrewbabo.com/vi/docs/employees).
4. **Nối agent của bạn.** Mở **Cài đặt → API & agent**. Trỏ agent dùng MCP tới địa chỉ trên máy bạn ở dưới rồi duyệt bằng mã 6 chữ số app hiện ra, hoặc tạo một khoá API (`msk_…`). [Cách nối cho từng agent](https://muse4ai.andrewbabo.com/vi/agents).

```json
{
  "mcpServers": {
    "muse4ai": {
      "url": "http://127.0.0.1:47821/mcp"
    }
  }
}
```

5. **Giao việc đầu tiên.**

```bash
# từ cửa sổ lệnh hoặc script
muse4ai login
muse4ai assign scriptwriter "Write three opening lines for the launch video" --request-id launch-01 --wait
```

```text
# hoặc nói bằng lời thường với một agent đã nối qua MCP
Nhờ @scriptwriter viết ba câu mở đầu cho video ra mắt, chờ câu trả lời rồi đưa cho tôi kèm mã việc.
```

## Nhân viên Muse4AI là gì?

Nhân viên Muse4AI là một hồ sơ bền — danh tính, linh hồn, trí nhớ và kỹ năng, lưu thành các tệp bạn đọc và sửa được — làm việc trên một tài khoản Muse của bạn tại một thời điểm. Đây không phải một mô hình AI được huấn luyện riêng: phần suy nghĩ do Muse đảm nhận bằng tài khoản đó. Muse4AI giữ hồ sơ, gắn mã cho từng việc và sao lưu tất cả ngay trên máy bạn.

<img src="assets/2.0/employee-profile.vi.jpg" alt="Hồ sơ của một nhân viên gồm: Linh hồn, Danh tính, Trí nhớ, Kỹ năng và Sao lưu" width="100%" />

| Phần | Nằm ở | Là gì |
| --- | --- | --- |
| Danh tính | `IDENTITY.md` | Nó là ai và công việc bạn giao |
| Linh hồn | `SOUL.md` | Cách nó nói và điều nó coi trọng |
| Trí nhớ | `MEMORY.md` · `memory/` | Những điều nó đã học về bạn và công việc |
| Kỹ năng | `skills/` | Các cách làm bạn thêm, dùng lại ở mọi việc |
| Sao lưu | máy của bạn | 30 bản chụp gần nhất; khôi phục bản nào cũng được, hoặc xuất ZIP |

Một nhân viên dùng một tài khoản Muse tại một thời điểm, và một tài khoản phục vụ nhiều nhất một nhân viên. Đội của bạn lớn tới đâu tuỳ số tài khoản Muse bạn có.

## Đổi tài khoản. Giữ nguyên nhân viên.

Một nhân viên AI không nên biến mất chỉ vì một tài khoản gặp chuyện. Thao tác đổi chuyển hồ sơ sang một tài khoản Muse khác của bạn qua 7 bước: sao lưu, đọc tài khoản đích, lập kế hoạch, ghi, đọc lại và so khớp, gắn, ghi nhận. Bước nào hỏng thì nhân viên ở nguyên chỗ cũ, và bạn có thể thử lại hoặc hoàn tác.

<img src="assets/2.0/keep-the-employee.vi.jpg" alt="Một bạn mascot Muse4AI ôm sổ ghi chép đi qua cây cầu nhỏ, từ ngôi nhà này sang ngôi nhà khác" width="100%" />

| ✅ Đi theo nhân viên | ➖ Ở lại tài khoản cũ |
| --- | --- |
| Danh tính, Linh hồn và các tệp nhà khác | Các hội thoại Muse cũ — tin nhắn tiếp theo mở hội thoại mới kèm một bản tóm tắt ngắn |
| Trí nhớ — MEMORY.md và mọi thứ trong memory/ | Phiên đăng nhập và các kết nối của tài khoản với dịch vụ khác |
| Các kỹ năng bạn đã thêm | Các tệp thiết lập riêng của tài khoản — có sao lưu, không bao giờ ghi sang tài khoản khác |
| Tên gọi cho agent, mã việc và lịch sử việc trong Muse4AI | Hạn mức sử dụng — mỗi tài khoản Muse giữ hạn mức riêng, do Muse đặt |
| Mọi bản sao lưu đã có trên máy bạn |  |

<img src="assets/2.0/demo-switch-account.vi.gif" alt="Ba ảnh chụp thật: Biên kịch đang ở Account A, hộp đổi tài khoản có phần xem trước, vẫn nhân viên đó trên Account B và lần đổi nằm trong lịch sử" width="100%" />

> Đổi tài khoản không thêm lượt dùng và không phải là cách né hạn mức của Muse. Chỉ dùng tài khoản của chính bạn và tuân theo điều khoản của Muse.

[Cách đổi tài khoản, từng bước →](https://muse4ai.andrewbabo.com/vi/docs/switch-account)

## Các mảnh ghép nối với nhau thế nào

<img src="assets/2.0/one-person-company.vi.jpg" alt="Bạn nhờ agent bằng lời thường; agent tới Muse4AI trên máy bạn qua MCP, REST hoặc dòng lệnh; Muse4AI giao việc cho từng nhân viên trên tài khoản Muse riêng; kết quả trở về kèm mã việc" width="100%" />

```text
  Bạn ──▶ agent của bạn (Claude · ChatGPT · Cursor · Codex · n8n · script)
                 │   MCP · REST · CLI          nhờ bằng lời thường
                 ▼
        ┌───────────────────────────┐   hồ sơ, việc, bản sao lưu, thư viện,
        │  Muse4AI trên máy bạn     │   khoá và lịch sử nằm trên ổ đĩa của bạn
        └───────────────────────────┘
           │            │            │      một nhân viên ↔ một tài khoản Muse của bạn
     @scriptwriter   @designer   @researcher
           └────────────┴────────────┘
                 ▼
               Muse  (lo phần suy nghĩ, trong hạn mức riêng của từng tài khoản)
```

Không có gì đi vòng qua máy chủ của chúng tôi, cũng không có tài khoản Muse4AI hay việc thu thập dữ liệu — lần duy nhất app gọi về website là để kiểm tra bản mới. App nói chuyện với Muse từ chính máy bạn, bằng phiên đăng nhập của bạn, và lưu dữ liệu ở `%APPDATA%\MuseStudio` (Windows) hoặc `~/.config/MuseStudio` (Linux). Muse, và hãng đứng sau agent của bạn, vẫn xử lý những gì bạn gửi cho họ.

## Agent của bạn làm được gì

Mỗi agent có khoá riêng hoặc kết nối riêng, và bạn chọn nó được làm gì. Khoá chỉ dùng để giao việc thì chỉ thấy những việc do chính nó giao.

Có ba lối vào: [MCP](https://muse4ai.andrewbabo.com/vi/docs/mcp-tools) với 33 công cụ, [REST](https://muse4ai.andrewbabo.com/vi/docs/employee-api) dưới `/v1` kèm tệp OpenAPI, và [dòng lệnh `muse4ai`](https://muse4ai.andrewbabo.com/vi/docs/cli) với 19 lệnh.

Quyền tăng dần, mức sau gồm cả mức trước: `read` (Chỉ xem tình trạng) → `generate` (Tạo và huỷ) → `staff` (Quản lý nhân viên). Chỉ trao `staff` cho công cụ mà bạn tin như chính mình.

| Để làm việc này | MCP | REST | `muse4ai` |
| --- | --- | --- | --- |
| Xem cả đội | `employee_list` | `GET /v1/employees` | `employees` |
| Giao một việc | `task_create` | `POST /v1/tasks` | `assign` |
| Chờ câu trả lời | `task_wait` | `GET /v1/tasks/{code}/wait` | `wait` |
| Nhắn tiếp | `task_reply` | `POST /v1/tasks/{code}/messages` | `reply` |
| Đổi tài khoản | `employee_set_account` | `POST /v1/employees/{ref}/account` | `swap` |
| Tạo ảnh hoặc video | `muse_generate` | `POST /v1/jobs` | — |

Bản cho máy đọc: `GET /v1/openapi.json` trên app đang chạy, [llms.txt](https://muse4ai.andrewbabo.com/llms.txt) và bộ kỹ năng trong `agent-kit/`.

[Bot Telegram](../desktop/telegram/README.md) dùng REST API cục bộ để trò chuyện trong chat riêng và trả câu trả lời, ảnh, video hoặc kết quả việc của nhân viên.

## Những đội bạn có thể dựng

<img src="assets/2.0/teams.vi.jpg" alt="Năm đội ví dụ — marketing, bán hàng, kỹ thuật, studio sáng tạo, nghiên cứu và vận hành — cùng một ô cho đội của riêng bạn" width="100%" />

Phòng ban ở đây đơn giản là cách bạn đặt tên và gom các nhân viên — Muse4AI không có sơ đồ tổ chức dựng sẵn, và nhân viên không tự chuyển việc cho nhau. Người quản lý là agent của bạn, hoặc chính bạn.

| Đội | Vai trò ví dụ |
| --- | --- |
| Phòng marketing AI | `@strategist` `@social-writer` `@seo` |
| Phòng bán hàng AI | `@lead-research` `@outreach` `@sales-report` |
| Phòng kỹ thuật AI | `@architect` `@qa` `@docs-writer` |
| Studio sáng tạo AI | `@creative-director` `@storyboard` `@scriptwriter` |
| Phòng nghiên cứu & vận hành AI | `@research-analyst` `@ops-assistant` `@knowledge` |

[Trang Đội ngũ AI](https://muse4ai.andrewbabo.com/vi/workforce) có một việc mẫu cho từng đội và những thứ đội đó cần ở bên ngoài Muse4AI; xem thêm [18 tình huống mẫu](https://muse4ai.andrewbabo.com/vi/use-cases).

## Mọi thứ của bản 1.0 vẫn còn nguyên

Bản 2.0 thêm một đội ngũ lên trên bản 1.0 và không thay thế thứ gì: Studio, Hàng chờ, Hàng loạt, Thư viện trên ổ đĩa, video dài hơn (tới 6 bước, khoảng 60 giây mỗi chuỗi), nhiều tài khoản Muse với proxy riêng, truy cập từ xa qua tunnel hoặc tên miền của chính bạn, cùng `muse_generate` và `muse_chat` cho agent. [Mọi tính năng →](https://muse4ai.andrewbabo.com/vi/features)

## Ảnh chụp màn hình

<table>
  <tr>
    <td width="50%"><img src="../content/shots/employees-team.vi@1x.webp" alt="Nhân viên — cả đội, tài khoản của từng người, đang làm gì, lần sao lưu gần nhất." width="100%" /></td>
    <td width="50%"><img src="../content/shots/employee-page.vi@1x.webp" alt="Một nhân viên — Danh tính, Linh hồn, Trí nhớ và kỹ năng, mở ra đọc và sửa được." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Nhân viên</b> — cả đội, tài khoản của từng người, đang làm gì, lần sao lưu gần nhất.</td>
    <td align="center"><b>Một nhân viên</b> — Danh tính, Linh hồn, Trí nhớ và kỹ năng, mở ra đọc và sửa được.</td>
  </tr>
  <tr>
    <td width="50%"><img src="../content/shots/task-detail.vi@1x.webp" alt="Một việc — yêu cầu, câu trả lời, các tệp, ô nhắn tiếp." width="100%" /></td>
    <td width="50%"><img src="../content/shots/settings-api-staff.vi@1x.webp" alt="API &amp; agent — mỗi agent một khoá, kèm quyền do bạn chọn." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Một việc</b> — yêu cầu, câu trả lời, các tệp, ô nhắn tiếp.</td>
    <td align="center"><b>API &amp; agent</b> — mỗi agent một khoá, kèm quyền do bạn chọn.</td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%"><img src="../content/shots/studio-video.vi@1x.webp" alt="Studio — gõ prompt, đính ảnh tham chiếu, chạy." width="100%" /></td>
    <td width="50%"><img src="../content/shots/queue-list.vi@1x.webp" alt="Hàng chờ — trạng thái trực tiếp, hình thu nhỏ, xem nhanh." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Studio</b> — gõ prompt, đính ảnh tham chiếu, chạy.</td>
    <td align="center"><b>Hàng chờ</b> — trạng thái trực tiếp, hình thu nhỏ, xem nhanh.</td>
  </tr>
  <tr>
    <td width="50%"><img src="../content/shots/library-grid.vi@1x.webp" alt="Thư viện — mọi thứ bạn đã tạo, nằm trên ổ đĩa." width="100%" /></td>
    <td width="50%"><img src="../content/shots/batch-list.vi@1x.webp" alt="Hàng loạt — nhiều prompt trong một lần." width="100%" /></td>
  </tr>
  <tr>
    <td align="center"><b>Thư viện</b> — mọi thứ bạn đã tạo, nằm trên ổ đĩa.</td>
    <td align="center"><b>Hàng loạt</b> — nhiều prompt trong một lần.</td>
  </tr>
</table>

## Những gì chúng tôi đã đo

Kết quả từ các lần thử của chính chúng tôi, kèm điều kiện. Mỗi con số mô tả một lần chạy, không phải lời hứa cho tài khoản của bạn.

| | Cái gì | Điều kiện |
| --- | --- | --- |
| **20** | việc cùng lúc cho một nhân viên | Trên Muse thật, một nhân viên trên một tài khoản: 20/20 việc xong sau 31 giây, không lẫn câu trả lời (07/12/2026). |
| **96–190 s** | để chuyển một nhân viên sang tài khoản khác | Hai lần chuyển tài khoản thật: 96 giây với “Làm sạch rồi nạp”, 190 giây với “Nạp thêm”. Sau đó nhân viên trả lời đúng nó là ai trên tài khoản mới. |

## Giới hạn, riêng tư và an toàn

- Mỗi lượt của một việc là một câu trả lời của Muse và tính vào hạn mức của tài khoản đó. Muse4AI không thay đổi hạn mức nào.
- App làm việc khi máy bạn đang bật và app đang mở. Lịch chạy và việc chuyển giao giữa các nhân viên là phần của agent.
- Câu trả lời hiện đúng như Muse viết. Muse4AI không kiểm chứng nội dung — hãy tự xác minh những gì quan trọng trước khi dùng.
- App điều khiển phiên Muse *của chính bạn*, nên có thể hỏng khi Muse thay đổi trang của họ.

## Lộ trình

Đây là dự định, không phải lời hứa; chưa việc nào có ngày.

- Thử đăng nhập Muse thật trên Linux, để bản Linux thôi mang nhãn “thử nghiệm”.
- Bộ cài Windows có ký số.
- Bản cho macOS, khi kiểm được trên một máy Mac thật.

## Tự build từ mã nguồn

```bash
cd desktop            # Node.js 22+, không có module native
npm install
npm test              # 1.243 bài kiểm
npm run build && npm start
npm run package:win   # ZIP Windows + đầu vào cho bộ cài
npm run package:linux # tar.gz Linux x64 (thử nghiệm)
```

Mỗi lần đẩy mã và mỗi thứ Hai, GitHub Actions chạy lại bộ kiểm, kiểm kiểu, quét thư viện và bí mật, rồi so bộ cài đang công bố với mã SHA-256 đã đăng.

## Cộng đồng

Gặp lỗi hoặc có ý tưởng: [mở một issue](https://github.com/andrew-babo/muse4ai/issues/new/choose), tiếng Việt hay tiếng Anh đều được. Muốn góp sức: [CONTRIBUTING.md](../CONTRIBUTING.md) · [Quy tắc ứng xử](../CODE_OF_CONDUCT.md). Lỗi bảo mật, xin báo riêng: [SECURITY.md](../SECURITY.md).

## Giấy phép

[MIT](../LICENSE) © 2026 Andrew Babo. Ghi công bên thứ ba: `desktop/LICENSES/`. “Meta” và “Muse” là nhãn hiệu của chủ sở hữu tương ứng. Mascot là tranh minh hoạ tạo bằng AI; ảnh chụp màn hình là app thật với dữ liệu thử — [nguồn từng hình](assets/2.0/README.md).
