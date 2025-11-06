import { PropsWithChildren } from "react";

export const Button = ({
  children,
  ...rest
}: PropsWithChildren<React.ButtonHTMLAttributes<HTMLButtonElement>>) => {
  return (
    <button className="border px-2" {...rest}>
      {children}
    </button>
  );
};
