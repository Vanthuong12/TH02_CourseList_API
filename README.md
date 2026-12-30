# TH02 — Ứng dụng danh sách khóa học sử dụng REST API

Ứng dụng React Native / Expo hiển thị danh sách khóa học tiếng Việt bằng cách gọi REST API (`fetch()`), chuẩn hóa dữ liệu JSON qua lớp model, tách biệt dịch vụ và giao diện, hỗ trợ tìm kiếm theo từ khóa, kéo làm mới (`FlatList`), trạng thái tải (`loading`) và xử lý lỗi HTTP/mạng kèm nút **Thử lại**.

## Thông tin bài làm
- **Sinh viên:** Cao Văn Thượng
- **Lớp:** CĐ-CNTT18B
- **Nhiệm vụ:** TH02 — Ứng dụng danh sách khóa học sử dụng REST API
- **Môi trường thử nghiệm:** Expo Snack (`TH02_CourseList_API`)
- **Endpoint API:** `https://jsonplaceholder.typicode.com/posts?_limit=10`

## Cấu trúc thư mục
```text
.
├── App.js
├── README.md
├── images/
│   ├── 01-courses-list.png
│   ├── 02-search-filter.png
│   └── 03-error-retry.png
├── package.json
└── src/
    ├── components/
    │   └── CourseCard.js
    ├── models/
    │   └── course.js
    ├── screens/
    │   └── CourseListScreen.js
    └── services/
        └── courseService.js
```

## Kiến trúc & chức năng
- **`src/models/course.js`:** Ánh xạ và chuẩn hóa dữ liệu JSON trả về qua `mapCourse(raw)` thành `{ id, title, level, description }` hiển thị tiếng Việt.
- **`src/services/courseService.js`:** Thực hiện `GET` bằng `fetch()`, kiểm tra `response.ok`, xác thực mảng JSON và ném lỗi kèm mã HTTP nếu thất bại.
- **`src/components/CourseCard.js`:** Component thẻ khóa học tái sử dụng, nhận dữ liệu qua `props`.
- **`src/screens/CourseListScreen.js`:** Quản lý `courses`, `searchQuery`, `loading`, `error`; render danh sách bằng `FlatList`; lọc từ khóa không phân biệt hoa/thường bằng `useMemo`; hỗ trợ **Thử lại** và kéo làm mới.
- **`App.js`:** Điểm vào ứng dụng, bọc `SafeAreaView` và gọi `CourseListScreen`.

## Hướng dẫn chạy trên Expo Snack
1. Mở dự án trên Expo Snack và giữ đúng cấu trúc thư mục `src/`.
2. Kiểm tra `App.js` trỏ tới `./src/screens/CourseListScreen`.
3. Chuyển sang tab **Web** (hoặc quét QR bằng Expo Go) và bấm **Save**.

## Minh chứng kiểm thử (PC1–PC5)
### 1. Danh sách khóa học (GET 200)
![Danh sách khóa học](./images/01-courses-list.png)

### 2. Tìm kiếm và lọc dữ liệu
![Tìm kiếm khóa học](./images/02-search-filter.png)

### 3. Xử lý lỗi HTTP 404 & nút Thử lại
![Lỗi HTTP 404 và nút Thử lại](./images/03-error-retry.png)

## Ghi chú khi nộp bài
- Đảm bảo repository GitHub ở chế độ **Public**.
- Sau khi chụp ảnh lỗi `HTTP 404`, đã khôi phục `DEFAULT_ENDPOINT` trong `src/services/courseService.js` về `https://jsonplaceholder.typicode.com/posts?_limit=10` và xóa đoạn delay test (nếu có).