import Image from "next/image";
import {
  Stethoscope, Activity, Pill, Microscope, Brain, RadioTower, MessageCircle, HeartHandshake, House, Clock, type LucideIcon,
} from "lucide-react";

type TeamMember = { role: string; sub: string; icon?: LucideIcon; img?: string };

const TEAM: TeamMember[] = [
  { img: "/images/doctor/DPK_circular.png", role: "Dr. Pradeep Kumar", sub: "Senior Neurologist" },
  { icon: Stethoscope, role: "Junior Doctor", sub: "Neurology Support" },
  { icon: Activity, role: "Physiotherapist", sub: "Neuro-Rehabilitation" },
  { icon: Pill, role: "Pharmacist", sub: "Medication Management" },
  { icon: Microscope, role: "Lab Technician", sub: "Diagnostics" },
  { icon: Brain, role: "Psychologist", sub: "Mental Health Support" },
  { icon: RadioTower, role: "Neurotech Specialist", sub: "EEG & NCS" },
  { icon: MessageCircle, role: "Counselor", sub: "Patient Guidance" },
  { icon: HeartHandshake, role: "Nursing Team", sub: "Bedside Care" },
  { icon: House, role: "Home Care", sub: "Care at Your Doorstep" },
];

export function Promise() {


  return (
    <section
      className="py-16 md:py-32 bg-gradient-to-br from-coral-strong to-coral-deep overflow-hidden relative"
      aria-label="Our dedicated team"
    >
      {/* Background orbs */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full
                   bg-white/10 blur-[80px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -left-24 w-[400px] h-[400px] rounded-full
                   bg-black/10 blur-[80px] pointer-events-none"
      />

      <div className="max-w-[1120px] mx-auto px-6 md:px-10 relative z-10">

        {/* Header */}
        <div className="reveal text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest
                           text-white mb-4">
            Our Dedicated Team
          </span>
          <h2
            className="font-serif text-[clamp(32px,5vw,52px)] font-bold text-white
                       leading-tight"
            style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
          >
            A full team, caring<br/>
            <em style={{ fontStyle: "italic" }}>for you.</em>
          </h2>
          <p className="mt-5 text-white text-[17px] max-w-[480px] mx-auto leading-relaxed">
            Dr. Kumar is backed by a multidisciplinary team committed to whole-person neurological care.
          </p>

          {/* Tagline badges */}
          <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
            <span className="inline-flex items-center gap-2 bg-black/10 border border-white/30
                             text-white text-sm font-semibold px-4 py-2 rounded-full">
              <House size={15} aria-hidden="true" /> Care at your doorstep
            </span>
            <span className="inline-flex items-center gap-2 bg-black/10 border border-white/30
                             text-white text-sm font-semibold px-4 py-2 rounded-full">
              <Clock size={15} aria-hidden="true" /> 24×7 Support
            </span>
          </div>
        </div>

        {/* Team grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {TEAM.map((member, i) => (
            <div
              key={i}
              className="reveal bg-black/10 rounded-2xl p-5
                         border border-white/20
                         flex flex-col items-center text-center gap-3"
            >
              {member.img ? (
                <Image
                  src={member.img}
                  alt={member.role}
                  width={64}
                  height={64}
                  className="w-16 h-16 rounded-full object-cover ring-2 ring-white/40"
                />
              ) : (
                member.icon && <member.icon size={32} className="my-4 text-white" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-bold text-white leading-tight">
                  {member.role}
                </p>
                <p className="text-xs text-white mt-0.5 leading-snug">
                  {member.sub}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats row */}
        <div className="reveal mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: "97%", label: "Patients recommend" },
            { value: "4.8★", label: "Average rating" },
            { value: "Thousands", label: "Lives touched" },
            { value: "< 7 days", label: "Time to first appt." },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p
                className="font-serif text-[22px] min-[400px]:text-3xl md:text-2xl lg:text-3xl font-bold text-white leading-none mb-1"
                style={{ fontFamily: "var(--font-fraunces, 'Fraunces', serif)" }}
              >
                {value}
              </p>
              <p className="text-xs text-white font-medium">{label}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
