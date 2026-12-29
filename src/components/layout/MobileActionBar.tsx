import { CalendarDays, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { DOCTOR } from "@/lib/doctor-data";

/** Phone-only bar so calling and booking are always one tap away. */
export function MobileActionBar() {
  const t = useTranslations("cta");
  return (
    <nav aria-label="Quick actions" className="sm:hidden fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t border-[#E7E5E4] bg-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <a href={`tel:${DOCTOR.clinic.phone}`} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D6D3D1] text-sm font-semibold text-[#1C1917]">
        <Phone size={16} aria-hidden="true" /> {t("callNow")}
      </a>
      <a href="#contact" className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-coral-strong text-sm font-semibold text-white">
        <CalendarDays size={16} aria-hidden="true" /> {t("bookFloating")}
      </a>
    </nav>
  );
}
