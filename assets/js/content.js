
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
            arquivo: 'assets/img/ODS/ods-01.png',
            titulo: 'Erradicação da pobreza',
            alt: 'ODS 1 - Erradicação da pobreza',

            metas: [
                {
                    codigo: '1.4',
                    titulo: 'Acesso a recursos econômicos e tecnologias',
                    descricao: 'O LiberRotas busca ampliar o acesso de pessoas em situação de vulnerabilidade às oportunidades econômicas, oferecendo ferramentas digitais para divulgação de produtos, comercialização e geração de renda.'
                }
            ]
        },

        'ods-03': {
            numero: 3,
            arquivo: 'assets/img/ODS/ods-03.png',
            titulo: 'Saúde e bem-estar',
            alt: 'ODS 3 - Saúde e bem-estar',

            metas: [
                {
                    codigo: '3.4',
                    titulo: 'Promoção da saúde mental e do bem-estar',
                    descricao: 'A plataforma busca apoiar indiretamente a inclusão produtiva, a autonomia e a participação social de pessoas acompanhadas pela Rede de Atenção Psicossocial (RAPS), valorizando suas capacidades e seu protagonismo.'
                }
            ]
        },

        'ods-08': {
            numero: 8,
            arquivo: 'assets/img/ODS/ods-08.png',
            titulo: 'Trabalho decente e crescimento econômico',
            alt: 'ODS 8 - Trabalho decente e crescimento econômico',

            metas: [
                {
                    codigo: '8.3',
                    titulo: 'Empreendedorismo e atividades produtivas',
                    descricao: 'Por meio de vitrines digitais, divulgação de produtos, localização de feiras e campanhas de incentivo, o LiberRotas busca fortalecer os pequenos empreendimentos, a economia solidária e a geração de renda.'
                }
            ]
        },

        'ods-09': {
            numero: 9,
            arquivo: 'assets/img/ODS/ods-09.png',
            titulo: 'Indústria, inovação e infraestrutura',
            alt: 'ODS 9 - Indústria, inovação e infraestrutura',

            metas: [
                {
                    codigo: '9.3',
                    titulo: 'Integração dos pequenos empreendimentos aos mercados',
                    descricao: 'O LiberRotas utiliza recursos tecnológicos para aproximar pequenos produtores dos consumidores, digitalizar atividades comerciais e facilitar sua inserção em novos mercados.'
                }
            ]
        },

        'ods-10': {
            numero: 10,
            arquivo: 'assets/img/ODS/ods-10.png',
            titulo: 'Redução das desigualdades',
            alt: 'ODS 10 - Redução das desigualdades',

            metas: [
                {
                    codigo: '10.2',
                    titulo: 'Inclusão social e econômica',
                    descricao: 'O projeto busca reduzir barreiras de acesso às oportunidades econômicas, promovendo a participação de empreendedores em situação de vulnerabilidade e valorizando a diversidade, a dignidade e a autonomia.'
                }
            ]
        },

        'ods-11': {
            numero: 11,
            arquivo: 'assets/img/ODS/ods-11.png',
            titulo: 'Cidades e comunidades sustentáveis',
            alt: 'ODS 11 - Cidades e comunidades sustentáveis',

            metas: [
                {
                    codigo: '11.a',
                    titulo: 'Integração econômica e social dos territórios',
                    descricao: 'O mapeamento de feiras, a localização de empreendedores e a organização de rotas facilitam a conexão entre consumidores e produtores locais, com potencial para fortalecer a economia regional.'
                }
            ]
        },

        'ods-12': {
            numero: 12,
            arquivo: 'assets/img/ODS/ods-12.png',
            titulo: 'Consumo e produção responsáveis',
            alt: 'ODS 12 - Consumo e produção responsáveis',

            metas: [
                {
                    codigo: '12.8',
                    titulo: 'Informação e conscientização sobre sustentabilidade',
                    descricao: 'A plataforma possui potencial para incentivar escolhas de consumo conscientes por meio da valorização dos produtores locais e da divulgação de informações sobre a origem e as práticas sustentáveis de produção. Esta contribuição depende do desenvolvimento e da disponibilização dessas informações.'
                }
            ]
        },

        'ods-17': {
            numero: 17,
            arquivo: 'assets/img/ODS/ods-17.png',
            titulo: 'Parcerias e meios de implementação',
            alt: 'ODS 17 - Parcerias e meios de implementação',

            metas: [
                {
                    codigo: '17.17',
                    titulo: 'Parcerias públicas e com a sociedade civil',
                    descricao: 'O LiberRotas busca estimular a cooperação entre instituições de ensino, organizações de economia solidária, instituições públicas e empreendedores, articulando recursos, conhecimento e tecnologia para a inclusão produtiva.'
                }
            ]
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

    quantidade: Object.keys(
        window.LIBERROTAS_ASSETS.ods
    ).length,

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

    const itens = objetivos.map(ods => {

        const metas = ods.metas.map(meta => `

            <div class="ods-meta">

                <h4>
                    Meta ${meta.codigo} — ${meta.titulo}
                </h4>

                <p>
                    ${meta.descricao}
                </p>

            </div>

        `).join('');

        return `

            <div class="ods-item">

                <div class="ods-image">

                    <img
                        src="${ods.arquivo}"
                        alt="${ods.alt}"
                        width="150"
                        height="150"
                        loading="lazy"
                        decoding="async"
                    >

                </div>

                <div class="ods-description">

                    <h3>
                        ODS ${ods.numero} — ${ods.titulo}
                    </h3>

                    ${metas}

                </div>

            </div>

        `;

    }).join('');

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

            <div class="ods-list">
                ${itens}
            </div>

            <p class="ods-caption">
                ${agenda.quantidade} Objetivos de Desenvolvimento
                Sustentável relacionados à proposta social e
                tecnológica do LiberRotas.
            </p>

            <p class="ods-caption">
                Fonte das metas: ${agenda.fonte}.
                As contribuições descritas representam o
                alinhamento do projeto às metas selecionadas,
                não uma certificação de cumprimento.
            </p>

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

/* Executa após o carregamento da página. */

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
