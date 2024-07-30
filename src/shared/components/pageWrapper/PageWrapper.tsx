import { ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

export default function PageWrapper({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={twMerge(``, className)}>{children}</div>;
}
