import { Facebook, Instagram, MessageCircle, Store } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-card-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Store className="w-6 h-6 text-primary" />
              <span className="text-lg font-semibold text-card-foreground" data-testid="text-footer-name">
                Gupta General Store
              </span>
            </div>
            <p className="text-muted-foreground" data-testid="text-footer-tagline">
              Your One-Stop Shop for Everyday Essentials
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-card-foreground" data-testid="text-quick-links-heading">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => document.getElementById("home")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-products"
                >
                  Products
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  data-testid="footer-link-contact"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-card-foreground" data-testid="text-connect-heading">
              Connect With Us
            </h3>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover-elevate active-elevate-2 flex items-center justify-center text-primary transition-all"
                data-testid="link-facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover-elevate active-elevate-2 flex items-center justify-center text-primary transition-all"
                data-testid="link-instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover-elevate active-elevate-2 flex items-center justify-center text-primary transition-all"
                data-testid="link-whatsapp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-card-border pt-8 text-center">
          <p className="text-muted-foreground text-sm" data-testid="text-copyright">
            © 2024 Gupta General Store. All rights reserved. | Proudly serving the community
          </p>
          <p className="text-muted-foreground text-sm mt-2" data-testid="text-contact-email">
            Email: <a href="mailto:contact@guptageneralstore.com" className="hover:text-primary transition-colors">
              contact@guptageneralstore.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
