import type { Metadata } from "next";
import { Schedule } from "@/components/Schedule";

export const metadata: Metadata = {
  title: "Lịch & Giải đấu · AceSport",
};

export default function LichThiDauPage() {
  return <Schedule />;
}
