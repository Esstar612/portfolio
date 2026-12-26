import Link from 'next/link';
import { Icon, type IconName } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'secondary';
type ButtonSize = 'md' | 'sm' | 'lg';

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  icon?: IconName;
  iconFirst?: boolean;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  track?: string;
}

export function buttonClass(variant: ButtonVariant = 'primary', size: ButtonSize = 'md', className?: string) {
  return cn('btn', variant === 'secondary' && 'line', size === 'sm' && 's', className);
}

export function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  icon,
  iconFirst = false,
  className,
  onClick,
  type = 'button',
  disabled = false,
  track,
}: ButtonProps) {
  const styles = buttonClass(variant, size, className);
  const glyph = icon ? <Icon name={icon} size={size === 'sm' ? (icon === 'github' ? 17 : 15) : 16} /> : null;
  const content = (
    <>
      {iconFirst && glyph}
      {children}
      {!iconFirst && glyph}
    </>
  );

  if (href) {
    if (external || /^(https?:|mailto:)/.test(href) || href.endsWith('.pdf')) {
      return (
        <a href={href} className={styles} data-track={track} onClick={onClick}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={styles} data-track={track} onClick={onClick}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles} data-track={track}>
      {content}
    </button>
  );
}
