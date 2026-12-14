import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
import { localePath,languages } from "@/lib/locale";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://commerce.extracompass.com");
  const paths = ["/", "/shop", "/how-to-order", "/contact", ...getProducts().map(product => `/products/${product.slug}`)];
  return paths.flatMap(path => languages.map(({code:locale}) => ({
    url: new URL(localePath(path, locale), base).href,
    alternates: { languages: Object.fromEntries(languages.map(({code})=>[code,new URL(localePath(path,code),base).href])) },
  })));
}
