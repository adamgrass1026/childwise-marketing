import {
  Receipt,
  Bot,
  TrendingUp,
  CalendarDays,
  UserCheck,
  Camera,
  ClipboardList,
  Users,
  MessageSquare,
  AlertTriangle,
  Gauge,
  BarChart3,
} from "lucide-react";
import FadeIn from "./FadeIn";

const items = [
  { title: "Billing and invoicing", Icon: Receipt },
  { title: "AI staff assistant", Icon: Bot },
  { title: "Predictive enrollment", Icon: TrendingUp },
  { title: "Staff scheduling", Icon: CalendarDays },
  { title: "Attendance", Icon: UserCheck },
  { title: "AI observations", Icon: Camera },
  { title: "Enrollment intake", Icon: ClipboardList },
  { title: "Child and family records", Icon: Users },
  { title: "Parent messaging", Icon: MessageSquare },
  { title: "Incident reporting", Icon: AlertTriangle },
  { title: "Ratio monitoring", Icon: Gauge },
  { title: "Reports and analytics", Icon: BarChart3 },
];

export default function IncludedGrid() {
  return (
    <section id="included" className="bg-mist">
      <div className="max-w-[1440px] mx-auto px-[72px] pt-10 pb-12 max-[900px]:px-6">
      <FadeIn className="mb-[22px]">
        <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
          COMPLETE CHILDCARE MANAGEMENT SYSTEM (CMS)
        </div>
        <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em] mb-2">
          One system for the whole center.
        </h2>
        <p className="text-[#3d4f63] text-lg leading-[1.45] max-w-[980px]">
          Billing, the AI staff assistant, predictive enrollment, and the rest
          of the center&apos;s records, in the same place.
        </p>
      </FadeIn>
      <div className="grid grid-cols-4 gap-3.5 max-[900px]:grid-cols-2 max-[560px]:grid-cols-1">
        {items.map(({ title, Icon }, i) => (
          <FadeIn
            key={title}
            delay={i * 40}
            className="flex items-center gap-3 bg-white border border-[#d9e7f2] rounded-[14px] py-3.5 px-4"
          >
            <span className="flex items-center justify-center w-9 h-9 shrink-0 rounded-[10px] bg-mist">
              <Icon size={20} strokeWidth={1.75} color="#1B6CA8" />
            </span>
            <h3 className="font-heading font-bold text-lg leading-[1.25]">
              {title}
            </h3>
          </FadeIn>
        ))}
      </div>
      </div>
    </section>
  );
}
