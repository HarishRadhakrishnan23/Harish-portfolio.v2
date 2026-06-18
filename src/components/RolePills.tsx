import { motion } from "framer-motion";
import { ROLES, type Role } from "@/content/roles";

export default function RolePills({
  active,
  onChange,
}: {
  active: Role;
  onChange: (r: Role) => void;
}) {
  return (
    <div
      className="relative flex flex-wrap gap-2.5"
      role="group"
      aria-label="Filter by role"
    >
      {ROLES.map((r) => {
        const isActive = active === r.id;
        return (
          <button
            key={r.id}
            onClick={() => onChange(r.id)}
            aria-pressed={isActive}
            className="relative overflow-hidden rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
            style={{
              borderColor: isActive ? "#14B8B0" : "#1E2530",
              color: isActive ? "#06201E" : "#9AA3B2",
            }}
          >
            {isActive && (
              <motion.span
                layoutId="role-pill-bg"
                className="absolute inset-0 rounded-full bg-accent"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <motion.span
              className="relative z-10"
              whileHover={{ scale: isActive ? 1 : 1.04 }}
              whileTap={{ scale: 0.96 }}
            >
              {r.label}
            </motion.span>
          </button>
        );
      })}
    </div>
  );
}