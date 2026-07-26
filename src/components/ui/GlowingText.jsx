import { cn } from "../../utils/cn";
import { motion } from "framer-motion";

export const GlowingText = ({ children, className, as: Component = "span" }) => {
  return (
    <Component
      className={cn(
        "relative inline-block bg-clip-text text-transparent bg-gradient-to-r from-brand-500 via-gold-500 to-brand-100 animate-aurora background-size-[200%_auto]",
        className
      )}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {children}
      </motion.span>
    </Component>
  );
};
