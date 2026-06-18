import { ROLES, type Role } from "@/content/roles";

export default function RolePills({
  active,
  onChange,
}: {
  active: Role;
  onChange: (r: Role) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by role">
      {ROLES.map((r) => (
        <button
          key={r.id}
          className="pill"
          data-active={active === r.id}
          aria-pressed={active === r.id}
          onClick={() => onChange(r.id)}
        >
          {r.label}
        </button>
      ))}
    </div>
  );
}
