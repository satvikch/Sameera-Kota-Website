import React, { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../ui/cn';

interface DisclosureProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
  titleClassName?: string;
}

export const Disclosure: React.FC<DisclosureProps> = ({ title, children, defaultOpen = false, titleClassName }) => {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div className="border-t border-line">
      <h3>
        <button
          type="button"
          id={`${id}-t`}
          aria-expanded={open}
          aria-controls={`${id}-p`}
          onClick={() => setOpen((v) => !v)}
          className={cn('flex w-full items-start justify-between gap-6 py-5 text-left text-lg font-medium', titleClassName)}
        >
          <span>{title}</span>
          <Plus
            size={20}
            strokeWidth={1.5}
            aria-hidden="true"
            className={cn('mt-1 shrink-0 text-deep transition-transform duration-200 ease-out', open && 'rotate-45')}
          />
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-t`} className="k-disc" data-open={open}>
        <div><div className="max-w-[62ch] pb-6 text-soft">{children}</div></div>
      </div>
    </div>
  );
};
