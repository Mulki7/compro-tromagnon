import { AxiosRequestConfig } from "axios";
import { apiClient } from "../client";
import { ApiResponse } from "@/types/models";

/** Send multipart FormData without forcing Content-Type (browser sets boundary). */
export async function postFormData<T>(
  url: string,
  formData: FormData
): Promise<ApiResponse<T>> {
  const config: AxiosRequestConfig = {
    headers: { "Content-Type": undefined },
  };
  // Ensure axios does not keep the default application/json Content-Type
  const res = await apiClient.post<ApiResponse<T>>(url, formData, {
    ...config,
    transformRequest: [
      (data, headers) => {
        if (headers && typeof headers === "object") {
          delete (headers as Record<string, unknown>)["Content-Type"];
        }
        return data;
      },
    ],
  });
  return res.data;
}

export async function putFormData<T>(
  url: string,
  formData: FormData
): Promise<ApiResponse<T>> {
  const res = await apiClient.put<ApiResponse<T>>(url, formData, {
    transformRequest: [
      (data, headers) => {
        if (headers && typeof headers === "object") {
          delete (headers as Record<string, unknown>)["Content-Type"];
        }
        return data;
      },
    ],
  });
  return res.data;
}

export async function uploadFile(file: File): Promise<string> {
  const formData = new FormData();
  formData.append("file", file);
  const res = await postFormData<{ url: string }>("/admin/upload", formData);
  if (!res.success || !res.data?.url) {
    throw new Error(res.message || "Upload failed");
  }
  return res.data.url;
}

export function appendIfPresent(
  formData: FormData,
  key: string,
  value: string | number | boolean | null | undefined
) {
  if (value === undefined || value === null || value === "") return;
  formData.append(key, String(value));
}

const MAX_SAFE_BYTES = 3.2 * 1024 * 1024; // Stay safely under Go Fiber's default 4 MB BodyLimit

/**
 * Automatically downscales/compresses oversized raster images (> 3.2 MB)
 * client-side before upload so high-res press photos never trigger Fiber's 4 MB Network Error.
 */
export async function compressImageIfNeeded(file: File): Promise<File> {
  if (typeof window === "undefined") return file;
  if (file.size <= MAX_SAFE_BYTES) return file;
  if (!/^image\/(jpeg|jpg|png|webp)$/i.test(file.type)) return file;

  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      const maxDim = 2200;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const scale = maxDim / Math.max(width, height);
        width = Math.round(width * scale);
        height = Math.round(height * scale);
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
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const safeName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
          resolve(new File([blob], safeName, { type: "image/jpeg" }));
        },
        "image/jpeg",
        0.86
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(file);
    };
    img.src = url;
  });
}
