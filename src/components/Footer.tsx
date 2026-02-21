import { Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border/50 py-10 sm:py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Repair & Coffee" className="h-8 object-contain" />
          </div>
          <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} Repair & Coffee — Smartphone · Tablette · PC · Réparation · Achat · Vente
          </p>
          <a href="tel:+32000000000" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
            <Phone className="w-3 h-3" />
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
