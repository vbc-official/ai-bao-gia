---
name: ai-bao-gia
description: "Xuất báo giá PDF theo mẫu thương hiệu cho doanh nghiệp B2B và khách hàng B2C tại Việt Nam, chuẩn hóa thông tin pháp lý, bảng hạng mục chiết khấu, thuế VAT 8%-10%, số tiền bằng chữ tiếng Việt và bố cục in ấn HTML-to-PDF."
metadata:
  code: "AI-27"
  title: "AI Báo Giá"
  group: "Việt Nam"
  priority: null
  target_users: "Nhân viên kinh doanh"
  menu_categories:
    - "Business"
    - "Documents"
    - "Made for Vietnam"
  version: "1.0.0"
---

# AI Báo Giá - Xuất Báo Giá Chuyên Nghiệp Chuẩn Thương Hiệu

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Kỹ năng này giúp nhân viên kinh doanh tại Việt Nam lập nhanh bảng báo giá (Quotation / Price Quote) chuẩn chỉnh về mặt thương mại, kế toán - thuế và thẩm mỹ thương hiệu, sẵn sàng xuất ra file PDF để gửi khách hàng B2B hoặc B2C.

## Khi nào kích hoạt (When to Use)

- Khách hàng yêu cầu gửi báo giá chính thức (PDF/HTML) cho sản phẩm, dịch vụ, gói giải pháp hoặc dự án.
- Cần chuyển đổi danh sách hạng mục thô (Excel, tin nhắn Zalo, email) thành bảng báo giá có mã số, ngày hiệu lực, chiết khấu và thuế VAT rõ ràng.
- Cần tạo mẫu báo giá mang nhận diện thương hiệu riêng (logo, màu chủ đạo, chân trang pháp lý, thông tin tài khoản ngân hàng).
- Cần tùy biến linh hoạt giữa báo giá B2B (đầy đủ Mã số thuế, người đại diện, điều khoản tạm ứng/nghiệm thu) và B2C (gọn nhẹ, nhấn mạnh ưu đãi, tổng tiền cuối cùng).

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Khi người dùng chưa cung cấp đủ dữ liệu, hãy chủ động hỏi tối đa 3-5 ý trọng tâm hoặc áp dụng giá trị mặc định thông minh (Smart Defaults) và đánh dấu `[Cần xác nhận]`:

1. **Thông tin Bên bán (Đơn vị báo giá):**
   - Tên công ty/hộ kinh doanh, Mã số thuế (MST), địa chỉ, hotline, email, người lập báo giá.
   - Bộ nhận diện: Màu thương hiệu (mặc định: `#0F4C81` xanh navy), vị trí logo (placeholder nếu chưa có).
2. **Thông tin Bên mua (Khách hàng):**
   - B2B: Tên doanh nghiệp, MST, địa chỉ xuất hóa đơn, người liên hệ (Anh/Chị + chức vụ).
   - B2C: Họ tên khách hàng, số điện thoại/email, địa chỉ giao hàng/lắp đặt.
3. **Danh mục hàng hóa / dịch vụ:**
   - Tên hạng mục, mô tả ngắn/quy cách kỹ thuật, Đơn vị tính (ĐVT), Số lượng (SL), Đơn giá (VNĐ), Chiết khấu (% hoặc số tiền).
4. **Chính sách thuế & thanh toán (Smart Defaults):**
   - Thuế GTGT (VAT): Mặc định `8%` hoặc `10%` tùy nhóm ngành theo quy định hiện hành (hoặc ghi rõ "Chưa bao gồm VAT" / "Đã bao gồm VAT"). Lưu ý tách riêng nếu đơn hàng có cả hạng mục chịu thuế 8% và 10%.
   - Hiệu lực báo giá: Mặc định `15 ngày` kể từ ngày phát hành (có thể rút ngắn xuống `07 ngày` với hàng biến động giá theo tỷ giá/nguyên vật liệu).
   - Điều khoản thanh toán: Mặc định `50%` tạm ứng khi xác nhận đơn hàng, `50%` sau khi bàn giao/nghiệm thu và xuất hóa đơn GTGT.
   - Chiết khấu thương mại: Ghi rõ chiết khấu theo từng dòng sản phẩm hoặc chiết khấu tổng đơn hàng trước thuế để kế toán dễ hạch toán.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Phân loại đối tượng & Ngữ cảnh:**
   - Xác định báo giá thuộc loại **B2B** (cần trang trọng, đầy đủ MST, điều khoản hợp đồng/hóa đơn đỏ) hay **B2C** (trực quan, nhấn mạnh giá trị nhận được và ưu đãi).
