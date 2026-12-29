import {
  Activity, Bone, Brain, ChevronRight, Compass, Dumbbell, Footprints, Hand,
  HeartPulse, Moon, ShieldPlus, Waypoints, Zap, type LucideIcon,
} from "lucide-react";
import { DOCTOR } from "@/lib/doctor-data";

const SERVICE_COLORS: Record<string, { bg: string; border: string; tag: string; dot: string }> = {
  coral:  { bg: "#FFF4EE", border: "#F5C4B3", tag: "#AE4524", dot: "#AE4524" },
  teal:   { bg: "#EDFAF6", border: "#A7E8D8", tag: "#0F6F5E", dot: "#0F6F5E" },
  navy:   { bg: "#EEF2FF", border: "#C7D2FE", tag: "#4F46E5", dot: "#4F46E5" },
  gold:   { bg: "#FFFBEB", border: "#FDE68A", tag: "#96480A", dot: "#96480A" },
  purple: { bg: "#F5F3FF", border: "#DDD6FE", tag: "#7C3AED", dot: "#7C3AED" },
  sky:    { bg: "#F0F9FF", border: "#BAE6FD", tag: "#0369A1", dot: "#0369A1" },
};

const SERVICE_ICONS: Record<string, LucideIcon> = {
  headache: Brain, vertigo: Compass, epilepsy: Zap, stroke: HeartPulse,
};
const FALLBACK_ICONS: LucideIcon[] = [Activity, Moon, Waypoints, ShieldPlus, Footprints, Bone, Hand, Dumbbell];

export function Services() {



  return (
    <section
      id="services"
      className="py-16 md:py-32 bg-white"
      aria-label="Services and treatments"
    >
      <div className="max-w-[1120px] mx-auto px-6 md:px-10">

        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest
                           text-coral-ink mb-4">
            Services & Treatments
          </span>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] font-bold text-[#1C1917]
                       leading-tight max-w-[520px] mx-auto"
            style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
          >
            Conditions we treat<br/>
            <em style={{ fontStyle: "italic" }} className="text-coral-ink">with care.</em>
          </h2>
          <p className="mt-4 text-[17px] text-[#57534E] max-w-[460px] mx-auto leading-relaxed">
            Dr. Kumar offers expert management for the full spectrum of neurological conditions,
            from everyday headaches to complex movement disorders.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {DOCTOR.services.map((service, i) => {
            const Icon = SERVICE_ICONS[service.id] ?? FALLBACK_ICONS[i % FALLBACK_ICONS.length];
            const colors = SERVICE_COLORS[service.color] ?? SERVICE_COLORS.coral;
            return (
              <article
                key={service.id}
                className="reveal group rounded-3xl border p-5 sm:p-7 flex flex-col gap-4 sm:gap-5
                           transition-all duration-300 hover:-translate-y-1
                           hover:shadow-[0_12px_40px_rgba(28,25,23,0.10)]"
                style={{ background: colors.bg, borderColor: colors.border }}
              >
                <Icon size={30} style={{ color: colors.tag }} aria-hidden="true"/>

                <div>
                  <h3
                    className="font-serif text-[20px] font-bold text-[#1C1917] leading-tight mb-1"
                    style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
                  >
                    {service.name}
                  </h3>
                  <p className="text-sm font-medium italic" style={{ color: colors.tag }}>
                    {service.tagline}
                  </p>
                </div>

                <p className="text-sm text-[#57534E] leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Condition tags */}
                <div className="hidden sm:flex flex-wrap gap-1.5">
                  {service.conditions.map((cond) => (
                    <span
                      key={cond}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-full
                                 bg-white border"
                      style={{ borderColor: colors.border, color: "#57534E" }}
                    >
                      {cond}
                    </span>
                  ))}
                </div>

                {/* Book CTA */}
                <a
                  href="#contact"
                  className="mt-auto self-start min-h-11 flex items-center gap-1.5 text-sm font-semibold
                             transition-colors group-hover:gap-2.5 cursor-pointer"
                  style={{ color: colors.tag }}
                >
                  Book a consultation<span className="sr-only"> for {service.name}</span>
                  <ChevronRight size={15} className="transition-transform group-hover:translate-x-0.5"/>
                </a>
              </article>
            );
          })}
        </div>

        {/* Procedures strip */}
        <div className="reveal mt-12 bg-[#FAF8F5] rounded-3xl border border-[#E7E5E4] p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted mb-5 text-center">
            Procedures & Diagnostics
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {DOCTOR.procedures.map((proc) => (
              <span
                key={proc}
                className="text-sm font-medium text-[#57534E] bg-white
                           border border-[#E7E5E4] px-4 py-2 rounded-full shadow-sm"
              >
                {proc}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
