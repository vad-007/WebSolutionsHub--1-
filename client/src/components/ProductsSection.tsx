import { Card } from "@/components/ui/card";
import groceriesImg from "@assets/generated_images/Groceries_and_staples_category_109d803b.png";
import packagedFoodsImg from "@assets/generated_images/Packaged_foods_category_723d487b.png";
import snacksImg from "@assets/generated_images/Snacks_and_beverages_category_a5ac12fe.png";
import toiletriesImg from "@assets/generated_images/Toiletries_category_image_2363cbbb.png";
import personalCareImg from "@assets/generated_images/Personal_care_category_1cf9db5b.png";
import homeCleaningImg from "@assets/generated_images/Home_cleaning_category_4222fd24.png";
import householdImg from "@assets/generated_images/Household_essentials_category_d65d5490.png";
import stationeryImg from "@assets/generated_images/Stationery_supplies_category_89c8abdc.png";

const products = [
  {
    title: "Groceries & Staples",
    description: "Rice, lentils, flour, cooking oil, and all your kitchen staples",
    image: groceriesImg
  },
  {
    title: "Packaged Foods",
    description: "Instant noodles, ready-to-eat meals, and convenient food options",
    image: packagedFoodsImg
  },
  {
    title: "Snacks & Beverages",
    description: "Chips, cookies, soft drinks, juices, and refreshing beverages",
    image: snacksImg
  },
  {
    title: "Toiletries",
    description: "Soaps, shampoos, toothpaste, and essential bath products",
    image: toiletriesImg
  },
  {
    title: "Personal Care",
    description: "Skincare, cosmetics, grooming products, and hygiene essentials",
    image: personalCareImg
  },
  {
    title: "Home Cleaning",
    description: "Detergents, floor cleaners, dishwashing liquids, and cleaning supplies",
    image: homeCleaningImg
  },
  {
    title: "Household Essentials",
    description: "Kitchen utensils, storage containers, and daily-use items",
    image: householdImg
  },
  {
    title: "Stationery & Supplies",
    description: "Notebooks, pens, paper, and office essentials",
    image: stationeryImg
  }
];

export default function ProductsSection() {
  return (
    <section id="products" className="py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 text-foreground"
            data-testid="text-products-heading"
          >
            Our Product Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-products-subtitle">
            Explore our comprehensive range of daily essentials, carefully selected to meet
            all your household and business needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, index) => (
            <Card
              key={index}
              className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer"
              data-testid={`card-product-${index}`}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover"
                  data-testid={`img-product-${index}`}
                />
              </div>
              <div className="p-6">
                <h3
                  className="text-xl font-semibold mb-2 text-card-foreground"
                  data-testid={`text-product-title-${index}`}
                >
                  {product.title}
                </h3>
                <p
                  className="text-muted-foreground text-sm"
                  data-testid={`text-product-description-${index}`}
                >
                  {product.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
