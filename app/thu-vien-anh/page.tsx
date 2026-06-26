import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Thư viện ảnh · AceSport",
};

export default function ThuVienAnhPage() {
  return <Gallery />;
}
