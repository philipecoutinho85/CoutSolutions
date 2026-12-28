// Fatos públicos verificados em 28/12/2026. Autoria e estágio confirmados pelo proprietário.
export const commercialCases = [
  {
    logo: '/cases/pascual-saude-logo.png', hasCredit: true,
    slug: 'pascual-saude', name: 'Pascual Saúde', sector: 'Medicina e segurança do trabalho',
    url: 'https://pascualsaude.com.br/', status: 'Em modernização',
    title: 'Pascual Saúde: site de saúde ocupacional',
    description: 'Site da Pascual Saúde desenvolvido por Philipe Coutinho, da Cout Solutions. Conheça o projeto de saúde ocupacional em Niterói, em modernização.',
    intro: 'Uma presença digital para apresentar medicina ocupacional, segurança do trabalho e os canais de contato de uma empresa de Niterói.',
    context: 'A Pascual Rio Saúde Ocupacional apresenta serviços para empresas que precisam organizar cuidados com a saúde e a segurança no trabalho. O site reúne a apresentação institucional, os serviços e o contato em uma mesma experiência de navegação.',
    observed: ['Apresentação institucional da Pascual Rio Saúde Ocupacional.', 'Conteúdo sobre exames ocupacionais, PCMSO, audiometria e segurança do trabalho.', 'Seções de dúvidas e contato para orientar a próxima etapa do visitante.'],
    stage: 'O site foi desenvolvido pela Cout Solutions e está em processo de modernização, conforme confirmação de Philipe Coutinho. Este case documenta o projeto existente; não representa a conclusão dessa modernização.',
    credit: 'O rodapé apresenta “DESENVOLVIDO PELA” e “COUT SOLUTIONS”, com links para o domínio da agência.',
    takeaway: 'Projetos de saúde ocupacional precisam tornar a oferta compreensível para o responsável pela contratação. Organizar serviços, dúvidas e contato é parte dessa experiência institucional.',
    otherSlug: 'podology-brasil', otherName: 'Podology Brasil'
  },
  {
    logo: '/cases/podology-brasil-logo.png', hasCredit: true,
    slug: 'podology-brasil', name: 'Podology Brasil', sector: 'Podologia e cuidado com os pés',
    url: 'https://podology.com.br/', status: 'Publicado · versão ainda não modernizada',
    title: 'Podology Brasil: site de podologia em Niterói',
    description: 'Site da Podology Brasil desenvolvido por Philipe Coutinho, da Cout Solutions. Projeto publicado de podologia em Niterói, em sua versão ainda não modernizada.',
    intro: 'Um site para apresentar o cuidado com os pés, o espaço de atendimento e as informações de contato da Podology Brasil em Niterói.',
    context: 'A presença digital da Podology Brasil reúne informações sobre podologia e bem-estar, apresentação do espaço, perguntas frequentes, produtos e conteúdo editorial. O visitante também encontra os contatos da matriz e das filiais.',
    observed: ['Apresentação do espaço e de sua proposta de atendimento.', 'Perguntas frequentes, produtos e conteúdo do Blog do Pé.', 'Informações de contato da matriz e das filiais.'],
    stage: 'O projeto foi desenvolvido pela Cout Solutions, está publicado e ainda não foi modernizado, conforme confirmação de Philipe Coutinho. Este case documenta essa versão pública existente.',
    credit: 'O rodapé apresenta “Desenvolvido Especialmente pela ❤ cout solutions”, com link para o domínio da agência.',
    takeaway: 'Em um negócio com atendimento presencial, apresentar o espaço e reunir os contatos das unidades ajuda o visitante a encontrar informações práticas antes de entrar em contato.',
    otherSlug: 'raiz-token', otherName: 'Raiz Token'
  },
  {
    logo: '', hasCredit: false,
    slug: 'raiz-token', name: 'Raiz Token', sector: 'Portal de crowdfunding',
    url: 'https://raiztoken.com.br/', status: 'Portal publicado',
    title: 'Raiz Token: portal de crowdfunding',
    description: 'Portal de crowdfunding Raiz Token desenvolvido por Philipe Coutinho, da Cout Solutions. Conheça o projeto e o escopo público de sua presença digital.',
    intro: 'Um portal de financiamento coletivo que apresenta projetos, formas de apoio e informações sobre o funcionamento da plataforma.',
    context: 'A Raiz Token se apresenta como uma plataforma de crowdfunding para projetos, com tokens simbólicos de apoio. A página pública organiza a proposta da plataforma, a apresentação de projetos, as orientações para apoiadores e os caminhos para criadores.',
    observed: ['Apresentação de projetos e orientações sobre como apoiar.', 'Conteúdo sobre diferenciais, governança e perguntas frequentes.', 'Acessos públicos para enviar um projeto, entrar e criar conta.'],
    stage: 'O portal estava publicado na consulta de 28/12/2026. Portal de crowdfunding desenvolvido pela Cout Solutions, com autoria confirmada por Philipe Coutinho. Este case descreve a presença pública e o escopo informado, sem afirmar que os fluxos internos foram auditados.',
    credit: 'Portal de crowdfunding desenvolvido pela Cout Solutions. Philipe Coutinho confirma a autoria do desenvolvimento. Na página inicial consultada não foi encontrado crédito ou link para a Cout Solutions; a autoria informada pelo responsável não é apresentada como um backlink existente.',
    takeaway: 'Um portal de crowdfunding precisa explicar sua proposta e orientar públicos com objetivos diferentes: quem quer apresentar um projeto e quem quer apoiá-lo. O conteúdo institucional ajuda a situar essas jornadas.',
    otherSlug: 'pascual-saude', otherName: 'Pascual Saúde'
  }
];
export type CommercialCase = typeof commercialCases[number];
