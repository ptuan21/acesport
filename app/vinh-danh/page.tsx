import type { Metadata } from "next";
import { Honors } from "@/components/Honors";

export const metadata: Metadata = {
  title: "Vinh danh · AceSport",
};

export default function VinhDanhPage() {
  return <Honors />;
}
