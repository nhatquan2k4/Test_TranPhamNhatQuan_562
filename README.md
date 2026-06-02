# Vertical Video Feed

Trang xem video dạng cuộn dọc được xây bằng Next.js App Router, TypeScript và Tailwind CSS.

## Chạy project

```bash
npm install
npm run dev
```

Mở `http://localhost:3000` để xem giao diện.

## Tính năng chính

- Layout cuộn dọc bằng CSS scroll snap, mỗi video dừng theo từng màn hình.
- Trên mobile video chiếm toàn màn hình, trên desktop video giữ khung 9:16 ở giữa.
- Click trực tiếp vào video để play/pause.
- Auto play/pause khi scroll bằng Intersection Observer.
- Nút tim có state riêng, đổi màu đỏ và tăng/giảm số like.
- Navigation responsive: bottom nav trên mobile, sidebar bên trái trên desktop.

## Logic Play/Pause khi cuộn trang

Component `VideoFeed` lưu danh sách video DOM bằng `Map<string, HTMLVideoElement>`.
Sau khi render, `IntersectionObserver` theo dõi từng video với các mốc visibility `0`, `0.35`, `0.65`, `1`.

Khi một video đạt từ `65%` trong viewport, app set video đó là active, pause các video còn lại và gọi `video.play()`. Khi video bị cuộn ra dưới `35%`, app gọi `video.pause()` để tránh nhiều video phát cùng lúc.

Khi người dùng click để pause thủ công, id video được lưu vào `manuallyPausedIds`. Nhờ vậy observer không tự phát lại video đó ngay khi nó vẫn đang nằm trong viewport; người dùng cần click lại để play. Video dùng `muted`, `playsInline`, `loop` và preload dạng `metadata` cho video chưa active để giảm tải ban đầu.
