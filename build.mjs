// Chạy: node tools/build.mjs
// Chỉ cần chạy lại khi bạn sửa src/card.html.
// Tạo ra:
//   card-template.js  – mẫu thiệp để trang tạo thiệp (index.html) dùng
//   mau-thiep.html    – thiệp mẫu để xem thử / giới thiệu cho khách
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tpl = readFileSync(join(root, "src/card.html"), "utf8");

for (const mark of ["/*__CARD_DATA__*/", "__CARD_TITLE__", "__CARD_DESC__"]) {
  if (!tpl.includes(mark)) throw new Error(`src/card.html thiếu ${mark}`);
}

writeFileSync(
  join(root, "card-template.js"),
  "// Tự sinh từ src/card.html bằng tools/build.mjs. Đừng sửa tay.\n" +
    "window.CARD_TEMPLATE = " + JSON.stringify(tpl) + ";\n"
);

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const demo = {
  title: "Merry Christmas",
  to: "bạn",
  wish: "Chúc bạn một mùa Giáng sinh thật ấm áp, bình yên và ngập tràn yêu thương!",
  sign: "Thiệp mẫu",
  theme: "classic",
  photos: [],
  music: null,
  demo: true,
};
const html = tpl
  .replace("/*__CARD_DATA__*/", () => JSON.stringify(demo).replace(/</g, "\\u003c"))
  .replaceAll("__CARD_TITLE__", () => esc("🎄 Thiệp Giáng sinh 3D – mẫu"))
  .replaceAll("__CARD_DESC__", () => esc("Chạm để mở quà"));
writeFileSync(join(root, "mau-thiep.html"), html);
console.log("Đã tạo card-template.js và mau-thiep.html");
