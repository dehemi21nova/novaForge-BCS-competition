import React, { useMemo } from 'react';
import '../styles/AnimatedCity.css';

/* ── Star field generator (stable per mount) ─────────────── */
const useStars = (count) =>
  useMemo(() => {
    const rng = (seed) => {
      let s = seed;
      return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
    };
    const rand = rng(42);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      cx: rand() * 1440,
      cy: rand() * 360,
      r:  rand() < 0.6 ? 0.8 : rand() < 0.85 ? 1.3 : 1.8,
      delay: rand() * 5,
      duration: 2 + rand() * 3,
    }));
  }, [count]);

/* ── Window pattern generator ────────────────────────────── */
const BuildingWindows = ({ bx, by, bw, bh, color, rows = 4, cols = 3, animate }) => {
  const ww = (bw - 8) / cols - 2;
  const wh = 4;
  const windows = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = bx + 4 + c * ((bw - 8) / cols + 0.5);
      const wy = by + 6 + r * 12;
      if (wy + wh < by + bh - 4) {
        windows.push(
          <rect key={`${r}-${c}`} x={wx} y={wy} width={ww} height={wh}
            rx="1" fill={color} fillOpacity={0.6 + Math.random() * 0.4}
            className={animate ? 'window-light' : ''}
          />
        );
      }
    }
  }
  return <>{windows}</>;
};

