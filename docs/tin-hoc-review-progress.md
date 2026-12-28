# Tiến độ nghiệm thu Tin học — 27/12/2026

Dữ liệu đọc trực tiếp ở main `a87dad2bcd27cfaa5e3d5d93576cc0ed11fa3f18`: 791 bài, 35 nhóm, 791 ID duy nhất. Không thiếu tiêu đề, tình huống, bước, ví dụ, lưu ý, URL nguồn; 513 nguồn phân loại tổng quan, 277 tham khảo, 1 specific. 42 bản ghi thiếu platform; 758 thiếu danh sách versions (không phải mọi bài cần ghi phiên bản; xác định khi có căn cứ). Các số trên là kiểm tra metadata, không xác nhận URL bên ngoài, nội dung hoặc sản phẩm.

## Tiến độ theo nhóm

| Nhóm | Tổng | Nguồn tổng quan | Thiếu platform | Có đối chiếu nguồn lịch sử | Mẫu compact #7 | Trạng thái |
|---|---:|---:|---:|---:|---:|---|
| Word | 180 | 163 | 0 | 3 | 0 | 10 bài đầu đã đối chiếu; chưa cập nhật |
| Excel | 217 | 161 | 0 | 33 | 10 | 10 bài PR #7; 5 bài PR #5 đang CI |
| PowerPoint | 150 | 136 | 0 | 1 | 0 | Chưa rà toàn cụm |
| Windows | 74 | 53 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Sheets | 21 | 0 | 0 | 14 | 0 | Chưa rà toàn cụm |
| Docs | 8 | 0 | 0 | 8 | 0 | Chưa rà toàn cụm |
| Slides | 8 | 0 | 0 | 8 | 0 | Chưa rà toàn cụm |
| Forms | 5 | 0 | 0 | 5 | 0 | Chưa rà toàn cụm |
| Gmail | 9 | 0 | 0 | 6 | 0 | Chưa rà toàn cụm |
| Drive | 6 | 0 | 0 | 6 | 0 | Chưa rà toàn cụm |
| PDF | 5 | 0 | 5 | 0 | 0 | Chưa rà toàn cụm |
| Chrome | 6 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Bảo mật | 5 | 0 | 4 | 0 | 0 | Chưa rà toàn cụm |
| Thiết bị | 5 | 0 | 5 | 0 | 0 | Chưa rà toàn cụm |
| AI | 5 | 0 | 5 | 0 | 0 | Chưa rà toàn cụm |
| Outlook | 13 | 0 | 6 | 0 | 0 | Chưa rà toàn cụm |
| OneDrive | 4 | 0 | 3 | 0 | 0 | Chưa rà toàn cụm |
| Teams | 5 | 0 | 5 | 0 | 0 | Chưa rà toàn cụm |
| macOS | 6 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Firefox | 1 | 0 | 1 | 0 | 0 | Chưa rà toàn cụm |
| Mạng | 4 | 0 | 4 | 0 | 0 | Chưa rà toàn cụm |
| Cơ bản | 6 | 0 | 4 | 1 | 0 | Chưa rà toàn cụm |
| OneNote | 3 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Loop | 1 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| To Do | 3 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Power Automate | 3 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Zotero | 4 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| iPhone | 6 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Android | 4 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| LibreOffice | 5 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Calendar | 4 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Power BI | 5 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Python | 3 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| SQL | 3 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |
| Web | 4 | 0 | 0 | 0 | 0 | Chưa rà toàn cụm |

Hồ sơ cũ content-verification-711.json có 711 ID hiện còn, 85 có sourceReview, 148/169 biểu thức đạt engine độc lập, 21 không đạt/chưa đánh giá, 0 xác minh toàn sản phẩm. Không cộng số nguồn lịch sử với kết quả mới khi chưa khử trùng ID.

## Lượt này

- PR #7: 10 bài Excel đã đọc và mở đúng 10 URL Microsoft Support; kiểm tra SUM, Freeze Panes, Remove Duplicates, in vừa trang, IFERROR, danh sách thả, COUNTIF, SUMIFS, lọc, Alt+Enter. CI search 52140031156 và acceptance 52140031103 thành công; merge c304497e682ba1c87e73e3e285b15b25d07f6a90, Pages build/deploy 52141019173 thành công trên a87dad2. Chưa truy cập HTTP độc lập (môi trường không phân giải tên miền).
- PR #5: đọc 5 bản ghi thay đổi, đối chiếu các trang Microsoft Support đúng chủ đề và hai nguồn ExcelJet XLOOKUP. Hợp nhất dữ liệu theo ID với main, giữ nguyên 786 bản ghi khác, bảo toàn 10 pilot và kiểm tra hai bài custom. Head 5b8ebf58231cef3d7571118549c54f421b455b58; chờ CI mới, chưa live.
- Word: 10 bản ghi dưới đây đã đọc bước/ví dụ/lưu ý và đối chiếu nguồn chính thức; chưa sửa dữ liệu vì PR #5 đang dùng cùng tệp dữ liệu/trình sinh trang. Không coi là nghiệm thu trên Word thật.

