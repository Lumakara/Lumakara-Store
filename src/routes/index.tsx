import { createFileRoute } from "@tanstack/react-router";

import { AppHeader } from "@/components/app-header";
import { BottomNav } from "@/components/bottom-nav";
import { HeroCarousel } from "@/components/sections/hero-carousel";
import { FlashSaleSection } from "@/components/sections/flash-sale";
import { CategoriesSection } from "@/components/sections/categories";
import { ProductGridSection } from "@/components/sections/product-grid-section";
import { PopularServices } from "@/components/sections/popular-services";
import { VouchersSection } from "@/components/sections/vouchers";
import { WhyChoose } from "@/components/sections/why-choose";
import { ReviewsSection } from "@/components/sections/reviews";
import { PartnersSection } from "@/components/sections/partners";
import { BlogSection } from "@/components/sections/blog";
import { NewsletterSection } from "@/components/sections/newsletter";
import { AppFooter } from "@/components/sections/footer";

import { featuredProducts, bestSellers, newArrivals } from "@/lib/home-data";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "Lumakara Store — Premium Digital Products & Services" },
      {
        name: "description",
        content:
          "Discover premium digital products, templates, AI tools, UI kits, and professional services. Instant delivery, verified sellers, and Apple-smooth experience.",
      },
      { property: "og:title", content: "Lumakara Store — Premium Digital Products & Services" },
      {
        property: "og:description",
        content:
          "Curated digital marketplace with premium templates, AI tools, and professional services.",
      },
    ],
  }),
});

function Home() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <AppHeader />

      <main className="animate-[fade-in_0.5s_var(--ease-apple)]">
        <HeroCarousel />
        <FlashSaleSection />
        <CategoriesSection />
        <ProductGridSection
          eyebrow="Featured"
          title="Featured products"
          subtitle="Handpicked premium picks from the Lumakara team."
          products={featuredProducts}
        />
        <ProductGridSection
          eyebrow="Top rated"
          title="Best sellers"
          subtitle="The products makers keep coming back to."
          products={bestSellers}
          withRank
        />
        <ProductGridSection
          eyebrow="Fresh"
          title="New arrivals"
          subtitle="Just landed — be first to grab them."
          products={newArrivals}
        />
        <PopularServices />
        <VouchersSection />
        <WhyChoose />
        <ReviewsSection />
        <PartnersSection />
        <BlogSection />
        <NewsletterSection />
      </main>

      <AppFooter />

      {/* Mobile bottom nav spacer */}
      <div className="h-20 md:hidden" aria-hidden />
      <BottomNav />
    </div>
  );
}
