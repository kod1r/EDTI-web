import React, { useState } from 'react';
import { ProfileInfo } from '../data/proposalData';

interface RadarChartProps {
  profiles: ProfileInfo[];
  scores: Record<string, number>; // profileId -> percentage (0 - 100)
  onSelectProfile?: (profileId: string) => void;
  selectedProfileId?: string;
}

export const RadarChart: React.FC<RadarChartProps> = ({
  profiles,
  scores,
  onSelectProfile,
  selectedProfileId,
}) => {
  const [hoveredProfile, setHoveredProfile] = useState<string | null>(null);

  // Compact, bounded dimensions to prevent labels from overflowing the card container
  const viewBoxWidth = 420;
  const viewBoxHeight = 295;
  const centerX = viewBoxWidth / 2; // 210
  const centerY = 150;
  const radius = 86; // Reduced radius gives generous margin for text on all sides
  const numAxes = profiles.length;

  // Compute angles for each profile spoke (starting at top = -PI/2)
  const angleStep = (Math.PI * 2) / numAxes;

  const getPoint = (index: number, valueRatio: number) => {
    const angle = index * angleStep - Math.PI / 2;
    const r = radius * Math.max(0.08, Math.min(1, valueRatio));
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle),
    };
  };

  // Concentric guideline rings at 20%, 40%, 60%, 80%, 100%
  const levels = [0.2, 0.4, 0.6, 0.8, 1.0];

  // Check if all scores are 0 (clean initial state)
  const isAllZero = profiles.every((p) => !scores[p.id] || scores[p.id] === 0);

  // Polygon points for user scores
  const scorePoints = profiles.map((p, idx) => {
    const scoreVal = scores[p.id] || 0;
    const ratio = scoreVal / 100;
    return getPoint(idx, ratio);
  });

  const polygonPath =
    scorePoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`).join(' ') + ' Z';

  // Format concise labels so they stay 100% inside the card boundaries
  const getRadarLabel = (profile: ProfileInfo) => {
    switch (profile.id) {
      case 'praktisi':
        return `${profile.number}. Praktisi TP`;
      case 'pengajar':
        return `${profile.number}. Calon Pengajar`;
      case 'peneliti':
        return `${profile.number}. Asisten Peneliti`;
      case 'entrepreneur':
        return `${profile.number}. Edutechnopreneur`;
      case 'kurikulum':
        return `${profile.number}. Kurikulum TP`;
      default:
        return `${profile.number}. ${profile.name}`;
    }
  };

  return (
    <div className="relative flex flex-col items-center w-full overflow-hidden">
      <svg
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        className="w-full max-w-[390px] h-auto select-none transition-all duration-300 mx-auto"
      >
        <defs>
          {/* Gentle soothing gradient for polygon fill */}
          <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#818CF8" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.45" />
          </linearGradient>

          {/* Filter for soft glow */}
          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Concentric pentagon rings */}
        {levels.map((level, idx) => {
          const ringPoints = profiles
            .map((_, i) => {
              const pt = getPoint(i, level);
              return `${i === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
            })
            .join(' ') + ' Z';

          return (
            <g key={level}>
              <path
                d={ringPoints}
                fill={idx === levels.length - 1 ? '#FAF8F5' : 'none'}
                stroke="#E2DFD8"
                strokeWidth={idx === levels.length - 1 ? '1.8' : '1'}
                strokeDasharray={idx < levels.length - 1 ? '3 3' : undefined}
              />
              {/* Reference scale text along vertical top axis */}
              <text
                x={centerX + 5}
                y={centerY - radius * level + 3}
                fill="#94A3B8"
                fontSize="9"
                className="font-mono"
              >
                {Math.round(level * 100)}%
              </text>
            </g>
          );
        })}

        {/* Spoke Axis Lines */}
        {profiles.map((profile, i) => {
          const endPoint = getPoint(i, 1.0);
          const isSelected = selectedProfileId === profile.id || hoveredProfile === profile.id;

          return (
            <line
              key={profile.id}
              x1={centerX}
              y1={centerY}
              x2={endPoint.x}
              y2={endPoint.y}
              stroke={isSelected ? profile.color.accent : '#D8D4CA'}
              strokeWidth={isSelected ? '2' : '1.2'}
              strokeDasharray={isSelected ? undefined : '2 2'}
              className="transition-colors duration-200"
            />
          );
        })}

        {/* Dynamic User Score Polygon */}
        {!isAllZero ? (
          <path
            d={polygonPath}
            fill="url(#radarGradient)"
            stroke="#4F46E5"
            strokeWidth="2.5"
            strokeLinejoin="round"
            className="transition-all duration-500 ease-out"
            filter="url(#softGlow)"
          />
        ) : (
          <circle
            cx={centerX}
            cy={centerY}
            r="6"
            fill="#E2E8F0"
            stroke="#94A3B8"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
        )}

        {/* Interactive Data Point Nodes & Spoke Labels */}
        {profiles.map((profile, i) => {
          const pt = scorePoints[i];
          const score = scores[profile.id] || 0;
          const isHovered = hoveredProfile === profile.id;
          const isSelected = selectedProfileId === profile.id;

          // Compute outer label position with bounded margin
          const angle = i * angleStep - Math.PI / 2;
          const labelDist = radius + 15;
          const labelX = centerX + labelDist * Math.cos(angle);
          const labelY = centerY + labelDist * Math.sin(angle);

          // Alignment adjustments based on horizontal position
          let textAnchor: 'middle' | 'start' | 'end' = 'middle';
          if (Math.cos(angle) > 0.25) textAnchor = 'start';
          if (Math.cos(angle) < -0.25) textAnchor = 'end';

          return (
            <g
              key={profile.id}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredProfile(profile.id)}
              onMouseLeave={() => setHoveredProfile(null)}
              onClick={() => onSelectProfile?.(profile.id)}
            >
              {/* Outer halo on hover */}
              {(isHovered || isSelected) && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="10"
                  fill={profile.color.accent}
                  opacity="0.25"
                  className="animate-pulse"
                />
              )}

              {/* Data Node Point */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered || isSelected ? 5.5 : 4}
                fill="#FFFFFF"
                stroke={profile.color.accent}
                strokeWidth={isHovered || isSelected ? '3' : '2'}
                className="transition-all duration-200"
              />

              {/* Spoke Label Text - Strictly kept inside SVG bounding box */}
              <g transform={`translate(${labelX}, ${labelY})`}>
                <text
                  x={0}
                  y={0}
                  textAnchor={textAnchor}
                  fill={isHovered || isSelected ? '#0F172A' : '#334155'}
                  fontSize="10.5"
                  fontWeight={isHovered || isSelected ? '700' : '600'}
                  className="font-sans"
                >
                  {getRadarLabel(profile)}
                </text>
                <text
                  x={0}
                  y={12}
                  textAnchor={textAnchor}
                  fill={profile.color.accent}
                  fontSize="10"
                  fontWeight="700"
                  className="font-mono tabular-nums"
                >
                  {score.toFixed(1)}%
                </text>
              </g>
            </g>
          );
        })}
      </svg>

      {/* Floating Tooltip Pill below Radar when hovered */}
      <div className="h-9 mt-0.5 flex items-center justify-center">
        {hoveredProfile ? (
          (() => {
            const prof = profiles.find((p) => p.id === hoveredProfile);
            const score = scores[hoveredProfile] || 0;
            let status = 'Belum Mengisi Asesmen';
            if (score > 0) {
              if (score >= 81) status = 'Sangat Layak / Sangat Siap';
              else if (score >= 61) status = 'Layak / Baik';
              else if (score >= 41) status = 'Cukup Layak / Cukup';
              else if (score >= 21) status = 'Kurang Layak';
              else status = 'Sangat Kurang';
            }

            return (
              <div className="flex items-center gap-2 text-xs text-slate-700 bg-white border border-slate-200/80 px-3.5 py-1 rounded-full shadow-xs">
                <span className="font-semibold text-slate-900">{prof?.name}:</span>
                <span className="font-mono font-bold text-indigo-600">{score.toFixed(1)}%</span>
                <span className="text-slate-300">·</span>
                <span className="text-slate-500">{status}</span>
              </div>
            );
          })()
        ) : (
          <span className="text-xs text-slate-500 font-doodle text-xs tracking-wide">
            ✦ Sentuh atau arahkan kursor ke tiap sumbu untuk melihat detail lengkap
          </span>
        )}
      </div>
    </div>
  );
};
