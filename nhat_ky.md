# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
|1  | A |e65c0cd | Hỏi trước | src/filters.js | 14 test, 7 pass, 7 fail | Giữ | 3/3 test Phần A đạt, các test còn lỗi thuộc B, C, D chưa triển khai |
| 2 | B | bb3e3b2 | Hỏi trước | src/report.js | 14 test, 9 pass, 5 fail | Giữ | 2/2 test Phần B đạt, Phần A tiếp tục đạt; các test còn lỗi thuộc C, D chưa triển khai |
| 3 | C | 4ac9086 | Hỏi trước | src/tasks.js | 14 test, 12 pass, 2 fail | Giữ | 3/3 test Phần C đạt; A, B tiếp tục đạt; 2 test còn lỗi thuộc Phần D chưa triển khai |
| 4 | D | 78f8c09 | AI hỗ trợ code | src/tabs.js | 14 test, 14 pass, 0 fail | Giữ | Hoàn thành hàm renderTabs với sự hỗ trợ của ChatGPT; toàn bộ 14 test đều đạt |

## Yêu cầu đã gửi   

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.
# 1 
tôi cần bạn hoàn thành chức năng `filterByStatus` trong file `filters.js` , không được sửa bất kì file khác . yêu cầu chức năng 1. Nếu status là `'all'`, trả về tất cả công việc.
2. Nếu status là `'active'`, chỉ trả về những công việc chưa hoàn thành.
3. Nếu status là `'done'`, chỉ trả về những công việc đã hoàn thành.
4. Một công việc chỉ được coi là đã hoàn thành khi và chỉ khi `done === true`. Mọi giá trị khác đều được coi là chưa hoàn thành, bao gồm `false`, không có trường done, chuỗi `'false'` và số `1`.
5. status phải được loại bỏ khoảng trắng ở hai đầu và chuyển về chữ thường trước khi kiểm tra. Ví dụ `' Done '` tương đương `'done'`.
6. Nếu status không phải chuỗi, không truyền status, là null hoặc có giá trị không hợp lệ thì xử lý như `'all'`, trả về tất cả công việc và không báo lỗi.
7. Luôn trả về một mảng mới, không làm thay đổi mảng tasks ban đầu.
8. Giữ nguyên thứ tự các công việc trong danh sách ban đầu.
**Yêu cầu thực hiện:**

- Đọc file `src/filters.js` trước khi sửa.
- Chỉ triển khai đúng hàm được yêu cầu.
- Không tự ý refactor hoặc thay đổi các phần không liên quan.
- Sau khi sửa, giải thích ngắn gọn cách hoạt động.
- Không commit Git. Tôi sẽ tự kiểm tra và commit sau khi duyệt diff.
Trước khi thực hiện, hãy trình bày ngắn gọn kế hoạch sửa đổi và chờ tôi phê duyệt.

# 2 
tôi cần bạn hoàn thành chức năng #sym:countOverdueByAssignee trong file @report.js , không được sửa các file khác . - Thống kê số công việc quá hạn theo từng người được giao.
- Một công việc được tính là quá hạn khi:

- Chưa hoàn thành (`task.done !== true`).
- Có ngày đến hạn hợp lệ theo định dạng `YYYY-MM-DD`.
- Ngày đến hạn nhỏ hơn ngày hiện tại theo giờ máy của `now`.
- Công việc đến hạn đúng ngày hiện tại không được tính là quá hạn.
- Dùng tham số `now` để xác định ngày hiện tại, không tự lấy thời gian hiện tại của hệ thống.
- Xác định ngày theo giờ địa phương của `now`, không dùng `toISOString()` để lấy ngày.
- Tên người được giao phải được `trim()`.
- Nếu người được giao thiếu, không phải chuỗi hoặc chỉ chứa khoảng trắng thì sử dụng tên `Chưa giao`.
- Chỉ trả về những người có ít nhất một công việc quá hạn.
- Nếu `now` không hợp lệ, ném lỗi với thông báo chính xác: `Thời điểm không hợp lệ`. - Chỉ được sửa file `src/report.js`.
- Không sửa file test, package.json hoặc bất kỳ file nào khác.
- Không cài thêm thư viện.
- Không tự ý commit Git. 1. Đọc `src/report.js` và các file liên quan cần thiết để hiểu cách dữ liệu ngày tháng đang được xử lý.
2. Trình bày kế hoạch triển khai ngắn gọn.
3. Chờ tôi xác nhận trước khi chỉnh sửa.
4. Sau khi được xác nhận, thực hiện thay đổi.
5. Tự kiểm tra các trường hợp:

- Công việc quá hạn và chưa hoàn thành.
- Công việc đã hoàn thành.
- Công việc đến hạn hôm nay.
- Công việc không có người được giao.
- Nhiều công việc thuộc cùng một người.
- Thời điểm `now` không hợp lệ.
- Mốc thời gian có múi giờ khác nhau. ## 5. Báo cáo
Sau khi hoàn thành, báo cáo:

- File đã chỉnh sửa.
- Cách xác định ngày địa phương.
- Cách xử lý người được giao.
- Các trường hợp đã kiểm tra.
- Xác nhận không sửa file ngoài phạm vi.
Không commit Git và không tự ý sửa các chức năng khác.

3 . tôi cần bạn hoàn thành chức năng `renameTask(list, id, newTitle)` trong `src/tasks.js`  **Yêu cầu:**

1. Tìm công việc có `id` tương ứng và đổi tiêu đề thành `newTitle`.
2. Phải xử lý bất biến (immutable): không sửa trực tiếp mảng `list` hoặc object công việc ban đầu. Trả về một mảng mới.
3. Chuẩn hóa tiêu đề bằng `trim()` trước khi lưu.
4. Nếu `newTitle` không phải chuỗi hoặc sau khi trim là chuỗi rỗng, ném lỗi:
`Tiêu đề phải là chuỗi khác rỗng`
5. Nếu tiêu đề sau khi trim dài hơn 60 ký tự, ném lỗi:
`Tiêu đề tối đa 60 ký tự`
6. Nếu không tìm thấy ID, ném lỗi theo định dạng:
`Không có việc T9` (thay T9 bằng ID được truyền vào).
7. Giữ nguyên tất cả trường dữ liệu khác của công việc và các công việc còn lại.
**Giới hạn:**

- Chỉ được chỉnh sửa `src/tasks.js`.
- Không chỉnh sửa test, package.json hoặc file khác.
- Không commit Git.
- Không tự ý thay đổi các chức năng khác.
**Cách làm:**

- Trước tiên, hãy đọc `src/tasks.js` và các test liên quan.
- Đưa ra kế hoạch ngắn gọn và chờ tôi xác nhận trước khi sửa code.
- Sau khi được xác nhận, mới tiến hành sửa.
- Cuối cùng, báo cáo file đã sửa, nội dung thay đổi và kết quả kiểm tra. Không tự commit.