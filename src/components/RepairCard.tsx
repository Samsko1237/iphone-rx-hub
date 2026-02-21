import { motion } from "framer-motion";
import { Repair } from "@/data/repairData";

interface RepairCardProps {
  repair: Repair;
  index: number;
}

const RepairCard = ({ repair, index }: RepairCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.08, type: "spring", stiffness: 100 }}
      whileHover={{ scale: 1.02, x: 5 }}
      className="group relative p-5 rounded-2xl glass hover:box-glow-sm transition-all duration-300"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <motion.div
          className="flex-shrink-0 w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-xl"
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.4 }}
        >
          {repair.icon}
        </motion.div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
            {repair.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
            {repair.description}
          </p>
          <div className="flex items-center gap-3 mt-3">
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              ⏱ {repair.duration}
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="flex-shrink-0 text-right">
          <motion.div
            className="px-4 py-2 rounded-xl bg-primary/10 border border-primary/20"
            whileHover={{ scale: 1.05 }}
          >
            <p className="text-lg font-display font-bold text-primary">{repair.price}€</p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default RepairCard;
