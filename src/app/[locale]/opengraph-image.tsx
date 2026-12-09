import { createOpenGraphImage } from "@/lib/seo/open-graph-image";

export const runtime = "edge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return createOpenGraphImage(size);
}
