/**
 * Auto-resizes and compresses an uploaded school logo image via <canvas>
 * to max 300px width before encoding to Base64 so localStorage never overflows.
 */
export async function compressLogoImage(file: File, maxWidth = 300): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File harus berupa gambar (PNG, JPG, WebP, atau SVG).');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak dapat dimuat.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser tidak mendukung canvas untuk kompresi gambar.'));
          return;
        }

        ctx.clearRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        // Prefer PNG to preserve transparent school logos while staying lightweight at <= 300px
        const pngData = canvas.toDataURL('image/png');
        if (pngData.length <= 180_000) {
          resolve(pngData);
          return;
        }

        // Fallback to WebP / JPEG if PNG is unexpectedly heavy
        const webpData = canvas.toDataURL('image/webp', 0.85);
        resolve(webpData.length < pngData.length ? webpData : canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Auto-resizes and compresses a custom cover illustration image via <canvas>
 * to max 720px width/height so it prints crisply on A5/A4 while staying light in localStorage.
 */
export async function compressCoverImage(file: File, maxDimension = 720): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('File harus berupa gambar (PNG, JPG, WebP, atau SVG).');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar sampul.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar sampul tidak dapat dimuat.'));
      img.onload = () => {
        const largest = Math.max(img.width, img.height);
        const scale = largest > maxDimension ? maxDimension / largest : 1;
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Browser tidak mendukung canvas untuk kompresi gambar.'));
          return;
        }

        ctx.clearRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        if (file.type === 'image/png' || file.type === 'image/svg+xml') {
          const pngData = canvas.toDataURL('image/png');
          if (pngData.length <= 260_000) {
            resolve(pngData);
            return;
          }
        }

        const webpData = canvas.toDataURL('image/webp', 0.86);
        if (webpData.startsWith('data:image/webp') && webpData.length <= 320_000) {
          resolve(webpData);
          return;
        }
        resolve(canvas.toDataURL('image/jpeg', 0.84));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
