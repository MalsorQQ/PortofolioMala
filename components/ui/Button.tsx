import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode
} from "react";

import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type SharedProps = {
  children: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
};

type AnchorProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

function getButtonClasses(
  variant: ButtonVariant,
  size: ButtonSize,
  className?: string
) {
  return cn(
    "button",
    `button--${variant}`,
    `button--${size}`,
    className
  );
}

export function Button(props: AnchorProps | NativeProps) {
  const {
    children,
    className,
    size = "md",
    variant = "primary",
    ...rest
  } = props;

  if ("href" in props && props.href) {
    const href = props.href;
    const { href: _href, ...anchorProps } = rest as AnchorHTMLAttributes<HTMLAnchorElement> & {
      href?: string;
    };
    const isExternal = /^https?:\/\//.test(href);

    return (
      <a
        className={getButtonClasses(variant, size, className)}
        href={href}
        rel={isExternal ? "noreferrer" : undefined}
        target={isExternal ? "_blank" : undefined}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      className={getButtonClasses(variant, size, className)}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
