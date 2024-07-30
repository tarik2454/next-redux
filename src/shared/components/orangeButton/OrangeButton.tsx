'use client';

import { twMerge } from 'tailwind-merge';

type Props = {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  onClick?: (...args: any[]) => any;
  className?: string;
};

const OrangeButton = ({
  children,
  type = 'button',
  onClick,
  className,
}: Props) => {
  return (
    <button
      type={type}
      className={twMerge(
        `flex justify-center items-center px-4 py-2 bg-gradient-94deg text-white text-14x1 font-medium bg-gradient-to-r from-amber-500 to-orange-300 rounded-[20px] shadow transition-all
        hover:from-amber-500 hover:to-amber-500
        active:from-orange-300 active:to-orange-300
        md:text-[16px]`,
        className
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default OrangeButton;
