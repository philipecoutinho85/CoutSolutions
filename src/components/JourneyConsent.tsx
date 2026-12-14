export default function JourneyConsent() {
  return (
    <>
    <label className="flex items-start gap-3 text-sm growth-check">
      <input type="checkbox" name="shareJourney" className="mt-1 accent-[#fd3661]" />
      <span>Opcional. Se aceitei a análise de navegação, autorizo vincular a este contato a origem da campanha e as páginas e ações registradas neste navegador, para contextualizar o atendimento.</span>
    </label>
    <label className="flex items-start gap-3 text-sm growth-check">
      <input type="checkbox" name="shareFutureJourney" className="mt-1 accent-[#fd3661]" />
      <span>Opcional. Se também autorizei o histórico acima, autorizo associar minhas visitas futuras neste navegador ao atendimento por até 90 dias. Posso retirar a autorização nas preferências de cookies.</span>
    </label>
    </>
  );
}
