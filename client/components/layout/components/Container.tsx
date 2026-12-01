type Props = {
  className?: string;
  children: React.ReactNode;
};

export function Container({ className = "", children }: Props) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
