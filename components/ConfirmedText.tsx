import { resolveConfirmedText } from '@/lib/content-helpers';

interface ConfirmedTextProps {
  value?: string | null;
  label: string;
  as?: 'p' | 'span' | 'div';
  className?: string;
  pendingClassName?: string;
}

/**
 * Renders verified content in all environments.
 * When empty or marked "[To be confirmed: ...]", renders the visible marker in
 * development and hides the element completely in production.
 */
export default function ConfirmedText({
  value,
  label,
  as: Tag = 'p',
  className = '',
  pendingClassName = 'opacity-80 italic',
}: ConfirmedTextProps) {
  const resolved = resolveConfirmedText(value, label);
  if (!resolved) return null;

  return (
    <Tag
      className={`${className} ${resolved.isPending ? pendingClassName : ''}`.trim()}
    >
      {resolved.text}
    </Tag>
  );
}
