import type { Metadata } from "next";
import { About } from "@/components/About";

export const metadata: Metadata = {
  title: "Giới thiệu · AceSport",
};

export default function GioiThieuPage() {
  return <About />;
}
