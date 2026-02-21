import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ModelCard from "@/components/ModelCard";
import { iphoneModels } from "@/data/repairData";

const Reparations = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 pt-28 pb-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl sm:text-5xl font-display font-bold mb-4">
            Choisissez votre <span className="gradient-text">iPhone</span>
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Sélectionnez votre modèle pour découvrir les réparations disponibles et nos tarifs.
          </p>
        </motion.div>

        {/* Search & filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col sm:flex-row gap-4 mb-10 max-w-2xl mx-auto"
        >
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">🔍</span>
            <input
              type="text"
              placeholder="Rechercher un modèle..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl glass text-sm font-body bg-transparent outline-none focus:box-glow-sm transition-all placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex gap-2 flex-wrap justify-center">
            <button
              onClick={() => setSelectedYear(null)}
              className={`px-4 py-2 rounded-lg text-xs font-display transition-all ${
                selectedYear === null
                  ? "gradient-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              Tous
            </button>
            {years.map((year) => (
              <button
                key={year}
                onClick={() => setSelectedYear(year === selectedYear ? null : year)}
                className={`px-4 py-2 rounded-lg text-xs font-display transition-all ${
                  selectedYear === year
                    ? "gradient-primary text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {year}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Models grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${search}-${selectedYear}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4"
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
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-muted-foreground">Aucun modèle trouvé</p>
          </motion.div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Reparations;