2. **Chuẩn hóa dữ liệu bảng tính & Công thức:**
   - Kiểm tra nhất quán ĐVT (Cái, Bộ, Gói, Tháng, m2...).
   - Tính toán chính xác từng dòng: `Thành tiền dòng = SL × Đơn giá × (1 - % Chiết khấu)`.
   - Tổng hợp: `Tổng cộng trước thuế (Subtotal)` → `Chiết khấu đơn hàng (nếu có)` → `Thuế GTGT (8% hoặc 10%)` → `Tổng thanh toán (Grand Total)`.
   - Quy đổi **Tổng thanh toán bằng chữ tiếng Việt** chuẩn ngữ pháp kế toán (ví dụ: *Bốn mươi lăm triệu ba trăm sáu mươi nghìn đồng chẵn*).
3. **Soạn thảo điều khoản thương mại & Pháp lý:**
   - Thời gian giao hàng/triển khai, điều kiện bảo hành, hình thức thanh toán (Số tài khoản, Tên chủ tài khoản, Ngân hàng - Chi nhánh), hiệu lực báo giá.
4. **Thiết kế bố cục HTML-to-PDF Print-Ready:**
   - Thiết lập khổ giấy chuẩn `A4` (`@page { size: A4; margin: 14mm 16mm; }`), font chữ hỗ trợ tiếng Việt đầy đủ dấu (`Inter`, `Roboto` hoặc `Noto Sans`).
   - Cố định bảng không bị gãy dòng vô lý (`break-inside: avoid` cho từng `tr` và khối tổng kết/chữ ký).
   - Dùng `tabular-nums` để căn thẳng hàng cột số tiền theo dấu phân cách hàng nghìn (`.`) của Việt Nam.
5. **Kiểm tra chéo & Xuất bàn giao:**
   - Kiểm tra lại phép tính, MST, ngày tháng và cung cấp mã HTML hoàn chỉnh (hoặc file `.html` sẵn sàng `Ctrl+P` → Save as PDF) kèm bản tóm tắt nội dung email/Zalo gửi kèm báo giá.
   - Khi xuất PDF qua trình duyệt (Chrome/Edge), nhắc người dùng tắt tùy chọn **Headers and footers** và bật **Background graphics** để giữ nguyên màu thương hiệu của bảng biểu.

## Xử lý tình huống đặc thù (Edge Cases)

- **Báo giá nhiều phương án (Good / Better / Best):** Trình bày thành 2-3 bảng tách biệt hoặc bảng so sánh gói (Cơ bản - Tiêu chuẩn - Cao cấp) kèm ghi chú chỉ chọn 1 phương án khi ký xác nhận.
- **Đơn hàng có chi phí phát sinh tùy chọn (Optional Add-ons):** Tách thành mục *Hạng mục tùy chọn (không cộng vào tổng thanh toán chính)* để khách hàng không bị choáng bởi tổng giá trị ban đầu.
- **Khách hàng yêu cầu báo giá bằng ngoại tệ (USD):** Hiển thị song song đơn giá USD và quy đổi tạm tính sang VNĐ theo tỷ giá bán ra của ngân hàng (Vietcombank) tại ngày lập báo giá.
- **Quy tắc đọc số tiền bằng chữ tiếng Việt:**
  - Viết hoa chữ cái đầu câu, kết thúc bằng dấu chấm; thêm *"chẵn"* nếu không có phần lẻ (hoặc đọc chính xác đến hàng đồng).
  - Dùng đúng *"nghìn"* (hoặc *"ngàn"* nhất quán), *"linh"* / *"lẻ"* cho hàng chục bằng 0, *"lăm"* cho số 5 đứng sau hàng chục ≥ 1 (ví dụ: *mười lăm triệu*, *hai mươi lăm nghìn*).
  - Đối với số tiền lớn (hàng tỷ), tách nhóm 3 chữ số rõ ràng để tránh nhầm lẫn khi kế toán kiểm tra.
- **Phân biệt báo giá B2B và B2C:**
  - **B2B:** Ưu tiên tính trang trọng, đầy đủ MST hai bên, điều khoản xuất hóa đơn GTGT điện tử, tiến độ thanh toán theo đợt (tạm ứng - giao hàng - nghiệm thu - bảo hành) và người ký có thẩm quyền.
  - **B2C:** Ưu tiên sự trực quan, nêu rõ giá niêm yết vs giá ưu đãi, tổng tiền cuối cùng đã bao gồm VAT và phí lắp đặt/vận chuyển để khách hàng ra quyết định nhanh.
