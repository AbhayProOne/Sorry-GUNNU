import type { CSSProperties } from 'react';

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  driftRot: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: '6%', size: 12, duration: '18s', delay: '-2s', driftX: '36px', driftRot: '210deg' },
  { id: 2, left: '16%', size: 9, duration: '21s', delay: '-9s', driftX: '-28px', driftRot: '-180deg' },
  { id: 3, left: '28%', size: 13, duration: '16s', delay: '-5s', driftX: '44px', driftRot: '260deg' },
  { id: 4, left: '42%', size: 10, duration: '22s', delay: '-14s', driftX: '-34px', driftRot: '-220deg' },
  { id: 5, left: '57%', size: 11, duration: '19s', delay: '-7s', driftX: '30px', driftRot: '190deg' },
  { id: 6, left: '71%', size: 13, duration: '17s', delay: '-11s', driftX: '-42px', driftRot: '-250deg' },
  { id: 7, left: '84%', size: 10, duration: '20s', delay: '-4s', driftX: '28px', driftRot: '220deg' },
  { id: 8, left: '93%', size: 12, duration: '23s', delay: '-15s', driftX: '-30px', driftRot: '-190deg' },
];

export function FloatingPetals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((petal) => {
        const style: CSSProperties = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${Math.round(petal.size * 1.3)}px`,
          '--drift-duration': petal.duration,
          '--drift-delay': petal.delay,
          '--drift-x': petal.driftX,
          '--drift-rot': petal.driftRot,
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            style={style}
            className="animate-petal-drift absolute -top-6 rounded-tl-[75%] rounded-br-[75%] rounded-tr-[18%] rounded-bl-[18%] bg-gradient-to-br from-[#E9A6B4]/45 to-[#C75B7A]/25"
          />
        );
      })}
    </div>
  );
}
