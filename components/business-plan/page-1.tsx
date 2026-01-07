import { businessPlanData } from "./data"

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BusinessPlanPage1() {
  const { header, oneSentence, objectives, target, methodology, footer } = businessPlanData

  return (
    <div className="a4-page bg-[#F5F0E8] relative overflow-hidden">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="font-serif text-4xl font-bold text-[#E8533C] leading-none">{header.title}</h1>
          <p className="font-serif text-xl text-[#E8533C] italic">{header.subtitle}</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-[#1a1a1a] uppercase tracking-wide">Presented by</p>
          <div className="flex items-center justify-end gap-2">
            <img
              src="/images/FRIDGE_CHANNEL_图标.png"
              alt="Fridge Channel Logo"
              className="h-6 w-auto"
            />
            <p className="font-serif text-base font-semibold text-[#1a1a1a]">{header.presentedBy}</p>
          </div>
        </div>
      </div>

      <div className="mb-5">
        <p className="text-base text-[#1a1a1a] leading-relaxed font-medium">{oneSentence.content}</p>
      </div>

      <div className="mb-6">
        <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-3 leading-tight">1. {objectives.title}</h2>
        <div className="flex gap-4 items-start">
          <div className="w-[65%] flex flex-col gap-3">
            <div className="relative">
              <div className="w-8 h-[2px] bg-[#E8533C] mb-1.5"></div>
              <h3 className="font-serif text-xl font-bold text-[#E8533C] mb-3 leading-tight">{objectives.primary.label}</h3>
              <p className="text-sm text-[#1a1a1a] leading-relaxed">
                {objectives.primary.value}: {objectives.primary.description}
              </p>
            </div>
            <div className="relative">
              <div className="w-8 h-[2px] bg-[#E8533C] mb-1.5"></div>
              <h3 className="font-serif text-xl font-bold text-[#E8533C] mb-3 leading-tight">{objectives.secondary.label}</h3>
              <p className="text-sm text-[#1a1a1a] leading-relaxed">
                {objectives.secondary.value}: {objectives.secondary.description}
              </p>
            </div>
            <div className="relative">
              <div className="w-8 h-[2px] bg-[#E8533C] mb-1.5"></div>
              <h3 className="font-serif text-xl font-bold text-[#E8533C] mb-3 leading-tight">{objectives.attribution.label}</h3>
              <p className="text-sm text-[#1a1a1a] leading-relaxed">{objectives.attribution.description}</p>
            </div>
          </div>
          <img
            src="/images/orange-20and-20beige-20playful-20illustration-20sustainable-20business-20presentation-20-283-29.png"
            alt="Team collaboration"
            className="w-[35%] flex-shrink-0"
            style={{ mixBlendMode: "multiply" }}
          />
        </div>
      </div>

      <div className="mb-6">
        <div className="flex gap-4 items-start">
          <div className="w-[65%]">
            <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-2 leading-tight">2. {target.title}</h2>
            <div className="flex items-center gap-2">
              <ArrowIcon className="text-[#E8533C] flex-shrink-0" />
              <p className="text-sm text-[#1a1a1a]">{target.audience}</p>
            </div>
          </div>
          <div className="w-[35%]"></div>
        </div>
      </div>

      <div className="mb-5">
        <h2 className="font-serif text-[28px] font-bold text-[#E8533C] mb-3 leading-tight">3. {methodology.title}</h2>

        <div className="flex gap-5">
          <div className="w-[35%] relative">
            <img
              src="/images/orange-20and-20beige-20playful-20illustration-20sustainable-20business-20presentation-20-285-29.png"
              alt="Person with globe"
              className="w-full h-auto mb-2"
              style={{ mixBlendMode: "multiply" }}
            />
          </div>

          <div className="w-[65%]">
            <h3 className="font-serif text-xl font-bold text-[#E8533C] mb-3 leading-tight">
              Randomized Controlled Trial (RCT):
            </h3>
            
            {/* Treatment Group */}
            <div className="flex items-start gap-3 mb-3">
              <ArrowIcon className="text-[#E8533C] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-base text-[#E8533C] mb-0.5">{methodology.treatment.label}</h3>
                <p className="text-sm text-[#1a1a1a] leading-relaxed">{methodology.treatment.description}</p>
              </div>
            </div>

            {/* Control Group */}
            <div className="flex items-start gap-3 mb-3">
              <ArrowIcon className="text-[#E8533C] flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-base text-[#E8533C] mb-0.5">{methodology.control.label}</h3>
                <p className="text-sm text-[#1a1a1a] leading-relaxed">{methodology.control.description}</p>
              </div>
            </div>

            {/* Grouping Logic */}
            <div className="bg-white/50 p-3 space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#E8533C] rounded-full flex-shrink-0"></div>
                <p className="text-sm text-[#1a1a1a]">{methodology.grouping.randomization}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#E8533C] rounded-full flex-shrink-0"></div>
                <p className="text-sm text-[#1a1a1a]">{methodology.grouping.stratification}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#E8533C] rounded-full flex-shrink-0"></div>
                <p className="text-sm text-[#1a1a1a]">Split: {methodology.grouping.split}</p>
              </div>
            </div>

            {/* Success Indicators Box */}
            <div className="bg-[#E8533C] p-3 relative">
              <div className="absolute -right-2 -top-2 w-8 h-8">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M50 10 L55 45 L90 50 L55 55 L50 90 L45 55 L10 50 L45 45 Z"
                    fill="#9BB4E8"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <h4 className="text-base font-bold text-[#F5F0E8] mb-1.5">Success Indicators</h4>
              {methodology.success.map((item, index) => (
                <div key={index} className="flex items-start gap-1.5 mb-0.5">
                  <span className="text-[#F5F0E8] text-xs">→</span>
                  <p className="text-sm text-[#F5F0E8] leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-6 right-6 flex justify-center items-center">
        <p className="text-sm text-[#1a1a1a]">{footer.website}</p>
      </div>
    </div>
  )
}
