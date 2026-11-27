import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  afterFilterStyle?: string;
  afterTintColor?: string;
  afterTintOpacity?: number;
  aspectClass?: string;
}

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Reference Space',
  afterLabel = 'SIRA AI Concept',
  afterFilterStyle,
  afterTintColor,
  afterTintOpacity = 0,
  aspectClass = 'aspect-[4/3]',
}: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(54);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(Math.round(percentage * 10) / 10);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`group relative w-full ${aspectClass} cursor-ew-resize select-none overflow-hidden bg-[#222222] touch-none`}
      role="slider"
      aria-label="Before and after interior comparison slider"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(sliderPos)}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') setSliderPos((p) => Math.max(0, p - 4));
        if (e.key === 'ArrowRight') setSliderPos((p) => Math.min(100, p + 4));
      }}
    >
      {/* After Image (Full Base Layer) */}
      <img
        src={afterImage}
        alt={afterLabel}
        draggable={false}
        style={afterFilterStyle ? { filter: afterFilterStyle } : undefined}
        className="absolute inset-0 h-full w-full object-cover"
      />
      {afterTintColor && afterTintOpacity > 0 && (
        <div
          className="pointer-events-none absolute inset-0 mix-blend-multiply"
          style={{ backgroundColor: afterTintColor, opacity: afterTintOpacity }}
        />
      )}

      {/* Before Image (Clipped Layer) */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          draggable={false}
          className="h-full w-full object-cover"
        />
      </div>

      {/* Labels */}
      <div className="pointer-events-none absolute top-3 left-3 z-10 max-w-[44%] bg-[#222222]/80 px-2.5 py-1 backdrop-blur-sm sm:top-4 sm:left-4 sm:px-3 sm:py-1.5">
        <span className="font-nav block truncate text-[9px] font-medium uppercase tracking-[0.16em] text-white sm:text-[10px] sm:tracking-[0.2em]">
          {beforeLabel}
        </span>
      </div>
      <div className="pointer-events-none absolute top-3 right-3 z-10 max-w-[44%] bg-[#F7F5F0]/90 px-2.5 py-1 backdrop-blur-sm sm:top-4 sm:right-4 sm:px-3 sm:py-1.5">
        <span className="font-nav block truncate text-[9px] font-semibold uppercase tracking-[0.16em] text-[#222222] sm:text-[10px] sm:tracking-[0.2em]">
          {afterLabel}
        </span>
      </div>

      {/* Divider Line & Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 z-20 w-[1.5px] bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.4)]"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#B69A70] bg-[#222222]/90 text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
          <MoveHorizontal className="h-4 w-4 text-[#D8C8B5]" />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 bg-[#222222]/65 px-3 py-1 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
        <span className="font-nav text-[10px] uppercase tracking-[0.18em] text-[#F7F5F0]">
          Drag to Compare
        </span>
      </div>
    </div>
  );
}
