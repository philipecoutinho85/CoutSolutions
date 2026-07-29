import Logo from './Logo';

interface BrandLogoProps {
  className?: string;
  iconClassName?: string;
  wordmarkClassName?: string;
}

/**
 * Assinatura institucional da Cout Solutions.
 *
 * Mantém o símbolo oficial centralizado em Logo.tsx e preserva o wordmark
 * histórico em Inter ExtraBold. A tipografia geral do site continua usando
 * a pilha nativa do sistema; somente a marca nominativa usa Inter.
 */
export default function BrandLogo({
  className = '',
  iconClassName = 'h-9 w-9 object-contain',
  wordmarkClassName = 'text-xl text-slate-950'
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Logo className={iconClassName} />
      <span
        className={`font-extrabold leading-tight tracking-tight ${wordmarkClassName}`}
        style={{ fontFamily: '"Inter", ui-sans-serif, system-ui, sans-serif' }}
      >
        Cout Solutions
      </span>
    </span>
  );
}
