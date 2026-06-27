import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const conversions = [
  { src: "assets/T-SHIRT_213.jpeg",   dest: "public/uploads/tshirt-213.webp" },
  { src: "assets/T-SHIRT_213_2.jpeg", dest: "public/uploads/tshirt-213-2.webp" },
  { src: "assets/TAHYA.jpeg",         dest: "public/uploads/tahya-djazair.webp" },
];

for (const { src, dest } of conversions) {
  await sharp(path.join(root, src))
    .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
    .webp({ quality: 90 })
    .toFile(path.join(root, dest));
  console.log(`✓ ${dest}`);
}

console.log("Done.");