- **Đóng gói file bàn giao:**
  - Luôn xuất kèm tên file gợi ý chuẩn hóa: `BaoGia_[TenKhachHang]_[MaBaoGia]_[YYYYMMDD].pdf`.
  - Khi xuất từ HTML sang PDF, đặt `margin` tối thiểu `12mm` để tránh máy in văn phòng cắt mất viền bảng hoặc chân trang.
  - Nếu bảng dài hơn 1 trang A4, dùng `thead { display: table-header-group; }` để tự động lặp lại tiêu đề cột ở trang tiếp theo.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Một bộ sản phẩm đầu ra chuẩn của **AI Báo Giá** gồm:

1. **Phần đầu trang (Header):** Logo + Tên Bên bán, MST, Địa chỉ, Hotline | Tiêu đề lớn `BẢNG BÁO GIÁ` (`QUOTATION`), Số báo giá (ví dụ: `BG-2026-0412`), Ngày phát hành, Ngày hết hạn.
2. **Khối thông tin Khách hàng (Bill To):** Tên đơn vị/khách hàng, MST (nếu B2B), Người nhận, SĐT/Email, Địa chỉ giao hàng/lắp đặt.
3. **Bảng chi tiết hạng mục:** Cột chuẩn `STT | Tên hàng hóa / Dịch vụ & Quy cách | ĐVT | SL | Đơn giá (VNĐ) | Chiết khấu | Thành tiền (VNĐ)`. Có thể thêm cột `Thuế suất` nếu đơn hàng trộn nhiều mức VAT.
4. **Khối tổng kết tài chính:** Cộng tiền hàng, Chiết khấu thêm (nếu có), Thuế GTGT (8%/10%), **Tổng cộng thanh toán** (in đậm, nổi bật màu thương hiệu), và dòng **Bằng chữ: ...** in nghiêng.
5. **Điều khoản & Thông tin chuyển khoản:** Chia 2 cột gọn gàng - Bên trái là Điều khoản thanh toán, thời gian giao hàng, bảo hành, điều kiện phát sinh; Bên phải là Thông tin tài khoản ngân hàng nhận tiền (kèm ghi chú nội dung chuyển khoản theo Mã báo giá).
6. **Chân trang & Xác nhận (Signatures):** Đại diện Bên bán (Ký, ghi rõ họ tên/đóng dấu) và Xác nhận của Bên mua (nếu dùng làm đơn đặt hàng kiêm báo giá).
7. **Tin nhắn gửi kèm (Bonus):** 1 mẫu email/tin nhắn Zalo ngắn gọn, lịch sự để nhân viên kinh doanh gửi file PDF cho khách.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao báo giá cho người dùng, đối chiếu đủ các tiêu chí sau và tham khảo mẫu tại [references/templates.md](./references/templates.md):

- [ ] **Chính xác số học:** Tổng từng dòng, tổng trước thuế, tiền thuế VAT (8% hoặc 10%) và tổng thanh toán khớp 100%; số tiền bằng chữ khớp với con số cuối cùng.
- [ ] **Chuẩn định dạng Việt Nam:** Dùng dấu chấm (`.`) phân cách hàng nghìn hoặc nhất quán toàn bảng, đơn vị `VNĐ`, ngày tháng `DD/MM/YYYY`.
- [ ] **Đầy đủ pháp lý tối thiểu:** Có Số báo giá, Ngày hiệu lực, MST bên bán, Thông tin chuyển khoản chính xác.
- [ ] **Thẩm mỹ in ấn PDF:** Không tràn lề ngang A4, bảng biểu rõ nét khi in đen trắng lẫn màu, khối chữ ký không bị đẩy lẻ sang trang mới.
- [ ] **Không bịa đặt dữ liệu:** Mọi thông số chưa được cung cấp (MST, số tài khoản, đơn giá) đều được đặt placeholder `[Điền ...]` rõ ràng để người dùng kiểm tra trước khi gửi.
- [ ] **Sẵn sàng gửi khách:** Kèm lời nhắn Zalo/Email chuyên nghiệp giúp nhân viên kinh doanh gửi đi ngay mà không cần soạn lại.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng). |

Mẫu HTML/CSS in A4 chuẩn được đính kèm tại `templates/mau-van-ban-a4-nd30.html`.
