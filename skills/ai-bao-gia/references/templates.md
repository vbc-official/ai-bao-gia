# Mẫu Tham Khảo & Ví Dụ Thực Tế — AI Báo Giá

## Mẫu 1: Khung HTML-to-PDF Print-Ready Chuẩn A4 (B2B/B2C)

```html
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <title>Bảng Báo Giá - [Số báo giá]</title>
  <style>
    @page { size: A4; margin: 14mm 16mm; }
    * { box-sizing: border-box; font-family: 'Inter', 'Roboto', Arial, sans-serif; }
    body { color: #1f2937; font-size: 13px; line-height: 1.5; margin: 0; }
    .header { display: flex; justify-content: space-between; border-bottom: 2px solid #0F4C81; padding-bottom: 12px; }
    .title { font-size: 22px; font-weight: 700; color: #0F4C81; text-align: right; }
    table { width: 100%; border-collapse: collapse; margin-top: 16px; }
    th { background: #0F4C81; color: #fff; padding: 8px; text-align: left; font-size: 12px; }
    td { border-bottom: 1px solid #e5e7eb; padding: 8px; vertical-align: top; }
    tr, .summary-box, .signatures { break-inside: avoid; }
    .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
    .total-row { font-weight: 700; color: #0F4C81; font-size: 14px; background: #f3f6fa; }
  </style>
</head>
<body>
  <div class="header">
    <div><strong>[TÊN CÔNG TY BÊN BÁN]</strong><br>MST: [031xxxxxxx]<br>Đ/c: [Địa chỉ]<br>Hotline: [SĐT]</div>
    <div class="title">BẢNG BÁO GIÁ<br><span style="font-size:12px;color:#4b5563;">Số: [BG-2026-001] | Ngày: [DD/MM/YYYY]</span></div>
  </div>
  <p><strong>Kính gửi:</strong> [Tên Công ty / Ông/Bà Khách hàng] — MST: [MST nếu B2B] — Đ/c: [Địa chỉ]</p>
  <table>
    <thead><tr><th>STT</th><th>Hạng mục & Quy cách</th><th>ĐVT</th><th class="num">SL</th><th class="num">Đơn giá</th><th class="num">CK</th><th class="num">Thành tiền</th></tr></thead>
    <tbody><tr><td>1</td><td>[Tên sản phẩm/dịch vụ]</td><td>[Gói]</td><td class="num">1</td><td class="num">10.000.000</td><td class="num">0%</td><td class="num">10.000.000</td></tr></tbody>
  </table>
  <div class="summary-box" style="margin-top:12px; text-align:right;">
    <div>Cộng tiền hàng: <strong>[10.000.000 VNĐ]</strong></div>
    <div>Thuế GTGT (8%): <strong>[800.000 VNĐ]</strong></div>
    <div class="total-row" style="padding:6px 10px; display:inline-block; margin-top:4px;">Tổng thanh toán: [10.800.000 VNĐ]</div>
    <div><em>Bằng chữ: [Mười triệu tám trăm nghìn đồng chẵn].</em></div>
  </div>
  <div class="signatures" style="display:flex; justify-content:space-between; margin-top:24px;">
    <div><strong>ĐẠI DIỆN BÊN MUA</strong><br><em>(Ký, ghi rõ họ tên)</em></div>
    <div style="text-align:center;"><strong>ĐẠI DIỆN BÊN BÁN</strong><br><em>(Ký, đóng dấu)</em></div>
  </div>
</body>
</html>
```

## Mẫu 2: Tin Nhắn Zalo / Email Gửi Kèm Báo Giá

```text
Kính gửi Anh/Chị [Tên khách hàng] - [Tên công ty],

Cảm ơn Anh/Chị đã quan tâm đến giải pháp/sản phẩm của [Tên công ty]. Em xin phép gửi đính kèm Bảng báo giá số [Mã báo giá] chi tiết cho các hạng mục mình đã trao đổi.

Tóm tắt thông tin chính:
- Tổng giá trị (đã gồm VAT [8%/10%]): [Số tiền] VNĐ
- Thời gian triển khai/giao hàng: [Số ngày] ngày làm việc
- Hiệu lực báo giá: Đến hết ngày [DD/MM/YYYY]

Nếu Anh/Chị cần điều chỉnh số lượng hoặc làm rõ thêm về thông số kỹ thuật/chính sách chiết khấu, vui lòng phản hồi để em hỗ trợ ngay ạ.

Trân trọng,
[Họ tên] - [Chức vụ] | [SĐT/Zalo]
```

## Ví Dụ Hoàn Chỉnh (Worked Example — B2B SaaS & Triển Khai)

**BẢNG BÁO GIÁ SỐ: `BG-2026-0418`** | Ngày phát hành: `17/04/2026` | Hiệu lực đến: `02/05/2026`

- **Bên bán:** Công ty TNHH Giải Pháp Số Minh Khôi | MST: `0316889900` | Đ/c: 120 Nguyễn Đình Chiểu, Q.3, TP.HCM
- **Bên mua:** Công ty CP Thương Mại An Phát | MST: `0109223344` | Người nhận: Chị Nguyễn Thu Hà (Trưởng phòng Hành chính)

| STT | Tên hàng hóa / Dịch vụ & Quy cách | ĐVT | SL | Đơn giá (VNĐ) | Chiết khấu | Thành tiền (VNĐ) |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| 1 | Gói phần mềm Quản lý Kho Pro (12 tháng, tối đa 20 tài khoản) | Gói | 1 | 24.000.000 | 10% | 21.600.000 |
| 2 | Dịch vụ cài đặt, nhập dữ liệu ban đầu & đào tạo 2 buổi online | Gói | 1 | 5.000.000 | 0% | 5.000.000 |
| 3 | Máy quét mã vạch không dây 2D Honeywell (Bảo hành 12 tháng) | Cái | 3 | 2.800.000 | 0% | 8.400.000 |

- **Cộng tiền hàng trước thuế:** `35.000.000 VNĐ`
- **Thuế GTGT (VAT 8%):** `2.800.000 VNĐ` *(Áp dụng theo quy định giảm thuế GTGT hiện hành)*
- **Tổng cộng thanh toán:** **`37.800.000 VNĐ`**
- **Bằng chữ:** *Ba mươi bảy triệu tám trăm nghìn đồng chẵn.*
- **Thanh toán:** Tạm ứng 50% (`18.900.000 VNĐ`) khi xác nhận đơn hàng; 50% còn lại trong vòng 05 ngày sau khi nghiệm thu và xuất hóa đơn GTGT. STK: `1903688899901` — Techcombank CN TP.HCM — Chủ TK: Công ty TNHH Giải Pháp Số Minh Khôi.
