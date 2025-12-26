import React from 'react'

export default function AnimatedGears({ className = '', onClick }){
  return (
    <div className={`animated-gears ${className}`} onClick={onClick} role="img" aria-hidden="true" title="Mécanique animée">
      <svg width="64" height="48" viewBox="0 0 120 88" xmlns="http://www.w3.org/2000/svg">
        {/* connectors */}
        <line x1="24" y1="44" x2="56" y2="44" className="connector" strokeWidth="3" strokeLinecap="round" />
        <line x1="80" y1="44" x2="104" y2="44" className="connector" strokeWidth="3" strokeLinecap="round" />

        {/* large gear */}
        <g className="gear gear-large" transform="translate(24,44)">
          <circle r="18" cx="0" cy="0" className="gear-body" />
          <circle r="6" cx="0" cy="0" className="gear-hole" />
          <g className="teeth">
            <rect x="-2" y="-28" width="4" height="8" rx="1" />
            <rect x="20" y="-2" width="8" height="4" rx="1" transform="rotate(90 24 0)" />
            <rect x="-2" y="20" width="4" height="8" rx="1" transform="rotate(180 0 24)" />
            <rect x="-28" y="-2" width="8" height="4" rx="1" transform="rotate(270 -24 0)" />
          </g>
        </g>

        {/* medium gear */}
        <g className="gear gear-medium" transform="translate(64,44)">
          <circle r="12" cx="0" cy="0" className="gear-body" />
          <circle r="4" cx="0" cy="0" className="gear-hole" />
          <g className="teeth">
            <rect x="-1.4" y="-18" width="2.8" height="6" rx="1" />
            <rect x="14" y="-1.4" width="6" height="2.8" rx="1" transform="rotate(90 17 0)" />
            <rect x="-1.4" y="14" width="2.8" height="6" rx="1" transform="rotate(180 0 17)" />
            <rect x="-18" y="-1.4" width="6" height="2.8" rx="1" transform="rotate(270 -17 0)" />
          </g>
        </g>

        {/* small gear */}
        <g className="gear gear-small" transform="translate(104,44)">
          <circle r="8" cx="0" cy="0" className="gear-body" />
          <circle r="3" cx="0" cy="0" className="gear-hole" />
          <g className="teeth">
            <rect x="-1" y="-12" width="2" height="4" rx="1" />
            <rect x="10" y="-1" width="4" height="2" rx="1" transform="rotate(90 12 0)" />
            <rect x="-1" y="10" width="2" height="4" rx="1" transform="rotate(180 0 12)" />
            <rect x="-12" y="-1" width="4" height="2" rx="1" transform="rotate(270 -12 0)" />
          </g>
        </g>
      </svg>
    </div>
  )
}
