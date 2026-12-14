import ShopPage, { generateMetadata as shopMetadata } from "../../[locale]/shop/page";

const params = Promise.resolve({ locale: "en" });

export function generateMetadata() {
  return shopMetadata({ params });
}

export default function EnglishShopPage() {
  return ShopPage({ params });
}
