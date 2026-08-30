/**
 * QUIZ_CONFIG
 * -----------------------------------------------------------------------
 * Ponto único de edição do site. Altere perguntas, perfis, preço, textos,
 * URL de checkout e IDs de tracking aqui. Nenhuma outra parte do código
 * precisa ser tocada para essas mudanças.
 * -----------------------------------------------------------------------
 */

const QUIZ_CONFIG = {

  /* ---------------------------------------------------------------------
   * IDENTIDADE DO TESTE
   * ------------------------------------------------------------------- */
  meta: {
    testName: "Teste de Arquétipos",
    siteTitle: "Descubra seu Arquétipo | Teste Gratuito",
    metaDescription:
      "Responda algumas perguntas rápidas e descubra qual arquétipo combina mais com a sua forma de pensar, agir e se relacionar. Teste gratuito, resultado personalizado.",
    estimatedTime: "Leva aproximadamente 3 minutos.",
  },

  /* ---------------------------------------------------------------------
   * TEXTOS DA TELA INICIAL (LANDING)
   * ------------------------------------------------------------------- */
  landing: {
    headline: "Descubra o que o seu jeito de pensar revela sobre você.",
    subheadline:
      "Responda 17 perguntas rápidas e descubra o arquétipo que mais combina com sua forma de pensar, agir e se relacionar.",
    bullets: ["Teste gratuito", "17 perguntas", "Resultado personalizado"],
    ctaText: "DESCOBRIR MEU ARQUÉTIPO →",
    timeNote: "🔒 Sem cadastro • Leva ~3 minutos",
    // Só ative com um número real e verificável (ex: contagem de respostas
    // do seu banco de dados/analytics). Nunca invente uma estatística —
    // além de antiético, alegações falsas violam as políticas de anúncio
    // do Meta/Google e podem derrubar a conta de ads.
    socialProof: {
      enabled: false,
      text: "", // ex: "Mais de 10.000 pessoas já descobriram seu arquétipo"
    },
  },

  /* ---------------------------------------------------------------------
   * MENSAGENS DE PROGRESSO
   * Exibidas logo após a pessoa responder a pergunta indicada (questionIndex
   * é a posição da pergunta no array abaixo, começando em 0).
   * ------------------------------------------------------------------- */
  progressMessages: [
    { afterQuestionIndex: 2, text: "Você está indo bem." },
    { afterQuestionIndex: 7, text: "Já conseguimos identificar alguns padrões..." },
    { afterQuestionIndex: 12, text: "Seu resultado está começando a ficar claro." },
  ],

  /* ---------------------------------------------------------------------
   * TELA DE ANÁLISE (entre a última pergunta e o resultado)
   * ------------------------------------------------------------------- */
  analyzing: {
    steps: [
      "Analisando suas respostas...",
      "Identificamos alguns padrões nas suas respostas.",
      "Seu arquétipo está quase pronto.",
    ],
    durationMs: 2200,
  },

  /* ---------------------------------------------------------------------
   * REPETIÇÃO DO TESTE
   * -----------------------------------------------------------------------
   * Quem já completou o teste volta direto para a tela de resultado
   * (sem refazer as perguntas) por este período. Depois disso, o teste
   * libera de novo automaticamente.
   * ------------------------------------------------------------------- */
  retakeCooldown: {
    hours: 48,
    kickerRepeat: "Você já fez esse teste. Aqui está o seu resultado.",
  },

  /* ---------------------------------------------------------------------
   * PERFIS
   * Cada perfil tem uma chave curta (usada no campo "profile" das opções
   * das perguntas), um nome de exibição e uma descrição-teaser mostrada
   * no resultado parcial.
   * ------------------------------------------------------------------- */
  profiles: {
    EST: {
      key: "EST",
      name: "O Estrategista",
      teaser:
        "Você costuma enxergar o cenário por inteiro antes de agir. Gosta de entender as opções, pesar prós e contras e tomar decisões com base em lógica e planejamento. Essa forma de pensar te ajuda a agir com mais segurança e a evitar riscos desnecessários.",
      fullReport: {
        decisions:
          "Você toma decisões avaliando cenários antes de agir. Gosta de mapear riscos, comparar alternativas e só seguir em frente quando enxerga o caminho com clareza. Isso reduz erros, mas pode fazer você demorar mais que o necessário em decisões simples.",
        pressure:
          "Sob pressão, sua resposta natural é organizar: listar o que precisa ser feito, priorizar e agir com método. Isso te mantém confiável em momentos de crise, mas pode dar a impressão de frieza para quem espera uma reação mais emocional.",
        communication:
          "Você se comunica de forma direta e objetiva, priorizando clareza a rodeios. As pessoas sabem onde estão com você. O ponto de atenção é lembrar de explicar o raciocínio por trás das suas conclusões, para que os outros acompanhem o mesmo caminho lógico.",
        strengths:
          "Visão de conjunto, capacidade de planejamento e segurança nas decisões que toma. Você raramente age no impulso, o que te torna alguém em quem outras pessoas confiam para conduzir situações complexas.",
        attention:
          "A busca por certeza pode te fazer adiar decisões que já tinham informação suficiente. Vale praticar agir com 80% de clareza, em vez de esperar os 100%.",
        relationships:
          "Você demonstra cuidado por meio de ações consistentes e presença confiável, mais do que por grandes declarações. Parceiros e amigos aprendem a ler esse tipo de carinho, mas pode ser bom verbalizar mais o que sente.",
        professional:
          "No trabalho, você se destaca em funções que exigem planejamento, análise e organização de processos. Prefere metas claras a ambientes caóticos, e costuma ser a pessoa que a equipe procura quando precisa de uma visão realista da situação.",
      },
    },
    EXP: {
      key: "EXP",
      name: "O Explorador",
      teaser:
        "Você se sente atraído por novidades e mudanças. Prefere se adaptar rápido a se prender a um único caminho, e enxerga cada situação nova como uma oportunidade de aprender algo diferente. Sua flexibilidade é uma das suas maiores forças.",
      fullReport: {
        decisions:
          "Você decide com base no momento e na sensação de abertura que uma escolha oferece. Prefere manter opções em aberto a se prender cedo demais a um caminho, o que te dá flexibilidade, mas pode gerar indecisão quando o prazo aperta.",
        pressure:
          "Diante da pressão, sua resposta costuma ser se adaptar rápido, buscando uma rota alternativa em vez de insistir no plano original. Isso te torna resiliente, mas pode significar abandonar algo cedo demais quando um pouco mais de persistência resolveria.",
        communication:
          "Você se comunica de forma espontânea e entusiasmada, contagiando quem está por perto. O desafio é manter consistência: às vezes uma ideia empolgante muda antes mesmo de ser totalmente explicada.",
        strengths:
          "Adaptabilidade, abertura a novidades e disposição para sair da zona de conforto. Você aprende rápido porque não tem medo de tentar algo diferente.",
        attention:
          "A busca constante por novidade pode dificultar terminar o que começou. Escolher menos projetos e ir mais fundo neles tende a trazer resultados melhores do que começar muitos ao mesmo tempo.",
        relationships:
          "Você traz leveza e energia para as relações, e gosta de parceiros que também valorizam liberdade e novidade. O cuidado é não confundir rotina com estagnação — nem toda constância é motivo pra fugir.",
        professional:
          "Você rende mais em ambientes que permitem variedade e autonomia. Tarefas repetitivas tendem a esgotar sua energia rápido; já projetos novos, com espaço para testar, trazem o seu melhor desempenho.",
      },
    },
    CRI: {
      key: "CRI",
      name: "O Criativo",
      teaser:
        "Sua mente busca conexões que outras pessoas não veem com a mesma facilidade. Você prefere caminhos originais a fórmulas prontas, e encontra nas ideias novas uma forma natural de se expressar e resolver problemas.",
      fullReport: {
        decisions:
          "Suas decisões nascem de conexões que você enxerga antes dos outros. Confia na intuição tanto quanto na lógica, e prefere caminhos originais a fórmulas prontas — mesmo que isso signifique um risco maior.",
        pressure:
          "Sob pressão, você tende a buscar uma saída criativa em vez de seguir o script óbvio. Isso resolve problemas que pareciam travados, mas pode atrasar decisões quando a situação pede uma resposta rápida e simples.",
        communication:
          "Você se comunica de forma expressiva, cheia de referências e ideias que conectam assuntos aparentemente distantes. Para quem prefere objetividade, pode parecer disperso — mas é assim que você processa o mundo.",
        strengths:
          "Originalidade, capacidade de enxergar soluções fora do padrão e facilidade para se expressar. Você traz variedade para qualquer grupo ou projeto do qual participa.",
        attention:
          "Ideias em excesso sem finalização podem virar um padrão. Vale escolher menos ideias e levá-las até o fim, em vez de deixar várias pela metade.",
        relationships:
          "Você busca relações que tenham espaço para trocas genuínas e não sigam um roteiro engessado. Gosta de parceiros que acompanhem seu ritmo de pensar, mas pode ser importante dar previsibilidade a quem precisa dela.",
        professional:
          "Você se destaca em funções que pedem inovação: criação, design, comunicação, resolução não convencional de problemas. Ambientes rígidos demais tendem a sufocar seu melhor trabalho.",
      },
    },
    LID: {
      key: "LID",
      name: "O Líder",
      teaser:
        "Você tem facilidade para tomar a frente, decidir e motivar quem está ao seu redor. Prefere agir a esperar, e naturalmente assume responsabilidade quando a situação exige clareza e direção.",
      fullReport: {
        decisions:
          "Você decide rápido e ajusta o curso conforme a situação evolui. Prefere agir e corrigir a esperar a certeza total, o que te coloca à frente em cenários que exigem movimento.",
        pressure:
          "Sob pressão, você assume o controle naturalmente. Enquanto outros hesitam, você organiza a ação — isso inspira confiança, mas pode significar decidir por todo mundo antes de ouvir opiniões diferentes.",
        communication:
          "Você se comunica com confiança e vai direto ao ponto que quer resolver. As pessoas sabem que você tem uma direção clara. O cuidado é abrir espaço real para escuta, não só para concordância.",
        strengths:
          "Iniciativa, capacidade de decisão sob incerteza e habilidade natural para motivar quem está ao seu redor. Você não espera alguém dar o primeiro passo — costuma ser você.",
        attention:
          "A vontade de agir rápido pode atropelar processos ou pessoas que precisam de mais tempo. Vale desacelerar em decisões que envolvem outras pessoas diretamente.",
        relationships:
          "Você tende a proteger e impulsionar quem está perto de você, incentivando que cresçam. O ponto de atenção é dividir também o controle — nem toda relação precisa ter você conduzindo.",
        professional:
          "Você rende mais em posições que pedem decisão, direção e responsabilidade sobre resultados. Cargos de coordenação ou liderança tendem a trazer à tona o seu melhor desempenho.",
      },
    },
    CON: {
      key: "CON",
      name: "O Conector",
      teaser:
        "Suas decisões e ações são guiadas pelas pessoas ao seu redor. Você valoriza vínculos verdadeiros, escuta com atenção e cria conexões que fazem os outros se sentirem compreendidos.",
      fullReport: {
        decisions:
          "Você decide levando em conta como a escolha afeta as pessoas envolvidas. Busca opiniões de quem confia antes de fechar posição, o que traz decisões mais equilibradas, mas pode atrasar quando a resposta precisa vir só de você.",
        pressure:
          "Sob pressão, você busca apoio — conversar com alguém ajuda a organizar o que fazer. Isso evita decisões isoladas, mas é importante também confiar no seu próprio julgamento quando não há tempo para consultar ninguém.",
        communication:
          "Você se comunica com atenção genuína ao que o outro sente, criando espaço para que as pessoas se abram. O cuidado é não deixar de expressar suas próprias necessidades enquanto cuida das dos outros.",
        strengths:
          "Empatia, escuta ativa e capacidade de criar vínculos verdadeiros rapidamente. As pessoas se sentem à vontade perto de você, o que te torna importante em qualquer grupo.",
        attention:
          "Priorizar o bem-estar dos outros o tempo todo pode fazer você deixar suas próprias prioridades em segundo plano. Vale lembrar que cuidar de si também importa.",
        relationships:
          "Relacionamentos são uma das áreas onde você mais investe energia — presença, escuta e lealdade. O desafio é não medir seu valor só pelo quanto agrada os outros.",
        professional:
          "Você se destaca em funções que envolvem pessoas: times, atendimento, mediação, gestão de relacionamentos. Ambientes muito isolados tendem a não trazer seu melhor desempenho.",
      },
    },
    ANA: {
      key: "ANA",
      name: "O Analista",
      teaser:
        "Você presta atenção aos detalhes que passam despercebidos por outras pessoas. Prefere organização, consistência e cuidado a decisões apressadas, o que te torna alguém em quem se pode confiar para lidar com o que é complexo.",
      fullReport: {
        decisions:
          "Você decide depois de examinar os detalhes com cuidado. Prefere reunir informação suficiente a arriscar no escuro, o que reduz erros, mas pode significar demorar demais em decisões que já tinham dados suficientes.",
        pressure:
          "Sob pressão, você se torna ainda mais focado e organizado, revisando cada ponto antes de agir. Isso evita descuidos, mas pode ser lento demais quando a urgência pede uma resposta imediata.",
        communication:
          "Você se comunica de forma cuidadosa e bem estruturada, escolhendo as palavras com atenção. Isso passa confiança, mas pode soar reservado para quem espera mais espontaneidade.",
        strengths:
          "Atenção aos detalhes, consistência e capacidade de identificar o que passou despercebido por outras pessoas. Você é a referência quando algo precisa ser feito sem erro.",
        attention:
          "A busca por precisão pode virar perfeccionismo, atrasando entregas que já estavam boas o suficiente. Vale definir quando 'bom' já é suficiente.",
        relationships:
          "Você demonstra cuidado através de consistência e atenção aos pequenos detalhes da vida do outro. O ponto de atenção é não deixar a análise excessiva atrapalhar a espontaneidade da relação.",
        professional:
          "Você rende mais em funções que pedem precisão, organização e revisão cuidadosa: controle de qualidade, planejamento, dados, processos. Ambientes desorganizados tendem a gerar desconforto.",
      },
    },
  },

  /* Categorias mostradas como "bloqueadas" no resultado parcial (mesmos
   * rótulos para todos os arquétipos). O "key" de cada uma corresponde à
   * chave usada em profiles.<ARQUETIPO>.fullReport abaixo — é o texto
   * completo, liberado em relatorio.html após a compra. */
  lockedInsights: [
    { key: "decisions", label: "Como você toma decisões" },
    { key: "pressure", label: "Como você reage sob pressão" },
    { key: "communication", label: "Como você se comunica" },
    { key: "strengths", label: "Seus principais pontos fortes" },
    { key: "attention", label: "Seus pontos de atenção" },
    { key: "relationships", label: "Como você funciona em relacionamentos" },
    { key: "professional", label: "Seu estilo profissional" },
  ],

  /* ---------------------------------------------------------------------
   * PERGUNTAS
   * Cada opção soma 1 ponto para o "profile" indicado. O perfil
   * predominante é o que acumula mais pontos ao final.
   * ------------------------------------------------------------------- */
  questions: [
    {
      text: "Quando você precisa tomar uma decisão importante, o que costuma fazer primeiro?",
      options: [
        { text: "Analiso todas as possibilidades antes de escolher", profile: "EST" },
        { text: "Penso no que parece mais certo naquele momento", profile: "CRI" },
        { text: "Converso com alguém de confiança", profile: "CON" },
        { text: "Decido rapidamente e ajusto depois", profile: "LID" },
      ],
    },
    {
      text: "Ao planejar um projeto novo, o que mais te motiva?",
      options: [
        { text: "Ter um passo a passo bem definido", profile: "ANA" },
        { text: "Explorar possibilidades ainda não testadas", profile: "EXP" },
        { text: "Imaginar formas diferentes de fazer", profile: "CRI" },
        { text: "Já visualizar o resultado final e correr atrás dele", profile: "LID" },
      ],
    },
    {
      text: "Em um relacionamento próximo, o que você mais valoriza?",
      options: [
        { text: "Confiança construída aos poucos, com consistência", profile: "ANA" },
        { text: "Trocas verdadeiras e presença no dia a dia", profile: "CON" },
        { text: "Liberdade para ser quem eu sou", profile: "EXP" },
        { text: "Crescer junto e se desafiar mutuamente", profile: "LID" },
      ],
    },
    {
      text: "No trabalho, você se sente mais produtivo quando...",
      options: [
        { text: "Segue um método claro, passo a passo", profile: "EST" },
        { text: "Tem liberdade para testar coisas novas", profile: "EXP" },
        { text: "Pode criar algo do zero", profile: "CRI" },
        { text: "Está liderando ou coordenando pessoas", profile: "LID" },
      ],
    },
    {
      text: "Sob pressão, como você costuma reagir?",
      options: [
        { text: "Fico mais focado e organizado", profile: "ANA" },
        { text: "Busco apoio de outras pessoas", profile: "CON" },
        { text: "Tento pensar em soluções fora do comum", profile: "CRI" },
        { text: "Assumo o controle da situação", profile: "LID" },
      ],
    },
    {
      text: "Como você lida com mudanças inesperadas?",
      options: [
        { text: "Prefiro entender o que está acontecendo antes de agir", profile: "EST" },
        { text: "Me adapto rápido e sigo em frente", profile: "EXP" },
        { text: "Fico animado com as novas possibilidades", profile: "CRI" },
        { text: "Reorganizo meus planos imediatamente", profile: "ANA" },
      ],
    },
    {
      text: "Diante de um conflito, o que você costuma fazer?",
      options: [
        { text: "Busco entender os dois lados com calma", profile: "CON" },
        { text: "Procuro uma solução prática e rápida", profile: "LID" },
        { text: "Analiso os fatos antes de opinar", profile: "EST" },
        { text: "Reviso os detalhes da situação com atenção", profile: "ANA" },
      ],
    },
    {
      text: "Quando está em grupo, qual papel você assume naturalmente?",
      options: [
        { text: "O que organiza as tarefas", profile: "ANA" },
        { text: "O que motiva e direciona os outros", profile: "LID" },
        { text: "O que traz ideias diferentes", profile: "CRI" },
        { text: "O que cuida para que todos se sintam bem", profile: "CON" },
      ],
    },
    {
      text: "Como você costuma resolver um problema difícil?",
      options: [
        { text: "Pesquisando e reunindo o máximo de informação", profile: "EST" },
        { text: "Tentando abordagens que ninguém pensou antes", profile: "CRI" },
        { text: "Perguntando pela experiência de outras pessoas", profile: "CON" },
        { text: "Testando algo novo, mesmo sem certeza", profile: "EXP" },
      ],
    },
    {
      text: "Em um evento social novo, o que você costuma fazer?",
      options: [
        { text: "Observo o ambiente antes de me aproximar de alguém", profile: "ANA" },
        { text: "Converso com o maior número de pessoas possível", profile: "CON" },
        { text: "Busco pessoas que compartilham meus interesses", profile: "EST" },
        { text: "Aproveito para conhecer algo ou alguém inesperado", profile: "EXP" },
      ],
    },
    {
      text: "Como você define seus objetivos?",
      options: [
        { text: "Com metas claras e prazos definidos", profile: "EST" },
        { text: "Deixo espaço para mudar de direção", profile: "EXP" },
        { text: "Sonho grande e vou ajustando no caminho", profile: "CRI" },
        { text: "Penso em como isso impacta as pessoas ao redor", profile: "CON" },
      ],
    },
    {
      text: "O que mais te incomoda quando você erra?",
      options: [
        { text: "Perder tempo ou recursos", profile: "EST" },
        { text: "Decepcionar pessoas que confiam em mim", profile: "CON" },
        { text: "Não ter tentado o suficiente", profile: "EXP" },
        { text: "Ter deixado passar um detalhe importante", profile: "ANA" },
      ],
    },
    {
      text: "Como está normalmente o seu espaço de trabalho ou sua rotina?",
      options: [
        { text: "Sigo listas e sistemas bem definidos", profile: "ANA" },
        { text: "Deixo tudo flexível, mudo conforme a necessidade", profile: "EXP" },
        { text: "Tenho ideias, anotações e referências espalhadas", profile: "CRI" },
        { text: "Está sempre voltado para metas e resultados", profile: "LID" },
      ],
    },
    {
      text: "Como as pessoas costumam descrever sua forma de se comunicar?",
      options: [
        { text: "Direta e objetiva", profile: "EST" },
        { text: "Calorosa e atenciosa", profile: "CON" },
        { text: "Cuidadosa e bem estruturada", profile: "ANA" },
        { text: "Confiante e decidida", profile: "LID" },
      ],
    },
    {
      text: "Quando um plano não sai como esperado, você...",
      options: [
        { text: "Refaço o plano com mais cuidado", profile: "ANA" },
        { text: "Busco uma nova direção com entusiasmo", profile: "EXP" },
        { text: "Decido rapidamente o próximo passo", profile: "LID" },
        { text: "Penso em uma solução criativa e diferente", profile: "CRI" },
      ],
    },
    {
      text: "Quando participa de um projeto em equipe, o que você mais contribui?",
      options: [
        { text: "Uma visão clara do que precisa ser feito e como organizar", profile: "EST" },
        { text: "Ideias diferentes para resolver o que está travado", profile: "CRI" },
        { text: "Energia para manter todo mundo motivado", profile: "LID" },
        { text: "Cuidado para revisar os detalhes antes da entrega", profile: "ANA" },
      ],
    },
    {
      text: "Depois de receber uma crítica ao seu trabalho, o que você costuma fazer?",
      options: [
        { text: "Já penso em uma forma diferente de fazer da próxima vez", profile: "EXP" },
        { text: "Converso com quem criticou para entender melhor o ponto de vista", profile: "CON" },
        { text: "Analiso se a crítica realmente faz sentido antes de mudar algo", profile: "EST" },
        { text: "Reviso cada detalhe para não repetir o mesmo erro", profile: "ANA" },
      ],
    },
  ],

  /* ---------------------------------------------------------------------
   * OFERTA / LOW TICKET
   * ------------------------------------------------------------------- */
  offer: {
    headline: "Quer descobrir seu arquétipo completo?",
    subheadline: "Receba uma análise mais detalhada baseada nas suas respostas.",
    productName: "Relatório Completo do Arquétipo",
    priceFrom: "R$ 29,90",
    priceNow: "R$ 14,90",
    ctaText: "QUERO VER MEU RELATÓRIO COMPLETO",
    trustNotes: [
      "Pagamento seguro",
      "Compra única",
      "Você receberá seu relatório após a confirmação do pagamento.",
    ],
    // URL de checkout do produto na Kiwify.
    checkoutUrl: "https://pay.kiwify.com.br/7vfSHui",
    // Contador de urgência real e opcional. Deixe enabled:false enquanto
    // não houver uma promoção com prazo verdadeiro.
    countdown: {
      enabled: false,
      endsAtISO: "", // ex: "2026-09-05T23:59:59-03:00"
      label: "Oferta por tempo limitado",
    },
  },

  /* ---------------------------------------------------------------------
   * DEPOIMENTOS
   * -----------------------------------------------------------------------
   * Só ative com depoimentos REAIS de quem comprou o relatório. Nunca
   * invente nomes, notas ou textos — depoimento fabricado é o mesmo
   * problema ético/legal de estatística fabricada (ver offer.countdown e
   * o campo socialProof em "landing"): pode violar as políticas de
   * anúncio do Meta/Google e quebra a confiança do público.
   *
   * Formato de cada item quando houver depoimentos reais:
   *   { name: "Nome da pessoa", stars: 5, quote: "O que ela disse" }
   * ------------------------------------------------------------------- */
  testimonials: {
    enabled: false,
    items: [],
  },

  /* ---------------------------------------------------------------------
   * ENTREGA DO RELATÓRIO APÓS A COMPRA
   * -----------------------------------------------------------------------
   * Ao clicar em comprar, o site salva o arquétipo da pessoa no localStorage
   * do navegador dela e também anexa "?perfil=XXX" na URL da Kiwify. Depois
   * do pagamento aprovado, configure no painel da Kiwify (nas configurações
   * do produto) a "URL de redirecionamento após a compra" apontando para:
   *
   *   https://SEUDOMINIO.com.br/relatorio.html
   *
   * A página relatorio.html lê o arquétipo (da URL ou do localStorage,
   * nessa ordem de prioridade) e libera automaticamente o conteúdo
   * completo daquele arquétipo — sem precisar de servidor/backend.
   * ------------------------------------------------------------------- */
  delivery: {
    profileQueryParam: "perfil",
    reportPageUrl: "relatorio.html",
    // Mesma chave usada por app.js (resultado) e relatorio.js (entrega).
    resultStorageKey: "quizArquetipos.lastResult.v1",
  },

  /* ---------------------------------------------------------------------
   * CONFIANÇA / RODAPÉ
   * ------------------------------------------------------------------- */
  trust: {
    aboutTitle: "Sobre o teste",
    aboutText:
      "O resultado é uma experiência de autoconhecimento baseada nas suas respostas e não substitui avaliação psicológica ou profissional.",
    contactEmail: "contato@seudominio.com.br",
  },

  /* ---------------------------------------------------------------------
   * TRACKING
   * Insira seus IDs reais abaixo. Enquanto estiverem vazios, os eventos
   * são apenas registrados no console (modo debug) e nenhum script
   * externo é carregado.
   * ------------------------------------------------------------------- */
  tracking: {
    metaPixelId: "", // ex: "1234567890123456"
    googleAnalyticsId: "", // ex: "G-XXXXXXXXXX"
    googleTagManagerId: "", // ex: "GTM-XXXXXXX"
    debug: true,
  },
};
