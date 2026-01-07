'use client'

import { useEffect } from 'react'

export function DebugPortalChecker() {
  useEffect(() => {
    // #region agent log
    const nodeEnv = process.env.NODE_ENV;
    const isDev = nodeEnv === 'development';
    
    fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/debug-portal-checker.tsx:9',message:'DebugPortalChecker mounted',data:{nodeEnv,isDev,hasWindow:typeof window!=='undefined'},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    
    if (typeof window === 'undefined') return;
    
    setTimeout(() => {
      const portals = document.querySelectorAll('nextjs-portal');
      const portalDetails = Array.from(portals).map((p: Element) => {
        const rect = (p as HTMLElement).getBoundingClientRect();
        return {
          id: p.id || 'no-id',
          className: p.className || 'no-class',
          style: p.getAttribute('style') || 'no-style',
          width: rect.width,
          height: rect.height,
          top: rect.top,
          left: rect.left,
          parentTag: p.parentElement?.tagName || 'no-parent'
        };
      });
      
      fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/debug-portal-checker.tsx:25',message:'nextjs-portal elements found',data:{count:portals.length,details:portalDetails,isDev,expectedInDev:isDev},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      
      // Fix: Hide nextjs-portal if it's visible and causing issues
      // This is safe because it's only for dev tools and doesn't affect functionality
      portals.forEach((portal: Element) => {
        const htmlPortal = portal as HTMLElement;
        if (htmlPortal.offsetWidth > 0 || htmlPortal.offsetHeight > 0) {
          htmlPortal.style.display = 'none';
          fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/debug-portal-checker.tsx:35',message:'Hidden visible nextjs-portal',data:{wasVisible:true},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
        }
      });
      
      if (portals.length > 0 && !isDev) {
        fetch('http://127.0.0.1:7242/ingest/eddf8613-bb8b-4c75-86bf-d7d8611420ff',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'app/debug-portal-checker.tsx:42',message:'ISSUE: nextjs-portal in production',data:{count:portals.length},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
      }
    }, 1000);
    // #endregion
  }, []);

  return null;
}

