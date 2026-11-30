
/*
  ============================================================
  LIBERROTAS WHITEPAPER — GERENCIAMENTO DE ARQUIVOS E CONTEÚDOS
  ============================================================

  ARQUIVOS DA DOCUMENTAÇÃO PUBLICADA NO GITHUB PAGES.

  - A pasta raiz do site é representada por caminhos
    SEM barra inicial.
  - O protótipo é um link externo e não possui PDF local.
  - Arquivos PDF abrem em outra aba.
  - Imagens aparecem na página.
  - Arquivos editáveis podem ser indicados em "fonte".
  - As ODS utilizam imagens locais da Agenda 2030.
  - NÃO publique dados pessoais, credenciais, chaves
    ou imagens contendo informações sensíveis.

  ============================================================
*/

window.LIBERROTAS_ASSETS = {

    /* ======================================================
       01. TELAS DA PLATAFORMA
       ====================================================== */

    telas: {

        inicio: {
            arquivo: 'assets/img/telas/tela-inicial.png',
            alt: 'Tela inicial da plataforma LiberRotas'
        },

        empreendedores: {
            arquivo: 'assets/img/telas/tela-ofertas.png',
            alt: 'Catálogo de empreendedores e produtos'
        },

        rotas: {
            arquivo: 'assets/img/telas/rotas-feiras.png',
            alt: 'Mapa de rotas e feiras regionais'
        },

        cupons: {
            arquivo: 'assets/img/telas/cupons-beneficios.png',
            alt: 'Página de cupons e benefícios'
        },

        perfil: {
            arquivo: 'assets/img/telas/perfil.png',
            alt: 'Perfil de empreendedor no LiberRotas'
        },

        mensagens: {
            arquivo: 'assets/img/telas/mensagens.png',
            alt: 'Comunicação com empreendedor'
        }

    },

    /* ======================================================
       02. DOCUMENTAÇÃO TÉCNICA E ACADÊMICA
       ====================================================== */

    documentos: {

        'casos-de-uso': {
            arquivo: 'docs/diagramas/casos-de-uso/casos_de_uso.pdf',
            fonte: 'docs/diagramas/casos-de-uso/casos-de-uso.svg'
        },

        'entidade-relacionamento': {
            arquivo: 'docs/diagramas/entidade-relacionamento/entidade-relacionamento.pdf',
            fonte: 'docs/diagramas/entidade-relacionamento/entidade-relacionamento.svg'
        },

        instancias: {
            arquivo: 'docs/diagramas/instancias/instancias.pdf',
            fonte: 'docs/diagramas/instancias/instancias.svg'
        },

        atividades: {
            arquivo: 'docs/diagramas/atividades/atividades.pdf',
            fonte: 'docs/diagramas/atividades/atividades.svg'
        },

        sequencia: {
            arquivo: 'docs/diagramas/sequencia/sequencia.pdf',
            fonte: 'docs/diagramas/sequencia/sequencia.svg'
        },

        classes: {
            arquivo: 'docs/diagramas/classes/classes.pdf',
            fonte: 'docs/diagramas/classes/classes.svg'
        },

        bpmn: {
            arquivo: 'docs/diagramas/bpmn/bpmn.pdf',
            fonte: 'docs/diagramas/bpmn/bpmn.svg'
        },

        arquitetura: {
            arquivo: 'docs/relatorios/arquitetura.pdf',
            fonte: 'docs/relatorios/arquitetura.svg'
        },

        relatorio: {
            arquivo: 'docs/relatorios/relatorio-academico.pdf',
            fonte: 'docs/relatorios/relatorio-academico.md'
        },

        requisitos: {
            arquivo: 'docs/relatorios/requisitos.pdf',
            fonte: 'docs/relatorios/requisitos.md'
        },

        prototipos: {
            arquivo: 'https://app.liberrotas.com.br',
            fonte: ''
        },

        apresentacao: {
            arquivo: 'docs/relatorios/apresentacao-liberrotas.pdf',
            fonte: 'docs/relatorios/apresentacao-liberrotas.pptx'
        }

    },

    /* ======================================================
       03. OBJETIVOS DE DESENVOLVIMENTO SUSTENTÁVEL
       LIBERROTAS — AGENDA 2030
       ====================================================== */

    ods: {

        'ods-01': {
            numero: 1,
            arquivo: 'assets/images/ods/ods-01.png',
            titulo: 'Erradicação da pobreza',
            alt: 'ODS 1 - Erradicação da pobreza',
            descricao: 'Ampliação das oportunidades de geração de renda e inclusão produtiva de pessoas em situação de vulnerabilidade social.',
            link: 'https://brasil.un.org/pt-br/sdgs/1'
        },

        'ods-03': {
            numero: 3,
            arquivo: 'assets/images/ods/ods-03.png',
            titulo: 'Saúde e bem-estar',
            alt: 'ODS 3 - Saúde e bem-estar',
            descricao: 'Apoio à inclusão social, à autonomia e à participação produtiva de pessoas acompanhadas pela Rede de Atenção Psicossocial (RAPS).',
            link: 'https://brasil.un.org/pt-br/sdgs/3'
        },

        'ods-08': {
            numero: 8,
            arquivo: 'assets/images/ods/ods-08.png',
            titulo: 'Trabalho decente e crescimento econômico',
            alt: 'ODS 8 - Trabalho decente e crescimento econômico',
            descricao: 'Fortalecimento do empreendedorismo, da economia solidária, do trabalho digno e da geração de renda.',
            link: 'https://brasil.un.org/pt-br/sdgs/8'
        },

        'ods-09': {
            numero: 9,
            arquivo: 'assets/images/ods/ods-09.png',
            titulo: 'Indústria, inovação e infraestrutura',
            alt: 'ODS 9 - Indústria, inovação e infraestrutura',
            descricao: 'Desenvolvimento de soluções tecnológicas para ampliar o acesso dos pequenos empreendedores à economia digital.',
            link: 'https://brasil.un.org/pt-br/sdgs/9'
        },

        'ods-10': {
            numero: 10,
            arquivo: 'assets/images/ods/ods-10.png',
            titulo: 'Redução das desigualdades',
            alt: 'ODS 10 - Redução das desigualdades',
            descricao: 'Promoção da inclusão econômica e social, buscando reduzir barreiras de acesso às oportunidades e aos mercados.',
            link: 'https://brasil.un.org/pt-br/sdgs/10'
        },

        'ods-11': {
            numero: 11,
            arquivo: 'assets/images/ods/ods-11.png',
            titulo: 'Cidades e comunidades sustentáveis',
            alt: 'ODS 11 - Cidades e comunidades sustentáveis',
            descricao: 'Valorização das feiras regionais, da cultura local, dos espaços comunitários e das iniciativas de desenvolvimento territorial.',
            link: 'https://brasil.un.org/pt-br/sdgs/11'
        },

        'ods-12': {
            numero: 12,
            arquivo: 'assets/images/ods/ods-12.png',
            titulo: 'Consumo e produção responsáveis',
            alt: 'ODS 12 - Consumo e produção responsáveis',
            descricao: 'Incentivo ao consumo consciente, à produção artesanal responsável e à valorização dos produtores locais.',
            link: 'https://brasil.un.org/pt-br/sdgs/12'
        },

        'ods-17': {
            numero: 17,
            arquivo: 'assets/images/ods/ods-17.png',
            titulo: 'Parcerias e meios de implementação',
            alt: 'ODS 17 - Parcerias e meios de implementação',
            descricao: 'Estímulo à cooperação entre universidades, instituições públicas, organizações sociais, empreendedores e comunidades.',
            link: 'https://brasil.un.org/pt-br/sdgs/17'
        }

    }

};

