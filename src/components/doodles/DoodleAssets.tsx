import React from 'react';

/**
 * Handcrafted SVG Doodle Assets for EDTI
 * Designed with organic, hand-drawn wobbly strokes and soothing soft colors
 * to provide a trendy, playful Dribbble aesthetic with motion graphics feel.
 */

interface DoodleProps {
  className?: string;
  color?: string;
  size?: number;
}

// Lightbulb doodle with ideas radiating
export const DoodleLightbulb: React.FC<DoodleProps> = ({
  className = '',
  color = '#F59E0B',
  size = 48,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Glow rays */}
    <path d="M32 4V10" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 1" />
    <path d="M12 16L17 20" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M52 16L47 20" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M6 34H12" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M52 34H58" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
    {/* Bulb body with gentle wobble */}
    <path
      d="M20 34C18 27.5 21 18 32 18C43 18 46 27.5 44 34C42.8 38 39 40.5 38 45H26C25 40.5 21.2 38 20 34Z"
      fill="#FEF3C7"
      stroke="#334155"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Filament */}
    <path
      d="M28 29C29.5 26.5 31 26 32 28.5C33 26 34.5 26.5 36 29"
      stroke="#D97706"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path d="M29 36H35" stroke="#D97706" strokeWidth="2" strokeLinecap="round" />
    {/* Base screw */}
    <path d="M27 49H37" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M28 53H36" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M30 57H34" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Paper plane soaring with dashed curved trail
export const DoodlePaperPlane: React.FC<DoodleProps> = ({
  className = '',
  color = '#3B82F6',
  size = 56,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 72 72"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Looping dashed flight path */}
    <path
      d="M10 60C14 45 28 42 26 52C24 60 14 58 18 45C22 32 38 34 50 24"
      stroke="#94A3B8"
      strokeWidth="2"
      strokeDasharray="3 4"
      strokeLinecap="round"
    />
    {/* Airplane body */}
    <g transform="translate(36, 12) rotate(15)">
      <path
        d="M28 2L2 14L10 28L16 18L28 2Z"
        fill="#EFF6FF"
        stroke="#1E293B"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M28 2L10 28L15 20L28 2Z"
        fill="#DBEAFE"
        stroke="#1E293B"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M15 20L20 25L22 17" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    </g>
  </svg>
);

// Rocket launching doodle
export const DoodleRocket: React.FC<DoodleProps> = ({
  className = '',
  color = '#F97316',
  size = 52,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Exhaust flame */}
    <path
      d="M32 46C29 52 32 58 32 60C32 58 35 52 32 46Z"
      fill="#FDBA74"
      stroke="#EA580C"
      strokeWidth="2"
    />
    {/* Left fin */}
    <path
      d="M22 36C18 38 16 44 17 48C21 47 25 44 26 42"
      fill="#FED7AA"
      stroke="#334155"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Right fin */}
    <path
      d="M42 36C46 38 48 44 47 48C43 47 39 44 38 42"
      fill="#FED7AA"
      stroke="#334155"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Rocket body */}
    <path
      d="M32 8C26 16 24 28 25 44C29 45 35 45 39 44C40 28 38 16 32 8Z"
      fill="#FFFFFF"
      stroke="#334155"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Porthole window */}
    <circle cx="32" cy="24" r="5" fill="#BFDBFE" stroke="#334155" strokeWidth="2" />
    {/* Nose cone tip */}
    <path
      d="M32 8C29.5 12 28 16 27.5 18H36.5C36 16 34.5 12 32 8Z"
      fill="#F97316"
      stroke="#334155"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

// Academic Mortarboard / Graduation Cap
export const DoodleMortarboard: React.FC<DoodleProps> = ({
  className = '',
  color = '#6366F1',
  size = 50,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Diamond cap top */}
    <path
      d="M32 14L54 23L32 32L10 23L32 14Z"
      fill="#EEF2FF"
      stroke="#334155"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Cap skull band */}
    <path
      d="M18 27V36C18 42 46 42 46 36V27"
      fill="#E0E7FF"
      stroke="#334155"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Tassel cord & knot */}
    <circle cx="32" cy="23" r="2" fill="#F59E0B" />
    <path
      d="M32 23C42 24 48 30 48 38"
      stroke="#D97706"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M46 38L50 44H46L48 38Z"
      fill="#F59E0B"
      stroke="#D97706"
      strokeWidth="1.5"
    />
  </svg>
);

