import type { ReactNode } from 'react';

interface ViSlotProps {
  show: boolean;
  children: ReactNode;
  className?: string;
  inline?: boolean;
}

/**
 * Zero-Layout-Shift translation slot:
 * Always preserves its exact layout geometry right underneath the English text
 * so toggling Vietnamese translations fades cleanly in place with 0px shift.
 */
export function ViSlot({ show, children, className = '', inline = false }: ViSlotProps) {
  const Tag = inline ? 'span' : 'p';
  return (
    <Tag
      aria-hidden={!show}
      className={`transition-opacity duration-200 ${
        show ? 'opacity-100' : 'pointer-events-none select-none opacity-0'
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
