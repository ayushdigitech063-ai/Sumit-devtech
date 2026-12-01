const MAX_BYTES_FOR_RAW_UPLOAD = 750 * 1024; // Keep well below Nginx's 1MB default limit

async function compressImageIfNeeded(file: File): Promise<File> {
  if (
    typeof window === "undefined" ||
    file.size <= MAX_BYTES_FOR_RAW_UPLOAD ||
    file.type === "image/svg+xml" ||
    file.type === "image/gif"
  ) {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = async () => {
      URL.revokeObjectURL(objectUrl);
      const maxDim = 1600;
      let { width, height } = img;

      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);

      const tryExport = (mime: string, quality: number) =>
        new Promise<Blob | null>((res) => canvas.toBlob(res, mime, quality));

      const mime = file.type === "image/png" ? "image/webp" : "image/jpeg";
      const qualities = [0.85, 0.72, 0.58];

      for (const q of qualities) {
        const blob = await tryExport(mime, q);
        if (blob && (blob.size <= 850 * 1024 || q === qualities[qualities.length - 1])) {
          const ext = mime === "image/webp" ? "webp" : "jpg";
          const baseName = file.name.replace(/\.[^.]+$/, "") || "image";
          resolve(new File([blob], `${baseName}.${ext}`, { type: mime }));
          return;
        }
      }
      resolve(file);
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export async function uploadImageFile(file: File): Promise<{ success: boolean; url: string }> {
  const preparedFile = await compressImageIfNeeded(file);

  const formData = new FormData();
  formData.append("image", preparedFile);

  const res = await fetch("/api/upload", {
    method: "POST",
    body: formData,
    credentials: "include",
  });

  if (res.status === 413) {
    throw new Error(
      "Image size is too large for the server (413). Please choose a smaller image (< 1MB) or increase Nginx client_max_body_size."
    );
  }

  const contentType = res.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    const text = await res.text();
    console.error("Non-JSON upload response:", text);
    throw new Error(
      res.status === 404
        ? "Upload endpoint not found. Please ensure backend server is running and rebuilt on production."
        : `Server returned HTML error (${res.status}). Backend might be restarting.`
    );
  }

  const data = await res.json();
  if (!res.ok || !data.success) {
    throw new Error(data.message || "Upload failed");
  }

  return data;
}