/* ==========================================================
   04. CONFIGURAÇÕES INSTITUCIONAIS DA AGENDA 2030
   ========================================================== */

window.LIBERROTAS_AGENDA2030 = {

    titulo: 'Nosso compromisso com a Agenda 2030',

    subtitulo: 'Desenvolvimento sustentável',

    descricao: `
        O LiberRotas busca contribuir com os Objetivos de
        Desenvolvimento Sustentável (ODS) das Nações Unidas,
        utilizando a tecnologia como instrumento de inclusão
        social, geração de renda, inovação e fortalecimento
        da economia solidária.
    `,

    complemento: `
        Nossa proposta é conectar pessoas, empreendedores,
        instituições e comunidades, ampliando oportunidades
        e contribuindo para um desenvolvimento econômico
        mais inclusivo, justo e sustentável.
    `,

    quantidade: Object.keys(window.LIBERROTAS_ASSETS.ods).length,

    linkOficial: 'https://brasil.un.org/pt-br/sdgs',

    fonte: 'Organização das Nações Unidas — Agenda 2030'

};

/* ==========================================================
   05. GERADOR DA SEÇÃO DE ODS
   ========================================================== */

window.renderLiberRotasODS = function () {

    const agenda = window.LIBERROTAS_AGENDA2030;

    const objetivos = Object.values(
        window.LIBERROTAS_ASSETS.ods
    );

    const imagens = objetivos.map(ods => `

        <a
            href="${ods.link}"
            target="_blank"
            rel="noopener noreferrer"
            title="${ods.titulo}: ${ods.descricao}"
            aria-label="${ods.alt} — consultar no site da ONU"
        >
            <img
                src="${ods.arquivo}"
                alt="${ods.alt}"
                width="200"
                height="200"
                loading="lazy"
                decoding="async"
            >
        </a>

    `).join('');

    return `

        <section
            class="ods-section"
            id="agenda-2030"
            aria-labelledby="agenda-2030-titulo"
        >

            <div class="ods-eyebrow">
                ${agenda.subtitulo}
            </div>

            <h2 id="agenda-2030-titulo">
                ${agenda.titulo}
            </h2>

            <p>
                ${agenda.descricao}
            </p>

            <div class="ods-grid">
                ${imagens}
            </div>

            <p class="ods-caption">
                ${agenda.quantidade} Objetivos de
                Desenvolvimento Sustentável relacionados
                à proposta social e tecnológica do LiberRotas.
            </p>

            <a
                class="ods-more"
                href="${agenda.linkOficial}"
                target="_blank"
                rel="noopener noreferrer"
            >
                Conheça os Objetivos de Desenvolvimento
                Sustentável
            </a>

        </section>

    `;

};

/* ==========================================================
   06. INSERÇÃO DA SEÇÃO NA PÁGINA INICIAL
   ========================================================== */

window.mountLiberRotasODS = function () {

    const container = document.getElementById(
        'liberrotas-ods'
    );

    if (!container) {
        return;
    }

    container.innerHTML = window.renderLiberRotasODS();

};

/* Executa após o carregamento inicial da página. */

if (document.readyState === 'loading') {

    document.addEventListener(
        'DOMContentLoaded',
        window.mountLiberRotasODS
    );

} else {

    window.mountLiberRotasODS();

}

/* ==========================================================
   FIM — LIBERROTAS WHITEPAPER

   Tecnologia que conecta oportunidades
   e transforma realidades.
   ========================================================== */

