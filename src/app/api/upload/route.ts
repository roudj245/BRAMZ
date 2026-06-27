import sharp from "sharp";
import { cloudinary } from "@/lib/cloudinary";

export async function POST(req: Request) {
  const formData = await req.formData();
  const files = formData.getAll("images") as File[];

  if (!files.length) {
    return Response.json({ error: "No files" }, { status: 400 });
  }

  const allowed = ["image/png", "image/jpeg", "image/jpg", "image/webp"];
  const urls: string[] = [];

  for (const file of files.slice(0, 5)) {
    if (!allowed.includes(file.type)) continue;
    if (file.size > 10 * 1024 * 1024) continue;

    const buffer = Buffer.from(await file.arrayBuffer());

    // Convert to WebP with sharp, then upload buffer to Cloudinary
    const webpBuffer = await sharp(buffer)
      .resize(1200, 1200, { fit: "inside", withoutEnlargement: true })
      .webp({ quality: 88 })
      .toBuffer();

    const url = await new Promise<string>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { folder: "bramz/products", format: "webp", resource_type: "image" },
        (error, result) => {
          if (error || !result) return reject(error);
          resolve(result.secure_url);
        }
      ).end(webpBuffer);
    });

    urls.push(url);
  }

  return Response.json({ paths: urls });
}
