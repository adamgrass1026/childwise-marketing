import { Smartphone, Sparkles, CalendarCheck } from "lucide-react";

export default function TwoPathCard() {
  return (
    <div className="w-full max-w-[520px] bg-white border border-[#d9e7f2] rounded-[20px] p-7 shadow-[0_18px_44px_rgba(13,27,42,.10)]">
      {/* Row A: the two input paths */}
      <div className="relative grid grid-cols-2 gap-4 max-[560px]:grid-cols-1">
        <div className="bg-page-bg rounded-[14px] p-4">
          <Smartphone size={20} strokeWidth={1.75} color="#1B6CA8" />
          <div className="font-heading font-semibold text-[15px] text-ink mt-2">
            Parent-submitted hours
          </div>
          <div className="font-body text-sm text-[#3d4f63] mt-1">
            Set in the app or a browser link
          </div>
        </div>
        <div className="bg-page-bg rounded-[14px] p-4">
          <Sparkles size={20} strokeWidth={1.75} color="#1B6CA8" />
          <div className="font-heading font-semibold text-[15px] text-ink mt-2">
            Predictive attendance
          </div>
          <div className="font-body text-sm text-[#3d4f63] mt-1">
            Forecast from your check-in history. No parent entry.
          </div>
        </div>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-heading font-bold text-xs text-primary bg-mist rounded-full px-2.5 py-1">
          OR
        </span>
      </div>

      {/* Connector: both paths merge into one arrow */}
      <svg
        viewBox="0 0 400 44"
        aria-hidden="true"
        className="block w-full h-11"
        fill="none"
        stroke="#1B6CA8"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M100 4 C100 18, 200 12, 200 24" />
        <path d="M300 4 C300 18, 200 12, 200 24" />
        <path d="M200 24 L200 38" />
        <path d="M193 32 L200 39.5 L207 32" />
      </svg>

      {/* Row B: the output */}
      <div className="bg-ink rounded-[14px] px-[18px] py-[18px]">
        <CalendarCheck size={20} strokeWidth={1.75} color="#0ABFBC" />
        <div className="font-heading font-semibold text-base text-white mt-2">
          Ratio-compliant staff schedule
        </div>
        <div className="font-body text-sm text-[#d5e4ef] mt-1">
          Inside state ratios, teacher qualifications, overtime limits, and
          approved time off. Director reviews and publishes.
        </div>
      </div>
    </div>
  );
}
