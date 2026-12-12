import React, { useEffect } from 'react';
import { applySeoMeta } from '../lib/seoMeta';

const Cookies = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    return applySeoMeta({
      title: 'Política de Cookies | Cout Solutions',
      description: 'Política de cookies da Cout Solutions com informações sobre cookies essenciais, analíticos, preferências e formas de gerenciamento.',
      canonicalUrl: 'https://www.coutsolutions.com.br/cookies',
      robots: 'noindex, follow'
    });
  }, []);

  return (
    <div className="flex w-full flex-col">
      <section className="bg-slate-50 px-4 py-20 md:px-10 lg:px-20 xl:px-40 dark:bg-slate-900">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <h1 className="mb-4 text-4xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl dark:text-white">
              Política de Cookies
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Última atualização: 09 de março de 2026
            </p>
          </div>

          <div className="prose prose-lg max-w-none prose-slate prose-headings:font-black prose-a:text-[#fd3661] dark:prose-invert">
            <p>
              Este documento explica o que são cookies, quais utilizamos em nosso site e como você pode gerenciá-los. Em conformidade com a LGPD (Lei nº 13.709/2018) e boas práticas de transparência digital.
            </p>

            <button type="button" className="underline" onClick={() => window.dispatchEvent(new Event('cout-cookie-preferences'))}>Gerenciar cookies</button>
            <h2>1. O que são cookies?</h2>
            <p>
              Cookies são pequenos arquivos de texto armazenados no seu navegador quando você visita um site. Eles permitem que o site "lembre" informações sobre sua visita, como suas preferências e comportamento de navegação.
            </p>
            <p>
              Cookies não são vírus e não têm acesso a outras informações do seu dispositivo. Eles existem para melhorar sua experiência e nos ajudar a entender como o site está sendo utilizado.
            </p>

            <h2>2. Tipos de cookies que utilizamos</h2>
            
            <div className="my-8 overflow-x-auto">
              <table className="min-w-full border-collapse border border-slate-200 dark:border-slate-700">
                <thead>
                  <tr className="bg-slate-100 dark:bg-slate-800">
                    <th className="border border-slate-200 p-4 text-left font-bold dark:border-slate-700">Tipo</th>
                    <th className="border border-slate-200 p-4 text-left font-bold dark:border-slate-700">Status</th>
                    <th className="border border-slate-200 p-4 text-left font-bold dark:border-slate-700">Descrição e Exemplos</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-200 p-4 font-semibold dark:border-slate-700">Essenciais</td>
                    <td className="border border-slate-200 p-4 text-slate-500 dark:border-slate-700">Não pode ser desativado</td>
                    <td className="border border-slate-200 p-4 dark:border-slate-700">
                      Necessários para o funcionamento básico do site. Não podem ser desativados.<br/>
                      <span className="text-sm text-slate-500">Exemplos: Sessão, preferências de idioma</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-4 font-semibold dark:border-slate-700">Analíticos</td>
                    <td className="border border-slate-200 p-4 text-emerald-600 dark:border-slate-700">Pode ser desativado</td>
                    <td className="border border-slate-200 p-4 dark:border-slate-700">
                      Coletam dados anonimizados sobre como os visitantes utilizam o site (Google Analytics).<br/>
                      <span className="text-sm text-slate-500">Exemplos: _ga, _gid, _gat</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-4 font-semibold dark:border-slate-700">Funcionais</td>
                    <td className="border border-slate-200 p-4 text-emerald-600 dark:border-slate-700">Pode ser desativado</td>
                    <td className="border border-slate-200 p-4 dark:border-slate-700">
                      Lembram suas preferências para melhorar sua experiência (ex: consentimento de cookies).<br/>
                      <span className="text-sm text-slate-500">Exemplos: cout_cookie_consent</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="border border-slate-200 p-4 font-semibold dark:border-slate-700">Marketing</td>
                    <td className="border border-slate-200 p-4 text-slate-500 dark:border-slate-700">Não pode ser desativado</td>
                    <td className="border border-slate-200 p-4 dark:border-slate-700">
                      Utilizados para exibir anúncios relevantes. Atualmente não utilizamos cookies de marketing.<br/>
                      <span className="text-sm text-slate-500">Exemplos: N/A</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h2>3. Cookies de terceiros</h2>
            <p>Utilizamos serviços de terceiros que podem instalar seus próprios cookies:</p>
            <ul>
              <li><strong>Google Analytics:</strong> Análise de tráfego e comportamento de navegação. Ver política</li>
              <li><strong>Anthropic (COUT.IA):</strong> Processamento das conversas com o assistente de IA. Ver política</li>
            </ul>

            <h2>4. Como gerenciar seus cookies</h2>
            <p>Você tem controle total sobre os cookies. Veja suas opções:</p>
            <ul>
              <li><strong>Pelo banner de cookies:</strong> ao acessar o site pela primeira vez, você pode aceitar todos, apenas os essenciais ou personalizar suas preferências</li>
              <li><strong>Pelo seu navegador:</strong> todos os navegadores modernos permitem bloquear ou excluir cookies nas configurações</li>
              <li><strong>Pelo Google Analytics:</strong> use a extensão oficial em tools.google.com/dlpage/gaoptout</li>
            </ul>
            <p><strong>Atenção:</strong> desativar cookies essenciais pode afetar o funcionamento do site</p>

            <h2>5. Consentimento e preferências</h2>
            <p>
              Ao acessar nosso site, exibimos um banner solicitando seu consentimento para cookies não essenciais. Sua escolha é salva em um cookie de preferência (<code>cout_cookie_consent</code>) por 12 meses.
            </p>
            <p>
              Você pode alterar suas preferências a qualquer momento clicando em "Gerenciar cookies" no rodapé do site.
            </p>

            <h2>6. Atualizações desta política</h2>
            <p>
              Esta política pode ser atualizada para refletir mudanças nas tecnologias utilizadas ou na legislação. A versão mais recente estará sempre disponível nesta página.
            </p>

            <h2>7. Contato</h2>
            <p>
              Dúvidas sobre nossa política de cookies? <a href="mailto:contato@coutsolutions.com.br">contato@coutsolutions.com.br</a>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cookies;
