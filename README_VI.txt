TANGPT - HƯỚNG DẪN CÀI ĐẶT

1. Giải nén tệp ZIP.
2. Mở thư mục TanGPT bằng VS Code hoặc tải các tệp lên GitHub.
3. Trên máy tính cần cài Node.js.
4. Mở Terminal tại thư mục dự án và chạy:
   npm install
5. Sao chép .env.example thành .env.
6. Mở .env và thay your_api_key_here bằng API key của bạn.
   KHÔNG đưa API key lên GitHub, không gửi API key cho người khác.
7. Chạy:
   npm start
8. Mở trình duyệt tại http://localhost:3000

ĐƯA LÊN GITHUB:
- Tải toàn bộ nội dung trong thư mục TanGPT lên repository.
- Không tải tệp .env hoặc thư mục node_modules lên GitHub.
- Chỉ tải .env.example để làm mẫu.

LƯU Ý:
- Đây là phiên bản khởi đầu có giao diện chat, lịch sử lưu trên trình duyệt,
  chuyển giao diện sáng/tối và gọi AI qua máy chủ.
- Muốn chạy trực tuyến cần triển khai máy chủ Node.js (ví dụ Render).
- Khi triển khai, thêm OPENAI_API_KEY trong phần Environment Variables của dịch vụ.
- Mô hình đang dùng: gpt-4.1-mini. Có thể đổi tên model trong server.js nếu tài khoản API hỗ trợ.
