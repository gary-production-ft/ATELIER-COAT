import { useRef, useState, useCallback } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  altBefore?: string;
  altAfter?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
  altBefore = 'Original room before painting',
  altAfter = 'Completed room after professional painting',
  className = '',
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition(Math.round((x / rect.width) * 1000) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = () => {
    isDragging.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(0, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(100, p + 5));
    }
  };

  return (
    <div
      ref={containerRef}
      role="slider"
      tabIndex={0}
      aria-label="Before and after painting comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(position)}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`relative w-full overflow-hidden select-none touch-none cursor-ew-resize rounded-sm border border-[#252725]/15 bg-[#252725] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A65F40] ${className}`}
    >
      {/* After Image (Full Background) */}
      <img
        src={afterImage}
        alt={altAfter}
        loading="lazy"
        draggable={false}
        className="block w-full h-full object-cover pointer-events-none"
      />

      {/* Before Image (Clipped) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={altBefore}
          loading="lazy"
          draggable={false}
          className="block w-full h-full object-cover"
        />
      </div>

      {/* Labels */}
      <span className="absolute top-4 left-4 z-10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#252725]/80 text-[#F1EBDD] backdrop-blur-sm rounded-sm pointer-events-none">
        {beforeLabel}
      </span>
      <span className="absolute top-4 right-4 z-10 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#F1EBDD]/90 text-[#252725] backdrop-blur-sm rounded-sm pointer-events-none">
        {afterLabel}
      </span>

      {/* Divider Line & Handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-[#F1EBDD] shadow-[0_0_12px_rgba(0,0,0,0.45)] pointer-events-none z-20"
        style={{ left: `${position}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-[#F1EBDD] text-[#252725] border border-[#252725]/20 shadow-lg flex items-center justify-center transition-transform duration-150">
          <MoveHorizontal className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
