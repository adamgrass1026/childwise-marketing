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
    <section id="included" className="bg-white border-t border-[#e4eef6]">
      <div className="max-w-[1440px] mx-auto px-[72px] pt-10 pb-12 max-[900px]:px-6">
        <FadeIn className="mb-[22px]">
          <div className="font-bold text-sm tracking-[.14em] text-primary mb-3">
            AND THE REST OF THE CENTER
          </div>
          <h2 className="font-heading font-bold text-[32px] leading-[1.2] tracking-[-.02em] mb-2">
            Everything else runs in the same system.
          </h2>
          <p className="text-[#3d4f63] text-lg leading-[1.45] max-w-[980px]">
            Billing, enrollment, records, and reporting live alongside the
            daily workflow, so nothing is re-entered twice.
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
              <h3 className="font-heading font-semibold text-base leading-[1.25]">
                {title}
              </h3>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