// Pencil with cute doodle swirl
export const DoodlePencil: React.FC<DoodleProps> = ({
  className = '',
  color = '#10B981',
  size = 46,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <g transform="rotate(42 32 32)">
      {/* Body */}
      <rect
        x="26"
        y="14"
        width="12"
        height="32"
        rx="2"
        fill="#FEF08A"
        stroke="#334155"
        strokeWidth="2.2"
      />
      {/* Wood cone & graphite */}
      <path
        d="M26 46L32 58L38 46H26Z"
        fill="#FED7AA"
        stroke="#334155"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M30 54L32 58L34 54H30Z" fill="#334155" />
      {/* Eraser */}
      <rect
        x="26"
        y="8"
        width="12"
        height="6"
        rx="2"
        fill="#FDA4AF"
        stroke="#334155"
        strokeWidth="2"
      />
    </g>
    {/* Scribble trail */}
    <path
      d="M10 52C16 56 18 46 24 50C28 53 32 48 36 52"
      stroke="#94A3B8"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

// Sparkle Star doodle
export const DoodleSparkle: React.FC<{ className?: string; color?: string; size?: number }> = ({
  className = '',
  color = '#F59E0B',
  size = 28,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <path
      d="M16 2C16 9 23 16 30 16C23 16 16 23 16 30C16 23 9 16 2 16C9 16 16 9 16 2Z"
      fill={color}
      stroke="#334155"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  </svg>
);

// Curly pointer arrow with playful loop
export const DoodleCurlyArrow: React.FC<{
  className?: string;
  flip?: boolean;
  color?: string;
  size?: number;
}> = ({ className = '', flip = false, color = '#475569', size = 64 }) => (
  <svg
    width={size}
    height={size * 0.75}
    viewBox="0 0 80 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} ${flip ? '-scale-x-100' : ''}`}
  >
    <path
      d="M10 18C25 8 50 12 44 32C40 44 26 40 32 26C38 12 65 24 72 44"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Arrow head */}
    <path
      d="M60 45L72 44L70 32"
      stroke={color}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Hand-drawn double wavy underline
export const DoodleScribbleUnderline: React.FC<{ className?: string; color?: string }> = ({
  className = '',
  color = '#F59E0B',
}) => (
  <svg
    viewBox="0 0 240 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    preserveAspectRatio="none"
  >
    <path
      d="M4 12C35 4 80 18 120 10C160 2 205 14 236 8"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M12 16C45 10 90 20 130 14C170 8 205 17 228 14"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      opacity="0.75"
    />
  </svg>
);

// Hand-drawn compass tool for curriculum / analysis
export const DoodleCompass: React.FC<DoodleProps> = ({
  className = '',
  color = '#8B5CF6',
  size = 48,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    {/* Hinge top */}
    <circle cx="32" cy="14" r="5" fill="#DDD6FE" stroke="#334155" strokeWidth="2.2" />
    <circle cx="32" cy="14" r="2" fill="#7C3AED" />
    {/* Left arm */}
    <path d="M29 18L18 52" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    {/* Right arm */}
    <path d="M35 18L46 52" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
    {/* Cross-strut */}
    <path d="M22 34C28 32 36 32 42 34" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" />
    {/* Needle point */}
    <circle cx="18" cy="53" r="1.5" fill="#334155" />
    {/* Pencil tip right */}
    <path d="M44 50L46 56L48 50Z" fill="#F59E0B" stroke="#334155" strokeWidth="1.5" />
    {/* Arc mark */}
    <path
      d="M16 56C24 60 40 60 48 56"
      stroke="#94A3B8"
      strokeWidth="1.8"
      strokeDasharray="2 3"
      strokeLinecap="round"
    />
  </svg>
);

// Magnifier for researcher / analyst
export const DoodleMagnifier: React.FC<DoodleProps> = ({
  className = '',
  color = '#10B981',
  size = 46,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <circle
      cx="26"
      cy="26"
      r="16"
      fill="#DCFCE7"
      stroke="#334155"
      strokeWidth="2.6"
    />
    <path
      d="M37 37L54 54"
      stroke="#334155"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      d="M42 42L51 51"
      stroke="#A7F3D0"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {/* Reflection glare inside lens */}
    <path
      d="M19 18C22 14 28 14 31 16"
      stroke="#FFFFFF"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
  </svg>
);

// Interactive Floating Doodle Layer Component (Soothing, Minimalist Ambient Layer)
export const FloatingDoodleCanvas: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top Left Floating Lightbulb */}
      <div className="absolute top-16 left-6 md:left-14 animate-float-gentle opacity-30">
        <DoodleLightbulb size={46} />
      </div>

      {/* Top Right Soaring Paper Plane */}
      <div className="absolute top-20 right-6 md:right-16 animate-float-drift opacity-30">
        <DoodlePaperPlane size={50} />
      </div>

      {/* Mid Left Pencil Doodle */}
      <div className="absolute top-[48%] left-4 md:left-10 animate-float-reverse opacity-25 hidden sm:block">
        <DoodlePencil size={38} />
      </div>

      {/* Mid Right Rocket launching */}
      <div className="absolute top-[44%] right-6 md:right-12 animate-float-gentle opacity-25 hidden sm:block">
        <DoodleRocket size={42} />
      </div>

      {/* Floating Sparkles around hero */}
      <div className="absolute top-36 left-1/4 animate-pulse-soft opacity-35 hidden md:block">
        <DoodleSparkle size={20} color="#F59E0B" />
      </div>
      <div className="absolute top-28 right-1/4 animate-pulse-soft opacity-30 hidden md:block" style={{ animationDelay: '1.2s' }}>
        <DoodleSparkle size={18} color="#3B82F6" />
      </div>
    </div>
  );
};
