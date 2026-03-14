import React from 'react';

// ==========================================
// ATENÇÃO: NÃO ALTERE ESTE ARQUIVO
// Este componente centraliza o logotipo do site.
// Se você (usuário) quiser alterar o logotipo, basta mudar o `src` abaixo.
// A IA está instruída a NUNCA modificar este arquivo.
// ==========================================

interface LogoProps {
  className?: string;
}

export default function Logo({ className = "h-8 w-8 object-contain" }: LogoProps) {
  return (
    <img 
      src="/logo.svg" 
      alt="CoutSolutions Logo" 
      className={className} 
    />
  );
}
