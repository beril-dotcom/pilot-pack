'use client'

import { CTAButton } from "./cta-button"

interface NextStepsCTAProps {
  items: string[]
}

export function NextStepsCTA({ items }: NextStepsCTAProps) {
  // #region agent log
  const handleClick = (item: string) => {
    fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/business-plan/next-steps-cta.tsx:11',message:'NextSteps CTA clicked',data:{item},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
    console.log('CTA clicked:', item);
  };
  // #endregion

  return (
    <div className="mb-2">
      {items.map((item, index) => (
        <CTAButton
          key={index}
          onClick={() => handleClick(item)}
        >
          {item}
        </CTAButton>
      ))}
    </div>
  )
}

