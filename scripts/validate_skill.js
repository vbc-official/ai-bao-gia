#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-bao-gia",
  "title": "AI Báo Giá - Export branded PDF and HTML commercial quotations | Xuất báo giá PDF theo mẫu thương hiệu",
  "description": "Export branded PDF and HTML commercial quotations. Xuất báo giá PDF theo mẫu thương hiệu. Target: Sales Staff / Nhân viên kinh doanh.",
  "prompts": [
    "Khách hàng yêu cầu gửi báo giá chính thức (PDF/HTML) cho sản phẩm, dịch vụ, gói giải pháp hoặc dự án",
    "Cần chuyển đổi danh sách hạng mục thô (Excel, tin nhắn Zalo, email) thành bảng báo giá có mã số, ngày hiệu lực, chiết khấu và thuế VAT rõ ràng",
    "Cần tạo mẫu báo giá mang nhận diện thương hiệu riêng (logo, màu chủ đạo, chân trang pháp lý, thông tin tài khoản ngân hàng)"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
