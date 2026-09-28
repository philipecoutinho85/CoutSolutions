import { useRef } from 'react';
import type { FunnelField } from './funnel';
import { trackTool } from './tracking';

export const fieldHelp: Record<FunnelField, string> = {
  revenueGoal: 'Receita que você deseja alcançar no período escolhido. Use o mesmo período para todas as etapas.',
  ticket: 'Valor médio de cada venda: receita das vendas dividida pelo número de vendas no mesmo período.',
  visitorToLead: 'Percentual dos visitantes que deixam um contato. Exemplo: 5 leads em 100 visitantes = 5%.',
  leadToOpportunity: 'Percentual dos leads que avançam para uma oportunidade comercial qualificada.',
  opportunityToProposal: 'Percentual das oportunidades que recebem uma proposta comercial.',
  proposalToSale: 'Percentual das propostas que se tornam vendas fechadas.',
  cpl: 'Custo por lead: investimento na geração de leads dividido pelos leads gerados. Deixe em branco se não souber.',
};

const answers = [
  ['O que é funil de vendas?', 'É o caminho entre o primeiro contato com sua empresa e a compra. As etapas ajudam a entender quantas pessoas precisam avançar até uma venda.'],
  ['O que significa visitante?', 'É quem chega ao seu site ou página de conversão. Use um critério de contagem consistente com a taxa visitante → lead.'],
  ['O que é um lead?', 'É um contato que demonstrou interesse e deixou uma forma de contato. Ainda não significa que está pronto para comprar.'],
  ['O que é uma oportunidade?', 'É um lead que atende aos critérios do seu processo para uma conversa comercial. Lead → oportunidade em 20% significa que aproximadamente 20 de cada 100 leads avançam, considerando essa taxa.'],
  ['O que é uma proposta?', 'É uma oferta comercial apresentada a uma oportunidade, com escopo, preço ou condições para fechar a venda.'],
  ['O que é taxa de conversão?', 'É o percentual que passa de uma etapa à seguinte. Se 100 propostas geram 25 vendas, a taxa proposta → venda é 25%.'],
  ['Como descubro minha taxa?', 'Divida o volume que avançou pelo volume de entrada e multiplique por 100. Use seu CRM e Analytics, acompanhando o mesmo grupo e respeitando o ciclo de venda.'],
  ['E se eu não souber uma taxa?', 'Você pode testar uma hipótese ou preencher o exemplo para aprender. Identifique a estimativa e substitua pelos dados reais antes de planejar investimentos. Os exemplos não são benchmarks.'],
  ['Quantos leads preciso para vender?', 'Depende de todas as conversões entre lead e venda. A calculadora parte das vendas necessárias e volta pelas etapas, arredondando os volumes para cima.'],
  ['O que significa melhorar 1 ponto percentual?', 'É passar, por exemplo, de 20% para 21%. Isso é um ponto percentual, equivalente a uma melhora relativa de 5%. O teste muda só uma etapa e limita a taxa a 100%.'],
  ['O que é CPL?', 'É o custo por lead. Se você investiu R$ 1.000 e gerou 20 leads, seu CPL foi R$ 50. Informá-lo é opcional e permite estimar o investimento, mantendo esse custo.'],
  ['Por que calcular de trás para frente?', 'Porque sua meta é a receita. Primeiro descobrimos as vendas necessárias; depois, as propostas, oportunidades, leads e visitantes que sustentariam esse volume com as taxas informadas.'],
  ['A projeção garante resultado?', 'Não. Ela mostra a conta do cenário informado. Qualidade dos contatos, capacidade da equipe, sazonalidade e mudanças nas taxas podem alterar o resultado real.'],
];

export default function FunnelHelp() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  return <>
    <button ref={trigger} type="button" className="funnel-guide-trigger" aria-haspopup="dialog" aria-controls="funnel-help" onClick={() => {
      dialog.current?.showModal();
      trackTool('tool_guide_open', 'funnel');
    }}><span aria-hidden="true">?</span> Entenda seu funil</button>
    <dialog ref={dialog} id="funnel-help" className="funnel-help-dialog" aria-labelledby="funnel-help-title" onClose={() => trigger.current?.focus()} onClick={event => {
      if (event.target === event.currentTarget) {
        const bounds = event.currentTarget.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) event.currentTarget.close();
      }
    }}>
      <div className="funnel-help-heading">
        <div><p className="growth-eyebrow">GUIA INTERATIVO</p><h2 id="funnel-help-title">Entenda seu funil</h2></div>
        <button type="button" aria-label="Fechar guia" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <p>Consulte uma dúvida e volte ao seu cenário. Seus campos continuam preenchidos.</p>
      <div className="funnel-help-answers">
        {answers.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
      </div>
      <button type="button" className="funnel-help-return" onClick={() => dialog.current?.close()}>Voltar à calculadora</button>
    </dialog>
  </>;
}
