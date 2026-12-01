IHAX BIO WEBSITE — V3 (ADMIN ONLINE)

THÀNH PHẦN
- Trang cá nhân: index.html
- Trang quản trị: /admin/ hoặc /admin/index.html
- Cấu hình Supabase: config.js
- SQL thiết lập: supabase-setup.sql

CÀI ĐẶT ĐỂ ADMIN LƯU ONLINE
1. Tạo project Supabase tại https://supabase.com/
2. Trong Project Settings > API, lấy Project URL và anon/public key.
3. Mở config.js, thay YOUR_SUPABASE_PROJECT_URL và YOUR_SUPABASE_ANON_KEY bằng thông tin project.
   Chỉ dùng anon/public key ở website. Tuyệt đối không đưa service_role key lên web.
4. Vào Supabase > SQL Editor, chạy toàn bộ nội dung file supabase-setup.sql.
5. Vào Authentication > Users, tạo user quản trị bằng email và mật khẩu của bạn.
   Không bật public sign-up nếu chỉ mình bạn được quản trị.
6. Tải toàn bộ thư mục website lên Netlify.
7. Mở https://TEN-MIEN-CUA-BAN/admin/ và đăng nhập bằng user đã tạo.
8. Chỉnh hồ sơ, link Discord/TikTok/Roblox/Telegram, font, ảnh, nhạc rồi bấm Lưu và xuất bản.

BẢO MẬT
- Admin đăng nhập qua Supabase Auth; không có mật khẩu admin hard-code trong HTML.
- Không chia sẻ anon key là secret? Đây là public/anon key dùng phía trình duyệt; bảo mật thực tế nằm ở RLS và policy.
- Không bao giờ đưa service_role key vào config.js.
- SQL cho phép khách đọc nội dung profile; chỉ authenticated user được ghi.
- Nếu muốn nhiều admin, chỉ tạo tài khoản cho người bạn tin cậy.

LƯU Ý
- Trang admin cần Supabase để đồng bộ online; nếu chưa cấu hình, admin sẽ báo cần thiết lập.
- Các thay đổi sau khi lưu được trang chủ tải từ Supabase, nên khách truy cập cũng thấy.
- Tên miền Netlify cần được thêm vào Authentication > URL Configuration nếu Supabase yêu cầu redirect URL.
- Đây là bản khung đã tích hợp; hãy thử upload một ảnh nhỏ và một file MP3 trước khi đưa nội dung lớn lên.


DEPLOY GITHUB + NETLIFY TREN IPHONE
1. Mo ung dung Tep (Files) > Downloads, cham file ZIP de giai nen.
2. Mo github.com, dang nhap, tao repository moi ten IHAX-BIO, chon Public hoac Private deu duoc.
3. Trong repository, chon Add file > Upload files. Upload TOAN BO NOI DUNG ben trong thu muc ihax-bio (index.html, script.js, style.css, config.js, README.txt, supabase-setup.sql va thu muc admin). Khong upload nguyen file ZIP lam website.
4. Commit changes.
5. Mo app.netlify.com > Add new project > Import an existing project > GitHub. Cap quyen Netlify neu duoc hoi, chon repository IHAX-BIO.
6. Build command de trong; Publish directory dat la "." neu cac file index.html nam ngay o goc repository. Chon Deploy.
7. Khi deploy xong, mo link Netlify va them /admin/ de vao trang quan tri.

SUPABASE AUTH
- Trong Supabase > Authentication > Users, tao user admin thu cong.
- Trong Authentication > Settings / Sign In, tat public sign-ups neu chi muon mot minh ban co tai khoan.
- Khong tao tai khoan cho nguoi la. Khong dua sb_secret / service_role key len GitHub hay Netlify.
- SQL setup tao bang va Storage bucket. Can chay SQL mot lan trong Supabase SQL Editor; GitHub khong tu chay SQL.
- File config.js da duoc dien Project URL va Publishable key. Publishable key duoc phep dung o trinh duyet; RLS va Auth policies moi la lop bao ve.
