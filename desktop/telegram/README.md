# Bot Telegram cho Muse4AI

Bot chạy trên cùng máy với Muse4AI. Bot nhận tin nhắn từ một tài khoản Telegram qua long polling, gọi REST API cục bộ của Muse4AI và gửi câu trả lời hoặc tệp kết quả về chat riêng. Cả bot và Muse4AI cần đang chạy. Máy không cần cổng public hay webhook.

## Cài đặt

1. Tạo bot bằng [@BotFather](https://t.me/BotFather) và giữ token trong máy.
2. Trong Muse4AI, mở **Cài đặt → API & agent**, bật API ở chế độ cục bộ và tạo khóa quyền **Tạo và huỷ**. Tài khoản Muse cần đăng nhập trong ứng dụng để xử lý công việc.
3. Cài Node.js 24 nếu máy chưa có. Trong thư mục `desktop/` của repo, tạo tệp `.env.telegram` rồi điền cấu hình. Git bỏ qua tệp này. Nếu bạn đặt các biến môi trường trực tiếp, chúng được ưu tiên hơn tệp.

   ```dotenv
   TELEGRAM_BOT_TOKEN=token-tu-BotFather
   TELEGRAM_USER_ID=123456789
   MUSE4AI_KEY=khoa-tao-va-huy
   MUSE4AI_URL=http://127.0.0.1:47821
   ```

   `TELEGRAM_USER_ID` là ID số của tài khoản Telegram cá nhân. Nếu chưa biết ID, gửi một tin nhắn riêng đến bot khi bot chưa chạy. Ở thư mục `desktop/`, chạy lệnh sau để đọc ID người gửi từ Telegram. Lệnh đọc token từ tệp và chỉ in ID.

   ```sh
   node --env-file=.env.telegram
   ```

   Trong cửa sổ Node.js vừa mở, chạy đoạn sau, rồi gõ `.exit`.

   ```js
   const r = await fetch("https://api.telegram.org/bot" + process.env.TELEGRAM_BOT_TOKEN + "/getUpdates");
   const d = await r.json();
   for (const u of d.result ?? []) if (u.message?.chat?.type === "private") console.log(u.message.from.id);
   ```

4. Từ `desktop/`, chạy `npm run bot:telegram`. Mở chat riêng với bot và nhắn «Muse4AI đang hoạt động không?» để kiểm tra kết nối. Chỉ chạy một tiến trình polling cho mỗi token.

## Trò chuyện

| Bạn muốn | Tin nhắn ví dụ |
| --- | --- |
| Hỏi Muse | «Viết ba câu giới thiệu sản phẩm.» |
| Hỏi tiếp | «Viết ngắn hơn và dùng giọng vui hơn nhé.» |
| Tạo ảnh | «Tạo giúp mình một ảnh ly cà phê cạnh cửa sổ.» |
| Làm video | «Làm một video đường phố trong mưa đêm.» |
| Giao việc | «Giao cho Biên kịch: viết ba đoạn mở đầu.» Dùng tên hoặc định danh trong Muse4AI. |
| Bắt đầu chủ đề riêng | «Bắt đầu cuộc trò chuyện mới.» |

Bot nhận diện các câu yêu cầu tạo ảnh, làm video và giao việc rõ ràng. Các tin nhắn còn lại được chuyển đến Muse để trò chuyện. Tin nhắn hỏi đáp chạy theo thứ tự và dùng chung ngữ cảnh cho đến khi bạn yêu cầu bắt đầu cuộc trò chuyện mới.

Bot trả lời trực tiếp cho tin nhắn hỏi đáp. Với ảnh, video và việc giao cho nhân viên, bot gửi mã việc trước rồi gửi kết quả khi xong. Kết quả văn bản dài được đính kèm dưới dạng tệp. MP4 được gửi dưới dạng video, các tệp khác được gửi ở định dạng gốc. Với tệp vượt 50 MB, xem kết quả trong Muse4AI. Tin nhắn, prompt và kết quả bạn trao đổi qua bot đi qua dịch vụ Telegram. [Giới hạn tệp Telegram](https://core.telegram.org/bots/api#senddocument)

Bot dùng SQLite để lưu tin nhắn đang chờ, mã hội thoại và tiến độ gửi tại `%LOCALAPPDATA%\muse4ai-telegram` trên Windows hoặc `${XDG_STATE_HOME:-~/.local/state}/muse4ai-telegram` trên Linux. Bot bỏ nội dung tin nhắn đang chờ khỏi hàng đợi SQLite khi Muse4AI nhận lượt hỏi. Khởi động lại với cùng tài khoản Telegram, token và khóa API để tiếp tục cuộc trò chuyện.

