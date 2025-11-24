﻿"use client"

import React from "react"

type Props = { progress: number }

export default function ScrollBottleAnimation({ progress }: Props) {
  const valid = Math.max(0, Math.min(progress, 100))
  const stage = Math.min(2, Math.floor(valid / 34))
  const stageProgress = Math.max(0, Math.min(1, (valid - stage * 34) / 34))

  const BottleSVG: React.FC<{ style?: React.CSSProperties; className?: string }> = ({ style = {}, className = "" }) => (
    <svg viewBox="0 0 100 150" className={`w-28 h-40 ${className}`} style={style} aria-hidden>
      <defs>
        <linearGradient id="bFill" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#E8F6FF" />
          <stop offset="100%" stopColor="#D0EEF9" />
        </linearGradient>
      </defs>
      <rect x="42" y="6" width="16" height="10" fill="#777" rx="2" />
      <path d="M 43 16 L 37 30 L 63 30 L 57 16 Z" fill="#F7FBFF" />
      <ellipse cx="50" cy="36" rx="22" ry="6" fill="#F7FBFF" />
      <path d="M 28 36 Q 25 64 28 90 L 72 90 Q 75 64 72 36 Z" fill="url(#bFill)" stroke="#CFEFFB" strokeWidth="0.6" />
      <path d="M 32 72 Q 30 84 32 88 L 68 88 Q 70 84 68 72 Z" fill="#A6E0FF" opacity="0.9" />
    </svg>
  )

  // Stage-specific bottle styles (we'll expand scenes incrementally)
  const baseStyle: React.CSSProperties = { transition: "transform 700ms cubic-bezier(.2,.9,.2,1), opacity 400ms ease", transformOrigin: "50% 40%" }
  const drinkingStyle: React.CSSProperties = { ...baseStyle, transform: `translateY(${(-6 * stageProgress).toFixed(2)}px) rotate(${(-20 + stageProgress * 40).toFixed(1)}deg)` }

  // Scene: Drinking (first incremental re-add)
  const SceneDrinking: React.FC = () => (
    <div className="flex flex-col items-center">
      <div className="relative -top-2">
        <svg viewBox="0 0 120 120" className="w-36 h-36" aria-hidden>
          <circle cx="30" cy="18" r="8" fill="#F5D4B3" />
          <rect x="22" y="28" width="16" height="30" rx="4" fill="#6B7280" />
          <path d="M38 40 L60 36 L74 48" stroke="#6B7280" strokeWidth={3} strokeLinecap="round" />
        </svg>
        <div className="absolute left-8 top-6" style={{ pointerEvents: "none" }}>
          <BottleSVG style={drinkingStyle} />
        </div>
      </div>
      <div className="mt-2 text-xs text-muted">Drinking & flip</div>
    </div>
  )

  // Stage 1 and 2 styles
  const trashStyle: React.CSSProperties = {
    ...baseStyle,
    transform: `translateY(${(stageProgress * 48).toFixed(1)}px) rotate(${(stageProgress * 720).toFixed(0)}deg)`,
    opacity: 1 - stageProgress * 0.25,
  }

  const recycleStyle: React.CSSProperties = {
    ...baseStyle,
    transform: `translateY(${(6 * Math.sin(stageProgress * Math.PI)).toFixed(2)}px) rotate(${(stageProgress * 360).toFixed(0)}deg)`,
  }

  // Scene: Trash (bottle falling into a trash bag)
  const SceneTrash: React.FC = () => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg viewBox="0 0 120 120" className="w-36 h-36" aria-hidden>
          <path d="M60 10 C70 12 80 20 76 40 C84 46 92 62 86 82 C78 106 42 106 34 82 C28 62 36 46 44 40 C40 20 50 12 60 10 Z" fill="#1F2937" opacity="0.95" />
          <ellipse cx="60" cy="86" rx="28" ry="6" fill="#111827" opacity="0.6" />
        </svg>
        <div className="absolute left-12 top-4" style={{ pointerEvents: "none" }}>
          <BottleSVG style={trashStyle} />
        </div>
      </div>
      <div className="mt-2 text-xs text-muted">Dropped into trash</div>
    </div>
  )

  // Scene: Recycling (conveyor + plant backdrop)
  const SceneRecycle: React.FC = () => (
    <div className="flex flex-col items-center">
      <div className="relative">
        <svg viewBox="0 0 200 120" className="w-44 h-36" aria-hidden>
          <rect x="0" y="72" width="200" height="18" fill="#374151" rx="3" />
          <rect x="0" y="90" width="200" height="6" fill="#111827" rx="3" />
          <rect x="18" y="76" width="40" height="6" fill="#6B7280" rx="2" />
          <rect x="70" y="76" width="40" height="6" fill="#6B7280" rx="2" />
          <rect x="122" y="76" width="40" height="6" fill="#6B7280" rx="2" />
          <rect x="150" y="10" width="36" height="56" fill="#064E3B" rx="3" />
          <rect x="156" y="6" width="24" height="8" fill="#065F46" rx="2" />
        </svg>
        <div className="absolute left-6 top-6" style={{ pointerEvents: "none" }}>
          <BottleSVG style={recycleStyle} />
        </div>
      </div>
      <div className="mt-2 text-xs text-muted">Recycling plant</div>
    </div>
  )

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 pointer-events-none hidden lg:block z-40" aria-hidden>
      <div className="flex flex-col items-center gap-4">
        <div className="transition-all duration-300">
          {stage === 0 && <SceneDrinking />}
          {stage === 1 && <SceneTrash />}
          {stage === 2 && <SceneRecycle />}
        </div>

        <div className="flex gap-2 mt-4">
          {[0, 1, 2].map((d) => (
            <div key={d} className={`w-2 h-2 rounded-full transition-all duration-300 ${d <= stage ? "bg-primary" : "bg-muted"}`} />
          ))}
        </div>
      </div>

      <style>{`.text-muted { color: var(--muted-foreground, #6b7280); }`}</style>
    </div>
  )
}
