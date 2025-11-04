import { CheckCircle2 } from "lucide-react";
import aboutImage from "@assets/generated_images/Gupta_General_Store_exterior_2f460950.png";

export default function AboutSection() {
  const values = [
    "Quality products from trusted brands",
    "Competitive wholesale pricing for retailers",
    "Wide selection of 500+ daily essentials",
    "Reliable and timely service"
  ];

  return (
    <section id="about" className="py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-5 gap-8 lg:gap-12 items-center">
          <div className="md:col-span-3">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-6 text-foreground"
              data-testid="text-about-heading"
            >
              About Us
            </h2>
            <p className="text-lg text-foreground/80 mb-6" data-testid="text-about-description">
              Gupta General Store has been serving the community for over a decade, providing
              high-quality daily-use items to both individual customers and local retailers.
              Our mission is to make everyday essentials accessible and affordable for everyone.
            </p>
            <p className="text-lg text-foreground/80 mb-8" data-testid="text-about-commitment">
              We pride ourselves on maintaining a comprehensive inventory of groceries, toiletries,
              packaged foods, cleaning supplies, and household essentials. Our commitment to quality
              and customer service has made us a trusted partner for retailers across the region.
            </p>
            <div className="space-y-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-start gap-3" data-testid={`value-${index}`}>
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="md:col-span-2">
            <img
              src={aboutImage}
              alt="Gupta General Store exterior"
              className="rounded-lg shadow-lg w-full"
              data-testid="img-about"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
