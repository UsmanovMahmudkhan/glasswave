import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

interface GlassIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
  children: ReactNode;
}

export const GlassIconButton = ({ active, className, children, ...props }: GlassIconButtonProps) => (
  <button className={clsx('glass-icon-button', active && 'glass-icon-button-active', className)} type="button" {...props}>
    {children}
  </button>
);
