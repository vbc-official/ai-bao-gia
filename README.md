# AI Báo Giá

> **EN:** Export branded PDF and HTML commercial quotations | **VI:** Xuất báo giá PDF theo mẫu thương hiệu
> **Target Users / Đối tượng:** Sales Staff / Nhân viên kinh doanh | **Group:** Việt Nam | **Categories:** `Business, Documents, Made for Vietnam`

Export branded PDF and HTML commercial quotations. Xuất báo giá PDF theo mẫu thương hiệu.

---

## When to Use / Khi nào sử dụng

- Khách hàng yêu cầu gửi báo giá chính thức (PDF/HTML) cho sản phẩm, dịch vụ, gói giải pháp hoặc dự án.
- Cần chuyển đổi danh sách hạng mục thô (Excel, tin nhắn Zalo, email) thành bảng báo giá có mã số, ngày hiệu lực, chiết khấu và thuế VAT rõ ràng.
- Cần tạo mẫu báo giá mang nhận diện thương hiệu riêng (logo, màu chủ đạo, chân trang pháp lý, thông tin tài khoản ngân hàng).
- Cần tùy biến linh hoạt giữa báo giá B2B (đầy đủ Mã số thuế, người đại diện, điều khoản tạm ứng/nghiệm thu) và B2C (gọn nhẹ, nhấn mạnh ưu đãi, tổng tiền cuối cùng).

## Workflow / Quy trình thực hiện

1. **Phân loại đối tượng & Ngữ cảnh:**
2. **Chuẩn hóa dữ liệu bảng tính & Công thức:**
3. **Soạn thảo điều khoản thương mại & Pháp lý:**
4. **Thiết kế bố cục HTML-to-PDF Print-Ready:**
5. **Kiểm tra chéo & Xuất bàn giao:**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-bao-gia/SKILL.md](./skills/ai-bao-gia/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-bao-gia/references/templates.md](./skills/ai-bao-gia/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-bao-gia.git
```

### Antigravity (Plugin)
Copy `ai-bao-gia/` into your plugins directory / Chép thư mục `ai-bao-gia/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-bao-gia\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-bao-gia/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-bao-gia/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-bao-gia/SKILL.md` and bilingual templates in `skills/ai-bao-gia/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Khách hàng yêu cầu gửi báo giá chính thức (PDF/HTML) cho sản phẩm, dịch vụ, gói giải pháp hoặc dự án"*
- *"Cần chuyển đổi danh sách hạng mục thô (Excel, tin nhắn Zalo, email) thành bảng báo giá có mã số, ngày hiệu lực, chiết khấu và thuế VAT rõ ràng"*
- *"Cần tạo mẫu báo giá mang nhận diện thương hiệu riêng (logo, màu chủ đạo, chân trang pháp lý, thông tin tài khoản ngân hàng)"*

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

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