| ID | Nguồn đã mở | Kết quả / sửa đề xuất |
|---|---|---|
| word-hoan-tac-thao-tac-vua-lam | [Microsoft Support](https://support.microsoft.com/vi-vn/office/foundations-experiences/undo-redo-or-repeat-an-action) | Ctrl+Z/Y; bổ sung Ctrl+Y cũng có thể lặp lại thao tác, không phải lúc nào cũng làm lại được. |
| word-tim-kiem-tu-trong-van-ban | [Microsoft Support](https://support.microsoft.com/en-us/word/use-the-navigation-pane-in-word) | Ctrl+F, tìm và chọn kết quả trong Navigation; giữ bước hiện có. |
| word-thay-the-tu-trong-van-ban | [Microsoft Support](https://support.microsoft.com/en-us/word/training/find-and-replace-text-in-word) | Find Next/Replace/Replace All; ưu tiên thay từng chỗ, thêm đường Home > Editing > Replace nếu cần. |
| word-hien-hoac-an-ky-tu-dinh-dang | [Microsoft Support](https://support.microsoft.com/vi-vn/word/show-or-hide-tab-marks-in-word) | Nút ¶, ký tự không in; nếu vẫn hiện, kiểm tra File > Options > Display; phím tắt đối chiếu tài liệu phím tắt. |
| word-sao-chep-cat-va-dan-van-ban | [Microsoft Support](https://support.microsoft.com/vi-vn/accessibility/word/keyboard-shortcuts-in-word) | Ctrl+C/X/V trên Word desktop; giữ cảnh báo cắt khác sao chép. |
| word-chon-toan-bo-van-ban | [Microsoft Support](https://support.microsoft.com/vi-vn/word/select-text) | Ctrl+A; giữ cảnh báo xóa cả tài liệu. |
| word-dan-chu-khong-bi-mang-theo-dinh-dang-cu | [Microsoft Support](https://support.microsoft.com/en-us/word/control-the-formatting-when-you-paste-text) | Keep Text Only bỏ đối tượng đồ họa, bảng chuyển thành đoạn; ghi rõ kiểm tra kết quả. |
| word-chuyen-nhanh-den-mot-trang-trong-tai-lieu | [Microsoft Support](https://support.microsoft.com/vi-vn/accessibility/word/keyboard-shortcuts-in-word) | Ctrl+G mở Go To; kiểm tra cách đánh số trang khi nhiều section. |
| word-dem-so-tu-va-so-ky-tu-trong-word | [Microsoft Support](https://support.microsoft.com/vi-vn/word/training/show-word-count) | Chọn đoạn, xem số từ và bấm thanh trạng thái để xem số ký tự. |
| word-in-dam-van-ban | [Microsoft Support](https://support.microsoft.com/vi-vn/word/make-the-text-bold) | Ctrl+B và Home > Bold; giữ phân biệt Heading với in đậm. |

## Tiếp nối

Xử lý PR #5 trước khi thay data/office-guides.js; sau khi CI xanh và merge, thực thi nhóm Word đã đối chiếu, dùng mẫu ngắn có nguồn đúng thao tác nhưng không lược cảnh báo; kiểm tra generator, HTML, link và index. Rà tiếp Word/Excel/PowerPoint/Windows/PDF theo nhóm nhỏ có bằng chứng. Chưa nhóm nào đạt nghiệm thu toàn diện trong lượt này. Ghi riêng: đã đọc nguồn, đã sửa, CI đạt, deploy, smoke test HTTP và kiểm thử phần mềm gốc nếu thực hiện được. Chưa nghiệm thu các nhóm chỉ dựa trên danh mục hoặc CI cấu trúc.

## 28/12/2026 — Ảnh cuối bài theo bước

- PR #11 (0d7a004): search regression, Website acceptance và Pages đều success. 791 bài đã qua kiểm thử cấu trúc ở HEAD trước thay đổi này; chưa nghiệm thu nội dung.
- Sửa 1 bài Word `word-doi-font-chu-va-co-chu`: chỉ rõ vị trí ô tên font và ô số liền kề, gộp ví dụ vào thao tác, đối chiếu Microsoft Support Add and edit text và Change the font size (https://support.microsoft.com/en-us/office/fonts/change-the-font-size). Chưa chạy trên Word desktop.
- Trình sinh hỗ trợ `stepImages`: mảng theo thứ tự bước, mỗi phần tử có `step`, `src` (ảnh local dưới assets/steps/), `alt`, `caption`, `version`, `rights` (căn cứ nội bộ), `creditRequired` và `credit` nếu bắt buộc. Không render nếu không có ảnh; test fixture chỉ ở thư mục tạm. Nhãn đặt bên ngoài ảnh, không sửa ảnh nếu giấy phép không cho phép.
- Backlog ưu tiên: Word desktop Windows, cùng một phiên bản: 1) bôi đen đoạn chữ; 2) thẻ Home, nhóm Font, danh sách font; 3) ô Font Size cạnh tên font. Cần ảnh thật, không có dữ liệu cá nhân, căn cứ quyền sử dụng và đánh dấu vị trí nếu được phép. Microsoft https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions yêu cầu không chỉnh sửa ngoài đổi kích thước và không dùng phần cắt của screenshot theo điều kiện thông thường. Chưa xác nhận nguồn ảnh đáp ứng tất cả điều kiện; 0 ảnh công khai mới. Không dùng ảnh giả hoặc hotlink.

- 28/12: PR #12 CI search/acceptance và Pages đã đạt; chưa có ảnh đủ căn cứ quyền dùng, không coi tính năng ảnh là đã có ảnh thực tế. Cải thiện 1 bài Word: lưu ý nêu cách xử lý trực tiếp, thêm 2 liên kết Microsoft tiếng Việt đã tìm đúng hướng dẫn cài font, sửa header/footer và 1 liên kết nội bộ Style. Trình sinh `noteLinks` kiểm tra URL và đích nội bộ; không hiển thị nguồn tham khảo thông thường. Đã tìm ảnh Word, các bản PDF công khai không tự động có quyền sao chép ảnh; vẫn cần 3 ảnh hợp lệ. 

- 28/12 08:52: PR #7 đã merge; PR #13 search/acceptance/index và Pages success tại 987f6a9. Đối chiếu trực tiếp hai trang Microsoft về Replace và Show/Hide, sửa 2 bài Word tương ứng: bổ sung đường menu, điều kiện thay toàn bộ, Match case, xử lý dấu vẫn hiện trong Display. Chưa kiểm thử Word desktop. Web mở URL live bài font trả lỗi truy cập; chưa xác nhận smoke live. Ảnh Word vẫn thiếu nguồn đủ quyền; tiếp tục cụm độc lập. Không thay đổi custom.

## 28/12/2026 17:00 — Word: 9 bài biên tập thực tế

HEAD 2283868, PR #14 đã qua search/acceptance và deploy; không PR mở. Đọc 40 bản ghi Word, sửa 9 ID dưới đây; 782 bản ghi giữ nguyên. 9 bài đối chiếu Microsoft Support theo các URL bên dưới; chưa chạy Word thật. Bỏ ví dụ lặp, thêm đường sửa lỗi cụ thể và liên kết nội bộ cho 7 bài. Bảo toàn custom VLOOKUP/XLOOKUP và dữ liệu AI/Văn hóa. Không coi 40 bài đã nghiệm thu. Chưa có ảnh Word hợp lệ; HTTP công khai bị công cụ từ chối.

- word-gian-dong-va-khoang-cach-giua-cac-doan: https://support.microsoft.com/en-us/word/change-the-line-spacing-in-word
- word-thut-dau-dong-van-ban: https://support.microsoft.com/en-us/word/training/indent-the-first-line-of-a-paragraph
- word-can-deu-hai-le: https://support.microsoft.com/en-us/word/align-or-justify-text-in-word
- word-can-chu-sang-trai-giua-hoac-phai: https://support.microsoft.com/en-us/word/align-or-justify-text-in-word
- word-ap-dung-mot-kieu-tieu-de-heading: https://support.microsoft.com/en-gb/word/add-a-heading-in-a-word-document
- word-tao-muc-luc-tu-dong: https://support.microsoft.com/en-gb/word/training/insert-a-table-of-contents
- word-ngat-trang-moi: https://support.microsoft.com/en-us/word/insert-a-page-break-in-word
- word-dan-chu-khong-bi-mang-theo-dinh-dang-cu: https://support.microsoft.com/en-gb/word/control-the-formatting-when-you-paste-text
- word-dem-so-tu-va-so-ky-tu-trong-word: https://support.microsoft.com/en-us/word/training/show-word-count
