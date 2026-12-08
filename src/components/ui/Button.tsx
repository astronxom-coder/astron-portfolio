import { useRef, type MouseEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useReducedMotion } from '@/hooks/useReducedMotion';

type ButtonVariant = 'primary' | 'lime' | 'dark' | 'outline' | 'outline-light' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface SharedButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  magnetic?: boolean;
  className?: string;
  cursorLabel?: string;
}

type LinkButtonProps = SharedButtonProps & {
  as: 'link';
  to: string;
  onClick?: () => void;
};

type AnchorButtonProps = SharedButtonProps & {
  as: 'a';
  href: string;
  target?: string;
  rel?: string;
  download?: boolean;
  onClick?: () => void;
};

type NativeButtonProps = SharedButtonProps & {
  as?: 'button';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps;

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'bg-coral text-plum font-semibold border border-coral hover:bg-coral-hover hover:border-coral-hover hover:text-white',
  lime: 'bg-lime text-plum font-semibold border border-lime hover:bg-coral hover:border-coral hover:text-white',
  dark: 'bg-plum text-canvas border border-plum hover:bg-plum-soft',
  outline:
    'bg-transparent text-plum border border-plum/30 hover:border-plum hover:bg-plum hover:text-canvas',
  'outline-light':
    'bg-transparent text-canvas border border-canvas/30 hover:border-lime hover:bg-lime hover:text-plum',
  ghost: 'bg-transparent text-plum border border-transparent hover:bg-plum/5',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-wide',
  md: 'px-6 py-3 text-sm tracking-tight',
  lg: 'px-7 py-4 text-sm sm:text-base tracking-tight',
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    magnetic = true,
    className = '',
    cursorLabel,
  } = props;

  const wrapperRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (event: MouseEvent<HTMLSpanElement>) => {
    if (!magnetic || reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const node = wrapperRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left - rect.width / 2) * 0.16;
    const offsetY = (event.clientY - rect.top - rect.height / 2) * 0.2;
    node.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const node = wrapperRef.current;
    if (!node) return;
    node.style.transform = 'translate3d(0px, 0px, 0)';
  };

  const classes = [
    'inline-flex items-center justify-center gap-2.5 font-display font-medium transition-colors duration-200 select-none cursor-pointer focus-visible:outline-2 focus-visible:outline-coral',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const cursorAttrs = cursorLabel
    ? { 'data-cursor-label': cursorLabel }
    : { 'data-cursor': 'interactive' };

  const renderControl = () => {
    if (props.as === 'link') {
      return (
        <Link to={props.to} onClick={props.onClick} className={classes} {...cursorAttrs}>
          {children}
        </Link>
      );
    }

    if (props.as === 'a') {
      return (
        <a
          href={props.href}
          target={props.target}
          rel={props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
          download={props.download}
          onClick={props.onClick}
          className={classes}
          {...cursorAttrs}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        type={props.type ?? 'button'}
        disabled={props.disabled}
        onClick={props.onClick}
        aria-label={props.ariaLabel}
        className={`${classes} disabled:cursor-not-allowed disabled:opacity-45`}
        {...cursorAttrs}
      >
        {children}
      </button>
    );
  };

  return (
    <span
      ref={wrapperRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-flex transition-transform duration-300 ease-out will-change-transform"
    >
      {renderControl()}
    </span>
  );
}
