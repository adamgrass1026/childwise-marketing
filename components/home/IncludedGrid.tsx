import {
  Receipt,
  MessageSquare,
  TrendingUp,
  ClipboardCheck,
  Users,
  MessagesSquare,
  FileWarning,
  BarChart3,
} from "lucide-react";
import FadeIn from "./FadeIn";

const items = [
  { title: "Billing and invoicing", Icon: Receipt },
  { title: "AI staff assistant", Icon: MessageSquare },
  { title: "Predictive enrollment", Icon: TrendingUp },
  { title: "Enrollment intake and e-sign", Icon: ClipboardCheck },
  { title: "Child and family records", Icon: Users },
  { title: "Parent messaging", Icon: MessagesSquare },
  { title: "Incident reporting", Icon: FileWarning },
  { title: "Reports and analytics", Icon: BarChart3 },
];

export default function IncludedGrid() {
  return (
    <section id="included" className="bg-mist">
      <div className="max-w-[1440px] mx-auto px-[72px] py-8 flex items-center gap-12 max-[900px]:flex-col max-[900px]:items-start max-[900px]:px-6">
        <FadeIn className="max-w-[420px] shrink-0">
          <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
            AND THE REST OF THE CENTER
          </div>
          <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em]">
            Everything else runs in the same system.
          </h2>
        </FadeIn>
        <FadeIn
          delay={120}
          className="flex flex-wrap gap-x-7 gap-y-4 max-[900px]:grid max-[900px]:grid-cols-2"
        >
          {items.map(({ title, Icon }) => (
            <span key={title} className="flex items-center gap-2">
              <Icon size={18} strokeWidth={1.75} color="#1B6CA8" />
              <span className="font-heading font-semibold text-[15px] text-ink">
                {title}
              </span>
            </span>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}
