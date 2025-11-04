import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Kumar",
    role: "Retail Store Owner",
    initials: "RK",
    quote: "Gupta General Store has been our trusted supplier for over 5 years. Their product quality and timely delivery have helped our business grow significantly.",
    rating: 5
  },
  {
    name: "Priya Sharma",
    role: "Regular Customer",
    initials: "PS",
    quote: "I always find everything I need under one roof. The staff is friendly and the prices are very reasonable. Highly recommended!",
    rating: 5
  },
  {
    name: "Amit Patel",
    role: "Wholesale Partner",
    initials: "AP",
    quote: "Excellent wholesale prices and a wide variety of products. Gupta General Store has become an essential partner for our retail chain.",
    rating: 5
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 lg:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold mb-4 text-foreground"
            data-testid="text-testimonials-heading"
          >
            What Our Partners Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-testimonials-subtitle">
            Trusted by retailers and customers across the region
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6" data-testid={`card-testimonial-${index}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-primary text-primary"
                    data-testid={`star-${index}-${i}`}
                  />
                ))}
              </div>
              <p className="text-card-foreground mb-6 text-base" data-testid={`text-quote-${index}`}>
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-3">
                <Avatar data-testid={`avatar-${index}`}>
                  <AvatarFallback className="bg-primary text-primary-foreground">
                    {testimonial.initials}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-card-foreground" data-testid={`text-name-${index}`}>
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`text-role-${index}`}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
