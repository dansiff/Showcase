import type { Metadata } from "next";
import RestaurantOrderingDemo from "@/components/RestaurantOrderingDemo";

export const metadata: Metadata = {
  title: "Restaurant Ordering Demo | Showcase",
  description: "Explore a mobile-first restaurant ordering experience, kitchen order tracking, and owner dashboard.",
};

export default function RestaurantDemoPage() {
  return <RestaurantOrderingDemo />;
}
