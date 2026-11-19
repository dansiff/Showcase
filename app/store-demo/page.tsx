import type { Metadata } from "next";
import StoreDemo from "./store-demo";

export const metadata: Metadata = {
  title: "Fieldnote Supply | E-Commerce Demo",
  description: "An illustrative storefront with product media, guest checkout, payment-method previews, and sample reviews.",
};

export default function StoreDemoPage() {
  return <StoreDemo />;
}
