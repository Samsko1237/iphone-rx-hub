import { useState, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ModelCard from "@/components/ModelCard";
import { iphoneModels } from "@/data/repairData";

const Reparations = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const years = useMemo(() => {
    const y = [...new Set(iphoneModels.map((m) => m.year))].sort((a, b) => b - a);
    return y;
  }, []);

  const filteredModels = useMemo(() => {
    return iphoneModels
      .filter((m) => {
        const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());
        const matchYear = selectedYear ? m.year === selectedYear : true;
        return matchSearch && matchYear;
      })
      .sort((a, b) => b.year - a.year || a.name.localeCompare(b.name));
  }, [search, selectedYear]);

  const scrollYears = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: direction === "left" ? -150 : 150, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-28 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h1 className="text-3xl sm:text-5xl font-display font-bold mb-4">
            Choisissez votre <span className="gradient-text">iPhone</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto text-sm sm:text-base">
            Sélectionnez votre modèle pour découvrir les réparations disponibles et nos tarifs.
          </p>
        </motion.div>

        {/* Search & filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-10 max-w-3xl mx-auto space-y-4"
        >
          {/* Search bar */}
          <div className="relative group">
            <div className="absolute inset-0 rounded-2xl bg-primary/10 blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity -z-10" />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <input
              type="text"
              placeholder="Rechercher un modèle (ex: iPhone 15 Pro)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-12 py-4 rounded-2xl glass-strong text-sm font-body bg-transparent outline-none focus:box-glow-sm transition-all placeholder:text-muted-foreground"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-muted flex items-center justify-center hover:bg-primary/20 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Year filter with scroll arrows */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 text-muted-foreground">
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-xs font-display hidden sm:inline">Année</span>
            </div>

            <button
              onClick={() => scrollYears("left")}
              className="flex-shrink-0 w-7 h-7 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors sm:hidden"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-2 overflow-x-auto scrollbar-hide flex-1 py-1"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              <button
                onClick={() => setSelectedYear(null)}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-display transition-all whitespace-nowrap ${
                  selectedYear === null
                    ? "gradient-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
                }`}
              >
                Tous
              </button>
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year === selectedYear ? null : year)}
                  className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-display transition-all whitespace-nowrap ${
                    selectedYear === year
                      ? "gradient-primary text-primary-foreground shadow-lg shadow-primary/20"
                      : "glass text-muted-foreground hover:text-foreground hover:border-primary/30"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>

            <button
              onClick={() => scrollYears("right")}
              className="flex-shrink-0 w-7 h-7 rounded-lg glass flex items-center justify-center hover:text-primary transition-colors sm:hidden"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Results count */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{filteredModels.length} modèle{filteredModels.length > 1 ? "s" : ""} trouvé{filteredModels.length > 1 ? "s" : ""}</span>
            {(search || selectedYear) && (
              <button
                onClick={() => { setSearch(""); setSelectedYear(null); }}
                className="flex items-center gap-1 text-primary hover:underline"
              >
                <X className="w-3 h-3" />
                Réinitialiser
              </button>
            )}
          </div>
        </motion.div>

        {/* Models grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${search}-${selectedYear}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4"
          >
            {filteredModels.map((model, i) => (
              <ModelCard
                key={model.id}
                model={model}
                index={i}
                onClick={() => navigate(`/reparations/${model.id}`)}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredModels.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground font-display">Aucun modèle trouvé</p>
            <button
              onClick={() => { setSearch(""); setSelectedYear(null); }}
              className="mt-4 text-sm text-primary hover:underline"
            >
              Réinitialiser les filtres
            </button>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Reparations;
