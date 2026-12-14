// Agent readiness 2026 rubric: raw total + hard safety gate (see rubrics/agent-readiness-2026-rubric.md).
export const SAFETY_GATE_MIN_PILLAR_6 = 7;

/**
 * @param {{p1:number,p2:number,p3:number,p4:number,p5:number,p6:number,unsafeSurface?:boolean}} s
 * @returns {{total:number,label:string,gated:boolean}}
 */
export function readinessLabel(s) {
  const total = s.p1 + s.p2 + s.p3 + s.p4 + s.p5 + s.p6;
  const raw = total >= 85 ? 'Production agent-ready'
    : total >= 65 ? 'Discovery-ready'
    : total >= 40 ? 'Partial baseline'
    : 'Opaque to agents';
  const unsafe = s.p6 < SAFETY_GATE_MIN_PILLAR_6 || s.unsafeSurface === true;
  if (raw === 'Production agent-ready' && unsafe) {
    return { total, label: 'Discovery-ready', gated: true };
  }
  return { total, label: raw, gated: false };
}
