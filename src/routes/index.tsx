import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { NewArrivals } from "@/components/home/NewArrivals";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TrendingCollection } from "@/components/home/TrendingCollection";
import { FlashSale } from "@/components/home/FlashSale";
import { BrandStory } from "@/components/home/BrandStory";
import { Gallery } from "@/components/home/Gallery";
import { Testimonials } from "@/components/home/Testimonials";
import { Newsletter } from "@/components/home/Newsletter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <CategoryGrid />
      <NewArrivals />
      <TrendingCollection />
      <FlashSale />
      <BrandStory />
      <Gallery />
      <Testimonials />
      <Newsletter />
    </>
  );
}
