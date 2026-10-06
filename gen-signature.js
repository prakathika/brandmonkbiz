const opentype = require("opentype.js");
const fs = require("fs");
const font = opentype.parse(fs.readFileSync("public/BrittanySignature.ttf"));
const text = process.argv[2] || "Arun Brandmonk";
const size = font.unitsPerEm;
const path = font.getPath(text, 0, 0, size);
const bb = path.getBoundingBox();
const pad = 40;
const viewBox = `${Math.floor(bb.x1 - pad)} ${Math.floor(bb.y1 - pad)} ${Math.ceil(bb.x2 - bb.x1 + 2 * pad)} ${Math.ceil(bb.y2 - bb.y1 + 2 * pad)}`;

const file = "data/signaturePath.ts";
const d = path.toPathData(2).replace(/"/g, '\\"');
fs.appendFileSync(file, `\nexport const arunSignaturePath = "${d}";\n\nexport const arunSignatureViewBox = "${viewBox}";\n`);
console.log("appended", viewBox);
