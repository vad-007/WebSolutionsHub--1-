import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/General_store_interior_hero_8c8f7e82.png";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToProducts = () => {
    const element = document.getElementById("products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-[85vh] min-h-[600px] flex items-center">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-3xl">
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
            data-testid="text-hero-title"
          >
            Gupta General Store
          </h1>
          <p
            className="text-xl sm:text-2xl lg:text-3xl mb-6 text-white/90"
            data-testid="text-hero-tagline"
          >
            Your One-Stop Shop for Everyday Essentials
          </p>
          <p className="text-lg mb-8 text-white/80" data-testid="text-hero-subtitle">
            Serving Local Retailers Since 2010
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              onClick={scrollToContact}
              className="bg-primary/90 backdrop-blur-sm hover:bg-primary text-white border border-primary-border"
              data-testid="button-hero-partner"
            >
              Partner With Us
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={scrollToProducts}
              className="bg-white/10 backdrop-blur-sm text-white border-white/30 hover:bg-white/20"
              data-testid="button-hero-products"
            >
              View Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
