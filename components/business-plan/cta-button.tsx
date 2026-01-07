'use client'

interface CTAButtonProps {
  children: React.ReactNode
  onClick?: () => void
  className?: string
}

export function CTAButton({ children, onClick, className = '' }: CTAButtonProps) {
  // #region agent log
  const handleClick = () => {
    fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'components/business-plan/cta-button.tsx:12',message:'CTA button clicked',data:{hasOnClick:!!onClick},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
    onClick?.();
  };
  // #endregion

  return (
    <button
      className={`bg-[#F5F0E8] text-[#E8533C] font-serif font-bold text-sm px-8 py-3 rounded hover:bg-[#F5F0E8]/90 transition-colors w-full ${className}`}
      onClick={handleClick}
    >
      {children}
    </button>
  )
}

