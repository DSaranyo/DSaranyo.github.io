import { useState, useMemo } from 'react';

type SchematicMode = 'bloch' | 'interference' | 'eigenmode';

interface ScientificMotifProps {
  caption?: string;
}

/**
 * Mathematically computed geometric schematics (zero fake photography).
 * Renders a Bloch-sphere projection, two-wave phase interference contour,
 * or bounded coupled eigenmode harmonic inside a crisp laboratory frame.
 */
export function ScientificMotif({ caption }: ScientificMotifProps) {
  const [mode, setMode] = useState<SchematicMode>('bloch');
  const [phaseDeg, setPhaseDeg] = useState<number>(42);

  const theta = (phaseDeg * Math.PI) / 180;

  const blochVector = useMemo(() => {
    const cx = 200;
    const cy = 152;
    const r = 104;
    const phi = 0.72;
    const x = Math.sin(theta) * Math.cos(phi);
    const y = Math.sin(theta) * Math.sin(phi);
    const z = Math.cos(theta);
    // Orthographic oblique projection
    const px = cx + r * (y * 0.92 - x * 0.36);
    const py = cy - r * (z * 0.94 - x * 0.22);
    const projX = cx + r * (y * 0.92 - x * 0.36);
    const projY = cy + r * (x * 0.22);
    return { cx, cy, r, px, py, projX, projY, z, amp0: Math.cos(theta / 2), amp1: Math.sin(theta / 2) };
  }, [theta]);

  const interferencePaths = useMemo(() => {
    const w = 360;
    const xStart = 20;
    const cy = 152;
    const pts1: string[] = [];
    const pts2: string[] = [];
    const ptsSum: string[] = [];
    const shift = (phaseDeg / 180) * Math.PI * 2;
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = xStart + t * w;
      const w1 = Math.sin(t * Math.PI * 6);
      const w2 = Math.sin(t * Math.PI * 6 + shift);
      const env = Math.sin(t * Math.PI);
      const y1 = cy - 52 + w1 * 22 * (0.4 + 0.6 * env);
      const y2 = cy + 52 + w2 * 22 * (0.4 + 0.6 * env);
      const ySum = cy + (w1 + w2) * 28 * (0.35 + 0.65 * env);
      pts1.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y1.toFixed(1)}`);
      pts2.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y2.toFixed(1)}`);
      ptsSum.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${ySum.toFixed(1)}`);
    }
    return {
      waveA: pts1.join(' '),
      waveB: pts2.join(' '),
      waveSum: ptsSum.join(' '),
      vis: Math.abs(Math.cos(shift / 2)),
    };
  }, [phaseDeg]);

  const eigenPaths = useMemo(() => {
    const xStart = 28;
    const w = 344;
    const cy = 152;
    const modeCount = Math.max(1, Math.min(5, Math.round(phaseDeg / 36) + 1));
    const upper: string[] = [];
    const lower: string[] = [];
    const envelope: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = xStart + t * w;
      const psi = Math.sin(modeCount * Math.PI * t);
      const prob = psi * psi;
      upper.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(cy - psi * 74).toFixed(1)}`);
      lower.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(cy + psi * 74).toFixed(1)}`);
      envelope.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${(cy + 88 - prob * 68).toFixed(1)}`);
    }
    return {
      modeCount,
      psiPath: upper.join(' '),
      psiMirror: lower.join(' '),
      probPath: envelope.join(' '),
    };
  }, [phaseDeg]);

  return (
    <figure className="flex flex-col h-full border border-[#1E2C42] bg-[#0B111C]">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#1E2C42]">
        <div className="flex items-center gap-1" role="tablist" aria-label="Schematic visualization mode">
          {(
            [
              { id: 'bloch', label: 'Bloch' },
              { id: 'interference', label: 'Interference' },
              { id: 'eigenmode', label: 'Eigenmode' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => setMode(tab.id)}
              className={`px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-[#142236] text-[#22D3EE] border border-[#22D3EE]/35'
                  : 'text-[#8E9DB5] hover:text-[#E6ECF5] border border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <span className="font-mono text-[11px] text-[#8E9DB5] tabular-nums whitespace-nowrap shrink-0">
          {mode === 'bloch' && `θ = ${phaseDeg}°`}
          {mode === 'interference' && `Δφ = ${(phaseDeg * 2).toFixed(0)}°`}
          {mode === 'eigenmode' && `n = ${eigenPaths.modeCount}`}
        </span>
      </div>

      <div className="relative flex-1 min-h-[280px] lg:min-h-[320px] flex items-center justify-center scientific-grid-fine p-4 overflow-hidden">
        <svg
          viewBox="0 0 400 304"
          className="w-full h-full max-w-[420px]"
          role="img"
          aria-label={
            mode === 'bloch'
              ? 'Bloch sphere orthographic projection schematic'
              : mode === 'interference'
              ? 'Two-wave phase interference superposition schematic'
              : 'Infinite potential well standing eigenmode schematic'
          }
        >
          {/* Coordinate frame ticks */}
          <line x1="20" y1="286" x2="380" y2="286" stroke="#1E2C42" strokeWidth="1" />
          <line x1="20" y1="18" x2="20" y2="286" stroke="#1E2C42" strokeWidth="1" />

          {mode === 'bloch' && (
            <g>
              {/* Outer sphere circle */}
              <circle cx={blochVector.cx} cy={blochVector.cy} r={blochVector.r} fill="none" stroke="#283A56" strokeWidth="1.2" />
              {/* Equatorial ellipse */}
              <ellipse cx={blochVector.cx} cy={blochVector.cy} rx={blochVector.r} ry="34" fill="none" stroke="#1E2C42" strokeWidth="1" strokeDasharray="3 4" />
              {/* Meridian ellipse */}
              <ellipse cx={blochVector.cx} cy={blochVector.cy} rx="38" ry={blochVector.r} fill="none" stroke="#1E2C42" strokeWidth="1" />
              {/* Principal axes */}
              <line x1={blochVector.cx} y1={blochVector.cy - blochVector.r - 18} x2={blochVector.cx} y2={blochVector.cy + blochVector.r + 18} stroke="#283A56" strokeWidth="1" />
              <line x1={blochVector.cx - blochVector.r - 18} y1={blochVector.cy} x2={blochVector.cx + blochVector.r + 18} y2={blochVector.cy} stroke="#283A56" strokeWidth="1" />
              {/* Axis labels */}
              <text x={blochVector.cx + 8} y={blochVector.cy - blochVector.r - 6} fill="#9FB0C8" fontSize="11" fontFamily="IBM Plex Mono, monospace">|0⟩</text>
              <text x={blochVector.cx + 8} y={blochVector.cy + blochVector.r + 14} fill="#9FB0C8" fontSize="11" fontFamily="IBM Plex Mono, monospace">|1⟩</text>
              <text x={blochVector.cx + blochVector.r + 8} y={blochVector.cy + 4} fill="#6F829E" fontSize="11" fontFamily="IBM Plex Mono, monospace">+y</text>
              <text x={blochVector.cx - blochVector.r - 24} y={blochVector.cy + 4} fill="#6F829E" fontSize="11" fontFamily="IBM Plex Mono, monospace">−y</text>
              {/* Projection drop lines */}
              <line x1={blochVector.px} y1={blochVector.py} x2={blochVector.projX} y2={blochVector.projY} stroke="#14B8A6" strokeWidth="1" strokeDasharray="3 3" strokeOpacity="0.8" />
              <line x1={blochVector.cx} y1={blochVector.cy} x2={blochVector.projX} y2={blochVector.projY} stroke="#14B8A6" strokeWidth="1" strokeOpacity="0.55" />
              {/* State vector */}
              <line x1={blochVector.cx} y1={blochVector.cy} x2={blochVector.px} y2={blochVector.py} stroke="#22D3EE" strokeWidth="2.2" />
              <circle cx={blochVector.px} cy={blochVector.py} r="4.5" fill="#22D3EE" />
              <circle cx={blochVector.projX} cy={blochVector.projY} r="2.5" fill="#14B8A6" />
              <circle cx={blochVector.cx} cy={blochVector.cy} r="2" fill="#E6ECF5" />
              <text x="32" y="34" fill="#9FB0C8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {`|ψ⟩ = ${blochVector.amp0.toFixed(2)}|0⟩ + ${blochVector.amp1.toFixed(2)}e^(iφ)|1⟩`}
              </text>
              <text x="32" y="272" fill="#6F829E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                {`⟨σz⟩ = ${blochVector.z.toFixed(3)}`}
              </text>
            </g>
          )}

          {mode === 'interference' && (
            <g>
              <line x1="20" y1="100" x2="380" y2="100" stroke="#1E2C42" strokeWidth="0.75" strokeDasharray="2 4" />
              <line x1="20" y1="152" x2="380" y2="152" stroke="#283A56" strokeWidth="1" />
              <line x1="20" y1="204" x2="380" y2="204" stroke="#1E2C42" strokeWidth="0.75" strokeDasharray="2 4" />
              <path d={interferencePaths.waveA} fill="none" stroke="#64748B" strokeWidth="1.2" strokeOpacity="0.8" />
              <path d={interferencePaths.waveB} fill="none" stroke="#14B8A6" strokeWidth="1.2" strokeOpacity="0.8" />
              <path d={interferencePaths.waveSum} fill="none" stroke="#22D3EE" strokeWidth="2.1" />
              <text x="32" y="34" fill="#9FB0C8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                ψ(x) = ψ₁(x) + ψ₂(x, Δφ)
              </text>
              <text x="32" y="272" fill="#6F829E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                {`Envelope ratio = ${interferencePaths.vis.toFixed(3)}`}
              </text>
            </g>
          )}

          {mode === 'eigenmode' && (
            <g>
              {/* Potential walls */}
              <line x1="28" y1="54" x2="28" y2="246" stroke="#64748B" strokeWidth="1.6" />
              <line x1="372" y1="54" x2="372" y2="246" stroke="#64748B" strokeWidth="1.6" />
              <line x1="28" y1="152" x2="372" y2="152" stroke="#283A56" strokeWidth="1" />
              <path d={eigenPaths.psiMirror} fill="none" stroke="#14B8A6" strokeWidth="1.1" strokeDasharray="3 4" strokeOpacity="0.65" />
              <path d={eigenPaths.psiPath} fill="none" stroke="#22D3EE" strokeWidth="2.1" />
              <path d={eigenPaths.probPath} fill="none" stroke="#14B8A6" strokeWidth="1.4" strokeOpacity="0.9" />
              <text x="36" y="34" fill="#9FB0C8" fontSize="10.5" fontFamily="IBM Plex Mono, monospace">
                {`ψₙ(x) = √(2/L) sin(${eigenPaths.modeCount}πx/L)`}
              </text>
              <text x="36" y="272" fill="#6F829E" fontSize="10" fontFamily="IBM Plex Mono, monospace">
                {`Eₙ / E₁ = ${eigenPaths.modeCount * eigenPaths.modeCount}.0`}
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="px-4 py-3 border-t border-[#1E2C42] bg-[#080D16] flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <label htmlFor="schematic-param" className="text-[11px] font-mono text-[#8E9DB5] whitespace-nowrap shrink-0">
            {mode === 'bloch' ? 'Polar angle θ' : mode === 'interference' ? 'Phase shift Δφ' : 'Mode index n'}
          </label>
          <input
            id="schematic-param"
            type="range"
            min={mode === 'eigenmode' ? 0 : 0}
            max={180}
            step={mode === 'eigenmode' ? 36 : 2}
            value={phaseDeg}
            onChange={(e) => setPhaseDeg(Number(e.target.value))}
            className="w-full accent-[#22D3EE] h-1 bg-[#1E2C42] cursor-pointer"
          />
        </div>
        {caption && (
          <figcaption className="text-xs leading-relaxed text-[#8E9DB5]">
            {caption}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
