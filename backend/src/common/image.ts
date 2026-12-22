import { unlink } from 'fs/promises';
import { basename, dirname, extname, join } from 'path';
import sharp from 'sharp';
import { badRequest } from './app.exception';

export const AVATAR_SIZE = 320;

// Cắt vuông, thu nhỏ, đổi sang WebP rồi xóa ảnh gốc. Trả về tên file mới.
export async function optimizeAvatar(filePath: string): Promise<string> {
  const outName = `${basename(filePath, extname(filePath))}.webp`;
  const outPath = join(dirname(filePath), outName);
  try {
    await sharp(filePath, { animated: false })
      .rotate()
      .resize(AVATAR_SIZE, AVATAR_SIZE, { fit: 'cover', position: 'attention', withoutEnlargement: false })
      .webp({ quality: 82, effort: 4 })
      .toFile(outPath);
  } catch {
    await unlink(filePath).catch(() => undefined);
    throw badRequest('INVALID_FILE', 'Không đọc được file ảnh, hãy thử ảnh khác');
  }
  if (outPath !== filePath) await unlink(filePath).catch(() => undefined);
  return outName;
}
