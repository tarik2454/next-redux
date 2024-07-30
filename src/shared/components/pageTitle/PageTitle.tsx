import { twMerge } from 'tailwind-merge';

type PageTitleProps = { name: string; className?: string };

export default function PageTitle({ name, className }: PageTitleProps) {
  return (
    <h1
      className={twMerge(
        `mb-4 text-[32px] text-[#1f1f1f] xl:mb-8 xl:text-[41px]`,
        className
      )}
    >
      {name}
    </h1>
  );
}
