import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";

const Navbar = () => {
  const location = useLocation();

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="fixed top-0 left-0 right-0 z-40 glass-strong"
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Repair & Coffee" className="h-10 object-contain" />
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm font-display tracking-wide transition-colors hover:text-primary ${
              location.pathname === "/" ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Accueil
          </Link>
          <Link
            to="/reparations"
            className={`text-sm font-display tracking-wide transition-colors hover:text-primary ${
              location.pathname.includes("/reparations") ? "text-primary" : "text-muted-foreground"
            }`}
          >
            Réparations
          </Link>
          <a
            href="tel:+32000000000"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-sm font-display text-primary-foreground transition-transform hover:scale-105"
          >
            📞 Contact
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
