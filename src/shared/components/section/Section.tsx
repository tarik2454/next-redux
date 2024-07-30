import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export default function Section({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <section className={twMerge(``, className)}>{children}</section>;
}