const AnimatedCity = ({ parallaxX = 0, parallaxY = 0 }) => {
  const stars = useStars(90);

  /* Far buildings — horizon anchored at y=420 */
  const farBuildings = [
    { x: 0,    w: 55,  h: 130 }, { x: 60,   w: 40,  h: 90  },
    { x: 105,  w: 70,  h: 170 }, { x: 180,  w: 50,  h: 110 },
    { x: 235,  w: 65,  h: 155 }, { x: 305,  w: 45,  h: 85  },
    { x: 355,  w: 80,  h: 200 }, { x: 440,  w: 55,  h: 125 },
    { x: 500,  w: 35,  h: 75  }, { x: 540,  w: 75,  h: 185 },
    { x: 620,  w: 45,  h: 100 }, { x: 670,  w: 90,  h: 220 },
    { x: 765,  w: 55,  h: 130 }, { x: 825,  w: 40,  h: 95  },
    { x: 870,  w: 85,  h: 195 }, { x: 960,  w: 60,  h: 145 },
    { x: 1025, w: 45,  h: 105 }, { x: 1075, w: 75,  h: 175 },
    { x: 1155, w: 55,  h: 135 }, { x: 1215, w: 65,  h: 160 },
    { x: 1285, w: 50,  h: 120 }, { x: 1340, w: 80,  h: 190 },
    { x: 1425, w: 55,  h: 145 },
  ];

  /* Mid buildings — anchored at y=440, taller, more detail */
  const midBuildings = [
    { x: -10,  w: 90,  h: 260 }, { x: 90,   w: 75,  h: 210 },
    { x: 170,  w: 110, h: 310 }, { x: 290,  w: 80,  h: 250 },
    { x: 375,  w: 95,  h: 290 }, { x: 475,  w: 60,  h: 175 },
    { x: 540,  w: 130, h: 340 }, { x: 675,  w: 85,  h: 245 },
    { x: 765,  w: 100, h: 300 }, { x: 870,  w: 70,  h: 210 },
    { x: 945,  w: 120, h: 325 }, { x: 1070, w: 85,  h: 265 },
    { x: 1160, w: 110, h: 300 }, { x: 1275, w: 75,  h: 220 },
    { x: 1355, w: 100, h: 280 },
  ];

  /* Near / foreground buildings — anchored at y=480, dark with neon */
  const nearBuildings = [
    { x: -30,  w: 170, h: 480 },
    { x: 150,  w: 120, h: 380 },
    { x: 1200, w: 140, h: 420 },
    { x: 1350, w: 120, h: 360 },
  ];

  const horizonY = 420;

  return (
    <div className="city-scene" aria-hidden="true">
      <svg
        className="city-svg"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Sky gradient */}
          <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#0a0520" />
            <stop offset="25%"  stopColor="#0d1030" />
            <stop offset="55%"  stopColor="#16093d" />
            <stop offset="80%"  stopColor="#0b1535" />
            <stop offset="100%" stopColor="#050a18" />
          </linearGradient>

          {/* Horizon atmospheric glow */}
          <radialGradient id="horizonGlow" cx="50%" cy="100%" r="60%">
            <stop offset="0%"  stopColor="#6b21a8" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#1e0f5c" stopOpacity="0.2" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>

          {/* Road surface gradient */}
          <linearGradient id="roadGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#0c1525" />
            <stop offset="100%" stopColor="#060e1e" />
          </linearGradient>

          {/* Road edge glow */}
          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Strong glow */}
          <filter id="strongGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>

          {/* Vehicle body gradient */}
          <linearGradient id="vehicleBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#1a2a4a" />
            <stop offset="50%"  stopColor="#0d1a30" />
            <stop offset="100%" stopColor="#050d1f" />
          </linearGradient>

          {/* Vehicle glass */}
          <linearGradient id="vehicleGlass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#7dd3fc" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.2" />
          </linearGradient>

          {/* Vehicle underglow */}
          <radialGradient id="vehicleUnderglow" cx="50%" cy="0%" r="80%">
            <stop offset="0%"   stopColor="#00d4ff" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0" />
          </radialGradient>

          {/* Building far glow */}
          <linearGradient id="farBuildingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#1a1045" />
            <stop offset="100%" stopColor="#0f0a2e" />
          </linearGradient>
          <linearGradient id="midBuildingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stopColor="#0e1540" />
            <stop offset="100%" stopColor="#080e28" />
          </linearGradient>

          {/* Neon line gradient */}
          <linearGradient id="neonLeft" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#00d4ff" />
            <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="neonRight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stopColor="#00d4ff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#00d4ff" />
          </linearGradient>

          {/* Drone body */}
          <radialGradient id="droneBody" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#1a2a4a" />
            <stop offset="100%" stopColor="#0a1530" />
          </radialGradient>
        </defs>

        {/* ── 1. Sky background ──────────────────── */}
        <rect x="0" y="0" width="1440" height="700" fill="url(#skyGrad)" />

        {/* ── 2. Stars ───────────────────────────── */}
        <g style={{ transform: `translate(${parallaxX * 8}px, ${parallaxY * 5}px)` }}>
          {stars.map(({ id, cx, cy, r, delay, duration }) => (
            <circle
              key={id}
              cx={cx} cy={cy} r={r}
              fill="#c8d8ff"
              className="city-star"
              style={{
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
              }}
            />
          ))}
        </g>

        {/* ── 3. Atmospheric horizon glow ────────── */}
        <ellipse cx="720" cy={horizonY} rx="600" ry="130"
          fill="url(#horizonGlow)"
          className="horizon-glow"
        />

        {/* ── 4. Far buildings ───────────────────── */}
        <g
          className="layer-far"
          style={{ transform: `translate(${parallaxX * 15}px, ${parallaxY * 8}px)` }}
        >
          {farBuildings.map((b, i) => (
            <g key={i}>
              <rect
                x={b.x} y={horizonY - b.h}
                width={b.w} height={b.h}
                fill="url(#farBuildingGrad)"
                fillOpacity="0.75"
              />
              <BuildingWindows
                bx={b.x} by={horizonY - b.h}
                bw={b.w} bh={b.h}
                color="#2563eb" rows={Math.floor(b.h / 18)} cols={2}
                animate={i % 3 === 0}
              />
            </g>
          ))}
        </g>

        {/* ── 5. Mid buildings ───────────────────── */}
        <g
          className="layer-mid"
          style={{ transform: `translate(${parallaxX * 25}px, ${parallaxY * 14}px)` }}
        >
          {midBuildings.map((b, i) => (
            <g key={i}>
              <rect
                x={b.x} y={horizonY + 20 - b.h}
                width={b.w} height={b.h}
                fill="url(#midBuildingGrad)"
                fillOpacity="0.88"
              />
              {/* Neon vertical edge lines */}
              <line
                x1={b.x} y1={horizonY + 20 - b.h}
                x2={b.x} y2={horizonY + 20}
                stroke="#00d4ff" strokeWidth="0.8" strokeOpacity="0.35"
                className={i % 2 === 0 ? 'neon-line' : ''}
              />
              <line
                x1={b.x + b.w} y1={horizonY + 20 - b.h}
                x2={b.x + b.w} y2={horizonY + 20}
                stroke="#8b5cf6" strokeWidth="0.8" strokeOpacity="0.3"
              />
              <BuildingWindows
                bx={b.x} by={horizonY + 20 - b.h}
                bw={b.w} bh={b.h}
                color="#00d4ff" rows={Math.floor(b.h / 14)} cols={3}
                animate
              />
            </g>
          ))}
        </g>

        {/* ── 6. Near / foreground buildings ─────── */}
        <g
          className="layer-near"
          style={{ transform: `translate(${parallaxX * 40}px, ${parallaxY * 22}px)` }}
        >
          {nearBuildings.map((b, i) => (
            <g key={i}>
              <rect
                x={b.x} y={horizonY + 60 - b.h}
                width={b.w} height={b.h}
                fill="#060c1a" fillOpacity="0.96"
              />
              {/* Strong neon edge */}
              <line
                x1={b.x + b.w * 0.5} y1={horizonY + 60 - b.h}
                x2={b.x + b.w * 0.5} y2={horizonY + 60 - b.h + 50}
                stroke="#00d4ff" strokeWidth="1.5" strokeOpacity="0.6"
                className="neon-line"
              />
              <BuildingWindows
                bx={b.x} by={horizonY + 60 - b.h}
                bw={b.w} bh={b.h}
                color="#00d4ff" rows={Math.floor(b.h / 18)} cols={4}
                animate
              />
            </g>
          ))}
        </g>

        {/* ── 7. Elevated Road ───────────────────── */}
        {/* Road deck — perspective trapezoid */}
        <polygon
          points={`0,700 1440,700 1440,480 950,${horizonY + 10} 490,${horizonY + 10} 0,480`}
          fill="url(#roadGrad)"
        />
        {/* Road surface top highlight */}
        <polygon
          points={`490,${horizonY + 10} 950,${horizonY + 10} 1440,480 0,480`}
          fill="#0a1422" fillOpacity="0.8"
        />
        {/* Left neon edge */}
        <line
          x1="0" y1="480" x2="490" y2={horizonY + 10}
          stroke="#00d4ff" strokeWidth="2" filter="url(#glowFilter)"
          className="road-edge" style={{ stroke: 'url(#neonLeft)' }}
        />
        {/* Right neon edge */}
        <line
          x1="1440" y1="480" x2="950" y2={horizonY + 10}
          stroke="#00d4ff" strokeWidth="2" filter="url(#glowFilter)"
          className="road-edge" style={{ stroke: 'url(#neonRight)' }}
        />
        {/* Road center dashes */}
        <line
          x1="720" y1="700" x2="720" y2={horizonY + 10}
          stroke="#00d4ff" strokeWidth="2" strokeOpacity="0.4"
          strokeDasharray="30 20" className="road-center-dash"
        />
        {/* Speed streaks */}
        {[0, 1, 2, 3].map(i => (
          <line
            key={i}
            x1={350 + i * 120} y1={500 + i * 15}
            x2={180 + i * 120} y2={500 + i * 15}
            stroke="#00d4ff" strokeWidth="1" strokeOpacity="0.3"
            className="speed-streak"
            style={{ animationDelay: `${i * 0.3}s` }}
          />
        ))}

        {/* ── 8. Smart Vehicle ───────────────────── */}
        <g
          className="smart-vehicle"
          style={{ transform: `translate(${parallaxX * 10}px, ${parallaxY * 5}px)` }}
        >
          {/* Underglow halo */}
          <ellipse cx="720" cy="462" rx="160" ry="18"
            fill="url(#vehicleUnderglow)" fillOpacity="0.6"
          />
          {/* Vehicle main body */}
          <ellipse cx="720" cy="447" rx="145" ry="22" fill="url(#vehicleBody)" />
          {/* Body top curve */}
          <path
            d="M 590 447 Q 600 430 680 424 L 760 424 Q 840 430 850 447 Z"
            fill="#122040"
          />
          {/* Glass canopy */}
          <path
            d="M 640 447 Q 648 428 700 422 L 740 422 Q 790 428 800 447 Z"
            fill="url(#vehicleGlass)"
          />
          {/* Canopy shine */}
          <ellipse cx="705" cy="433" rx="22" ry="5" fill="white" fillOpacity="0.12" />
          {/* Neon underline strip */}
          <line x1="590" y1="458" x2="850" y2="458"
            stroke="#00d4ff" strokeWidth="1.5" filter="url(#glowFilter)"
            className="vehicle-neon-strip"
          />
          {/* Side lights */}
          <circle cx="598" cy="447" r="5" fill="#00d4ff" filter="url(#glowFilter)" />
          <circle cx="842" cy="447" r="5" fill="#ff4466" filter="url(#glowFilter)" />
          {/* Wheel arches */}
          <ellipse cx="640" cy="466" rx="28" ry="8" fill="#0a1428" />
          <ellipse cx="800" cy="466" rx="28" ry="8" fill="#0a1428" />
        </g>

        {/* ── 9. Drone ───────────────────────────── */}
        <g className="drone-fly">
          <g className="drone-hover">
            {/* Central body */}
            <rect x="-14" y="-8" width="28" height="16" rx="5" fill="url(#droneBody)" />
            {/* Camera lens */}
            <circle cx="0" cy="4" r="4" fill="#0ea5e9" fillOpacity="0.6" />
            {/* Arms */}
            <line x1="-14" y1="-5" x2="-30" y2="-18" stroke="#1a2a4a" strokeWidth="3" />
            <line x1="14"  y1="-5" x2="30"  y2="-18" stroke="#1a2a4a" strokeWidth="3" />
            <line x1="-14" y1="5"  x2="-30" y2="18"  stroke="#1a2a4a" strokeWidth="3" />
            <line x1="14"  y1="5"  x2="30"  y2="18"  stroke="#1a2a4a" strokeWidth="3" />
            {/* Rotors */}
            {[[-30,-18],[30,-18],[-30,18],[30,18]].map(([cx, cy], i) => (
              <g key={i} style={{ transformOrigin: `${cx}px ${cy}px` }}>
                <circle cx={cx} cy={cy} r="12" fill="none" stroke="#00d4ff"
                  strokeWidth="1.2" strokeOpacity="0.4" className="rotor-spin"
                  style={{ animationDelay: `${i * 0.05}s` }}
                />
                <line x1={cx - 10} y1={cy} x2={cx + 10} y2={cy}
                  stroke="#7dd3fc" strokeWidth="1.5" className="rotor-spin"
                  style={{ animationDelay: `${i * 0.05}s` }}
                />
              </g>
            ))}
            {/* Indicator light */}
            <circle cx="0" cy="-4" r="2.5" fill="#00ff88" className="drone-blink" />
          </g>
        </g>

        {/* ── 10. Particle light orbs ────────────── */}
        {[
          { cx: 200, cy: 300, color: '#00d4ff' },
          { cx: 480, cy: 200, color: '#8b5cf6' },
          { cx: 900, cy: 250, color: '#00d4ff' },
          { cx: 1100, cy: 180, color: '#f59e0b' },
          { cx: 1300, cy: 320, color: '#8b5cf6' },
          { cx: 350, cy: 150, color: '#00ff88' },
        ].map(({ cx, cy, color }, i) => (
          <circle
            key={i}
            cx={cx} cy={cy} r="2.5"
            fill={color} fillOpacity="0.7"
            filter="url(#glowFilter)"
            className="city-particle"
            style={{ animationDelay: `${i * 0.6}s`, animationDuration: `${3 + i * 0.4}s` }}
          />
        ))}
      </svg>
    </div>
  );
};

export default AnimatedCity;
