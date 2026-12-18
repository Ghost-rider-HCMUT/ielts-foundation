# Mindset for IELTS Foundation — Interactive Study Web App

Trang web học tương tác chi tiết **A–Z** cho toàn bộ 10 Units (70 bài học) của giáo trình **Mindset for IELTS Foundation (Cambridge)**.

## Tính năng chính
- **10 Units đầy đủ 7 bài học/Unit:** Từ vựng + Flashcard 3D (có IPA & phát âm UK), Ngữ pháp trọng tâm + lỗi sai hay gặp, Reading + IELTS Exam Tips + Highlight đoạn văn, Listening Lab (Audio mô phỏng nhiều giọng đọc + chỉnh tốc độ + ẩn/hiện Script), Speaking Studio (Cue Card + Đồng hồ đếm ngược + Ghi âm tự nghe lại + Bài mẫu Shadowing), Writing Workshop (Dàn ý + Trình soạn thảo đếm từ + Checklist tự chấm + Bài mẫu phân tích), và Tổng ôn Mini Test chấm điểm tự động.
- **Chế độ tương tác lớp học (Reload là làm mới):** Toàn bộ đáp án, highlight, flashcard và nháp bài viết chỉ giữ trong phiên hiện tại và tự động làm mới khi tải lại trang (F5) hoặc bấm nút **Làm mới phiên**, giúp giáo viên hướng dẫn trực tiếp cho học viên hoặc học viên luyện lại nhiều lần.
- **Chia sẻ link trực tiếp tới từng bài học:** Hỗ trợ hash URL (ví dụ `#/unit-03/grammar`), không bao giờ bị lỗi 404 khi reload trên GitHub Pages.

## Chạy thử ở máy (Local)
```bash
npm install
npm run dev
```

## Deploy tự động lên GitHub Pages bằng GitHub Actions
1. Tạo repository mới trên GitHub và push thư mục `mindset-foundation-web` (hoặc cả thư mục `D:\ielts`) lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sẽ tự động build và deploy lên link `https://<username>.github.io/<repo-name>/`.
