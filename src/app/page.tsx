import { db } from "@/lib/db";
import { products, productSizes, offers, feedbacks } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import OffersSection from "@/components/home/OffersSection";
import BrandStory from "@/components/home/BrandStory";
import FeedbackSection from "@/components/home/FeedbackSection";
import { ToastProvider } from "@/components/ui/Toast";

export const revalidate = 60;

export default async function HomePage() {
  const rawProducts = await db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(desc(products.createdAt))
    .limit(6);

  const featuredProducts = await Promise.all(
    rawProducts.map(async (p) => {
      const sizes = await db.select().from(productSizes).where(eq(productSizes.productId, p.id));
      return { ...p, images: JSON.parse(p.images) as string[], sizes };
    })
  );

  const activeOffers = await db.select().from(offers).where(eq(offers.isActive, true));
  const visibleFeedbacks = await db
    .select()
    .from(feedbacks)
    .where(eq(feedbacks.isVisible, true))
    .orderBy(desc(feedbacks.createdAt))
    .limit(6);

  return (
    <ToastProvider>
      <Navbar />
      <main>
        <HeroSection />
        <FeaturedProducts products={featuredProducts} />
        <OffersSection offers={activeOffers} />
        <BrandStory />
        <FeedbackSection feedbacks={visibleFeedbacks} />
      </main>
      <Footer />
    </ToastProvider>
  );
}
