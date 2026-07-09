'use client';

import { useId, useState } from 'react';

export function LoHint({
  value,
  children,
  className
}: {
  value: string;
  children: React.ReactNode;
  className?: string;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <div
        className="relative"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
      >
        {children}
        <div
          id={id}
          className={
            'pointer-events-none absolute left-0 top-full z-10 mt-1 w-max max-w-[260px] rounded-lg border border-brand-500/20 bg-white/60 px-3 py-2 text-xs text-slate-700 shadow-sm backdrop-blur transition ' +
            (open ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1')
          }
          style={{ userSelect: 'none' }}
        >
          <div className="font-semibold text-brand-700">lo</div>
          <div className="mt-0.5">{value}</div>
        </div>
      </div>
    </div>
  );
}

