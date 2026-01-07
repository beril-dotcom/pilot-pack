import { businessPlanData } from "./data"
import { NextStepsCTA } from "./next-steps-cta"

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BusinessPlanPage2() {
  const { observability, timeline, inputs, deliverables, responsibilities, nextSteps, footer } = businessPlanData

  return (
    <div className="a4-page bg-[#F5F0E8] relative overflow-hidden page-break">
      {/* Top Section: Observability Funnel with Illustration */}
      <div className="mb-5">
        <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-3 leading-tight">4. {observability.title}</h2>
        <div className="flex gap-4 items-stretch">
          <div className="w-[30%] flex">
            <img
              src="/Orange%20and%20Beige%20Playful%20Illustration%20Sustainable%20Business%20Presentation.png"
              alt="Business illustration"
              className="w-full h-full object-contain"
              style={{ mixBlendMode: "multiply" }}
            />
          </div>
          <div className="w-[70%]">
            <div className="flex flex-col gap-3">
              {observability.metrics.map((metric, index) => (
                <div key={index} className="flex items-start gap-2">
                  <ArrowIcon className="text-[#E8533C] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-base text-[#E8533C]">{metric.stage}</h4>
                    <p className="text-sm text-[#1a1a1a]">{metric.items.join(", ")}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section - Black background with bullet timeline */}
      <div className="mb-5">
        <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-2 leading-tight">5. {timeline.title}</h2>
        <div className="bg-transparent p-4 relative overflow-hidden">
          <div className="absolute right-2 bottom-2 h-[236px] w-auto z-20">
            <img
              src="/images/Orange and Beige Playful Illustration Sustainable Business Presentation (4).svg"
              alt="Team celebration"
              className="h-full w-auto object-contain"
            />
          </div>
          <div className="relative z-10">
            {/* Timeline line */}
            <div className="absolute left-[6px] top-2 bottom-2 w-[2px] bg-[#E8533C]/30"></div>
            <div>
              {timeline.weeks.map((item, index) => (
                <div key={index} className="flex items-start gap-3 relative mb-3 last:mb-0">
                  {/* Bullet point */}
                  <div className="w-3.5 h-3.5 rounded-full bg-[#E8533C] border-2 border-[#F5F0E8] flex-shrink-0 z-10 mt-0.5"></div>
                  <div className="flex-1">
                    <p className="text-[#E8533C] font-bold text-xs">
                      Week {item.week}: {item.label}
                    </p>
                    {item.description && <p className="text-[#1a1a1a] text-sm mt-1">{item.description}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Two Column: Inputs & Deliverables */}
      <div className="flex gap-4 mb-5">
        <div className="w-1/2">
          <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-2 leading-tight">6. {inputs.title}</h2>
          <div className="space-y-1">
            <p className="text-xs font-bold text-[#1a1a1a]">{inputs.required.label}:</p>
            {inputs.required.items.map((item, index) => (
              <p key={index} className="text-sm text-[#1a1a1a] leading-relaxed pl-3">
                • {item}
              </p>
            ))}
          </div>
          <div className="mt-2 space-y-0.5">
            <p className="text-xs font-bold text-[#1a1a1a]">{inputs.optional.label}:</p>
            {inputs.optional.items.map((item, index) => (
              <p key={index} className="text-sm text-[#1a1a1a] pl-3">
                ○ {item}
              </p>
            ))}
          </div>
        </div>

        <div className="w-1/2">
          <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-2 leading-tight">
            7. {deliverables.title}
          </h2>
          <div className="space-y-2">
            {deliverables.items.map((item, index) => (
              <div key={index}>
                <p className="text-sm font-bold text-[#E8533C]">{item.label}</p>
                <p className="text-sm text-[#1a1a1a]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Roles Section - Split with Illustration */}
      <div className="mb-4">
        <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-2 leading-tight">
          8. {responsibilities.title}
        </h2>
        <div className="flex gap-4">
          <div className="w-1/2 bg-white/50 p-3">
            <p className="text-xs font-bold text-[#E8533C] uppercase tracking-wide mb-1.5">
              {responsibilities.university.label}
            </p>
            {responsibilities.university.items.map((item, index) => (
              <div key={index} className="flex items-start gap-2 mb-0.5">
                <span className="text-[#E8533C] text-xs mt-0.5">→</span>
                <p className="text-sm text-[#1a1a1a]">{item}</p>
              </div>
            ))}
          </div>

          <div className="w-1/2 bg-[#1a1a1a] p-3 relative overflow-hidden">
            <p className="text-xs font-bold text-[#F5F0E8] uppercase tracking-wide mb-1.5">
              {responsibilities.fc.label}
            </p>
            {responsibilities.fc.items.map((item, index) => (
              <div key={index} className="flex items-start gap-2 mb-0.5">
                <span className="text-[#F5F0E8] text-xs mt-0.5">→</span>
                <p className="text-sm text-[#F5F0E8]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Footer - Coral Background with Illustration */}
      <div className="bg-[#E8533C] p-4 flex items-center gap-4">
        <div className="w-[25%]">
          <img
            src="/images/orange-20and-20beige-20playful-20illustration-20sustainable-20business-20presentation-20-286-29.png"
            alt="Presentation"
            className="w-full h-auto"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>
        <div className="w-[75%]">
          <h2 className="font-serif text-[28px] font-bold text-[#F5F0E8] leading-tight mb-6">9. {nextSteps.title}</h2>
          <NextStepsCTA items={nextSteps.items} />
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-6 right-6 flex justify-center items-center">
        <p className="text-sm text-[#1a1a1a]">{footer.website}</p>
      </div>
    </div>
  )
}
