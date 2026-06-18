import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import DeployTerminal from "@/components/DeployTerminal";
import RolePills from "@/components/RolePills";
import { useTilt } from "@/hooks/useTilt";
import { RESUMES, PHOTO } from "@/content/profile";
import { ROLES, type Role } from "@/content/roles";

export default function Hero({
  role,
  onRole,
}: {
  role: Role;
  onRole: (r: Role) => void;
}) {
  const tilt = useTilt(6);
  const roleLabel = ROLES.find((r) => r.id === role)?.label ?? "Everything";

  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-40 -top-56 h-[600px] w-[600px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(20,184,176,0.10), transparent 70%)",
        }}
        aria-hidden
      />
      <div className="container-x grid items-center gap-12 py-16 md:grid-cols-2 md:py-24">
        <div>
          <motion.div
            className="mb-6 flex items-center gap-3.5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <img
              src={PHOTO}
              alt="Harish Radhakrishnan"
              className="h-14 w-14 rounded-full border-2 border-accent/40 object-cover"
              width={56}
              height={56}
            />
            <div>
              <p className="font-semibold text-ink">Harish Radhakrishnan</p>
              <p className="text-sm text-ink-faint">AI Automation Intern @ Emerson</p>
            </div>
          </motion.div>

          <p className="eyebrow mb-3">Pick a lens to view me through</p>
          <div className="mb-2.5">
            <RolePills active={role} onChange={onRole} />
          </div>
          <div className="mb-7 h-5">
            <AnimatePresence mode="wait">
              <motion.p
                key={role}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.2 }}
                className="text-sm text-ink-faint"
              >
                Showing projects, skills & resume for{" "}
                <span className="text-accent">{roleLabel}</span>
              </motion.p>
            </AnimatePresence>
          </div>

          <h1 className="mb-5 text-4xl font-extrabold leading-[1.05] tracking-tight md:text-5xl lg:text-[3.4rem]">
            I take ML from
            <br />
            <span className="text-accent">notebook to production.</span>
          </h1>
          <p className="mb-9 max-w-md text-lg leading-relaxed text-ink-dim">
            AI engineer shipping LLM-integrated agents, ML pipelines, and
            decision-support systems that run{" "}
            <b className="font-semibold text-ink">24/7</b>, on{" "}
            <b className="font-semibold text-ink">live data</b>, in{" "}
            <b className="font-semibold text-ink">production</b>.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a href="#work" className="btn btn-primary">
              See what I&apos;ve shipped <ArrowRight size={16} />
            </a>
            <a href={RESUMES[role]} download className="btn btn-outline" key={role}>
              <FileText size={16} /> {roleLabel} resume
            </a>
          </div>
        </div>

        <motion.div
          style={tilt.style}
          onMouseMove={tilt.onMouseMove}
          onMouseLeave={tilt.onMouseLeave}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <DeployTerminal />
        </motion.div>
      </div>
    </section>
  );
}