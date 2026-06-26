import type { Metadata } from "next";
import { News } from "@/components/News";

export const metadata: Metadata = {
  title: "Tin tức · AceSport",
};

export default function TinTucPage() {
  return <News />;
}
