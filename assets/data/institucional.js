/* ==========================================================================
   Escala360 — Fonte Única de Conteúdo Institucional
   Compatibilidade: script clássico (window.ESCALA360_INSTITUCIONAL)
   Uso: compartilhado entre páginas públicas (Etapa 3) e index.html (Etapa 4),
        sem depender de React, bundler ou requisições de rede.
   ========================================================================== */
(function (global) {
  'use strict';

  const APP_META = {
    name: 'Escala360',
    tagline: 'Gestão inteligente de escalas',
    subtitle: 'Controle operacional de efetivo, turnos, folgas, férias, horas extras e feriados.',
    version: '6.53',
    lastReview: '26 de dezembro de 2026',
    contactEmail: 'suporte.escala360@gmail.com',
    contactNote: 'Canal oficial de atendimento e suporte do Escala360.',
    publicNav: [
      { id: 'apresentacao', label: 'Apresentação', href: './apresentacao.html' },
      { id: 'sobre', label: 'Sobre', href: './sobre.html' },
      { id: 'funcionalidades', label: 'Funcionalidades', href: './funcionalidades.html' },
      { id: 'ajuda', label: 'Ajuda', href: './ajuda.html' },
      { id: 'versoes', label: 'Versões', href: './versoes.html' }
    ],
    footerLinks: [
      { id: 'apresentacao', label: 'Apresentação', href: './apresentacao.html' },
      { id: 'sobre', label: 'Sobre o sistema', href: './sobre.html' },
      { id: 'funcionalidades', label: 'Funcionalidades', href: './funcionalidades.html' },
      { id: 'ajuda', label: 'Ajuda e Suporte', href: './ajuda.html' },
      { id: 'versoes', label: 'Versões', href: './versoes.html' },
      { id: 'privacidade', label: 'Privacidade', href: './privacidade.html' },
      { id: 'termos', label: 'Termos de Serviço', href: './termos.html' }
    ]
  };

  const ABOUT_SECTIONS = {
    intro: {
      title: 'O que é o Escala360',
      summary: 'O Escala360 é um aplicativo web progressivo (PWA) desenvolvido para apoiar a gestão diária de efetivo e escalas de trabalho em operações contínuas e administrativas, funcionando diretamente no navegador do celular ou computador — inclusive sem sinal de internet.',
      highlights: [
        { label: 'Escalas suportadas', value: '4x4, 6x3 e ADM' },
        { label: 'Ciclo de medição', value: 'Dia 16 ao dia 15' },
        { label: 'Uso sem internet', value: 'PWA offline-first' },
        { label: 'Versão de referência', value: '6.53' }
      ]
    },
    problem: {
      title: 'Qual problema o sistema resolve',
      paragraphs: [
        'Equipes em turno frequentemente controlam presenças, folgas, faltas, férias, permutas e horas extras por meio de anotações em papel, planilhas isoladas e mensagens dispersas. Esse modelo dificulta a conferência diária, gera retrabalho no fechamento do mês e aumenta o risco de erros ao registrar substituições.',
        'O Escala360 reúne a projeção automática de turnos, os lançamentos diários, as verificações auxiliares de jornada (CLT), os feriados e a exportação pronta em Excel (.xlsx) em um único ambiente claro e acessível em campo ou no escritório.'
      ]
    },
    audience: {
      title: 'Público-alvo',
      items: [
        {
          title: 'Supervisores de turno e encarregados',
          text: 'Consultam a posição do dia pelo celular, registram ausências, folgas, férias e horas extras, e avaliam trocas ou coberturas com histórico auditável.'
        },
        {
          title: 'Coordenadores e gerentes',
          text: 'Acompanham indicadores no Dashboard executivo, visualizam múltiplos setores ou unidades e utilizam permissões de edição ou somente leitura.'
        },
        {
          title: 'Equipes administrativas e apoio ao RH',
          text: 'Utilizam a visão mensal do dia 16 ao dia 15 e exportam relatórios estruturados em Excel (.xlsx) e CSV para conferência e fechamento.'
        }
      ]
    },
    objectives: {
      title: 'Objetivos do sistema',
      items: [
        'Reduzir erros manuais na projeção de turnos 4x4 (12hrs), 6x3 e ADM.',
        'Dar visibilidade imediata sobre quem está presente, de folga, ausente ou de férias em qualquer data.',
        'Apoiar decisões de permuta e cobertura com checagens auxiliares de descanso entre jornadas (Art. 66 CLT) e sequência máxima de trabalho.',
        'Facilitar o fechamento mensal de medição (16 a 15) com horas extras de 50% e 100% e comentários nativos no Excel.',
        'Garantir continuidade operacional offline com opções flexíveis de backup e compartilhamento seguro por unidade.'
      ]
    },
    characteristics: {
      title: 'Principais características',
      items: [
        { title: 'Projeção determinística de escalas', text: 'Regras fixas para 4x4 (letras A, B, C e D), 6x3 (letras A, B e C) e ADM (07h–17h).' },
        { title: 'Interface mobile e desktop', text: 'Barra inferior fixa ou menu retrátil no celular; navegação lateral no computador; tema claro e tema noturno.' },
        { title: 'Validação auxiliar CLT', text: 'Verificação de interjornada mínima (11h), limite de dias/noites seguidas e mesma função nas trocas.' },
        { title: 'Relatórios sem retrabalho', text: 'Exportação nativa de Excel (.xlsx) com 3 abas, cores por status e comentários de observação e HE.' }
      ]
    },
    offlineAndSync: {
      title: 'Funcionamento local, offline, sincronização e backup',
      paragraphs: [
        'Sem login, o Escala360 opera em modo totalmente local: os dados ficam salvos no armazenamento local do navegador (localStorage) do próprio dispositivo, e o Service Worker permite abrir o aplicativo mesmo sem conexão com a internet.',
        'Quando o usuário opta por criar ou conectar uma conta verificada (via Firebase Authentication), é possível sincronizar a unidade entre aparelhos e compartilhar acesso com colegas por códigos de convite específicos (Cloud Firestore). Também há até 3 cópias de restauração na nuvem por unidade, independentes do Google Drive.',
        'O vínculo opcional com Google Drive utiliza escopo restrito (drive.file) e encontra-se atualmente liberado apenas para a conta administradora autorizada durante a fase de testes.'
      ]
    },
    technology: {
      title: 'Tecnologia utilizada',
      items: [
        { label: 'Interface', value: 'HTML5, CSS3 (Design System próprio com tokens) e JavaScript puro.' },
        { label: 'Servidor web', value: 'Node.js com Express 5 e cabeçalhos de segurança HTTP.' },
        { label: 'Offline / PWA', value: 'Web App Manifest e Service Worker com estratégia network-first (fallback em cache).' },
        { label: 'Visualizações', value: 'ApexCharts (local) para os gráficos do Dashboard e geração nativa de planilhas .xlsx.' },
        { label: 'Nuvem opcional', value: 'Firebase Authentication, Cloud Firestore com regras por unidade e Google Drive API v3 (restrito).' }
      ]
    }
  };

  const FEATURES_LIST = [
    {
      id: 'escalas',
      icon: 'grid',
      title: 'Gestão de escalas',
      description: 'Projeção automática das escalas 4x4 (12hrs) com letras A, B, C e D (2 diurnos 07h–19h, 2 noturnos 19h–07h e 4 folgas), 6x3 com letras A, B e C (3 manhãs 07h–15h, 3 tardes 15h–23h e 3 folgas) e ADM (07h–17h), com filtros por data, setor, letra, escala e status (PRS, FLG, FLT, FER e ?).'
    },
    {
      id: 'colaboradores',
      icon: 'users',
      title: 'Controle de colaboradores',
      description: 'Cadastro completo com busca por nome, matrícula ou função, inclusão individual, edição, setor/equipe opcional, inativação/reativação preservando o histórico dos meses anteriores e exclusão mediante confirmação.'
    },
    {
      id: 'ocorrencias',
      icon: 'repeat',
      title: 'Ocorrências e histórico',
      description: 'Registro diário de alterações de status e horário com observações, sugestão de cobertura e permutas/trocas com validação auxiliar CLT (interjornada de 11h, sequência máxima e mesma função) e histórico auditável exportável em CSV.'
    },
    {
      id: 'ferias',
      icon: 'calendar',
      title: 'Férias e afastamentos',
      description: 'Lançamento de períodos multi-dias (campo "Até") para FER, FLT, FLG e PRS — atendendo férias, afastamentos ou treinamentos — com alerta discreto de colaboradores próximos ao retorno de férias.'
    },
    {
      id: 'he',
      icon: 'clock',
      title: 'Horas extras',
      description: 'Controle de HE de 50% e 100%, separação entre HE prevista (gerada em feriados/pontes para turnos) e HE manual com confirmação, conversão em HE 100% ou descarte, e escolha entre incluir o tempo no comentário do Excel ou manter apenas o texto livre.'
    },
    {
      id: 'medicao',
      icon: 'file',
      title: 'Medição mensal 16–15',
      description: 'Visão consolidada do ciclo oficial do dia 16 ao dia 15, disponível em modo Individual (calendário ou lista) e Equipe inteira (grade matricial), com destaque visual para HE, trocas de horário e feriados.'
    },
    {
      id: 'feriados',
      icon: 'flag',
      title: 'Feriados e pontes',
      description: 'Cadastro manual ou por importação CSV/XLSX. Para a escala ADM, aplica folga automática (FLG); para turnos 4x4 e 6x3 escalados no dia, calcula a previsão de HE 100%.'
    },
    {
      id: 'dashboard',
      icon: 'dashboard',
      title: 'Indicadores e Dashboard',
      description: 'Aba gerencial opcional (ativada no Painel de Controle) com filtros, KPIs de efetivo e absenteísmo, 4 gráficos interativos (ApexCharts), tabela resumo por equipe/escala e lista de alertas de cobertura.'
    },
    {
      id: 'backup',
      icon: 'save',
      title: 'Backup e restauração',
      description: 'Exportação e restauração de backup local completo em JSON (com validação de estrutura e cópia de segurança pré-restauração), até 3 cópias de restauração na nuvem por unidade, lembretes configuráveis, exportação Excel (.xlsx) em 3 abas e importação/exportação CSV.'
    },
    {
      id: 'nuvem',
      icon: 'cloud',
      title: 'Sincronização em equipe',
      description: 'Criação de unidades na nuvem vinculadas à conta com e-mail verificado, sincronização automática entre celular e computador, aviso de alterações remotas e compartilhamento por códigos de convite.'
    },
    {
      id: 'drive',
      icon: 'drive',
      title: 'Google Drive (restrito na fase de testes)',
      description: 'Conexão opcional gerenciada no Painel de Controle para enviar, listar, sobrescrever, restaurar e excluir arquivos de backup JSON criados pelo próprio app (escopo drive.file). Atualmente liberada apenas para a conta administradora autorizada.'
    },
    {
      id: 'perfis',
      icon: 'shield',
      title: 'Perfis de acesso',
      description: 'Isolamento por unidade com três papéis no Cloud Firestore: Criador (owner — controla membros, códigos e exclusão da unidade), Gestão (supervisor — visualiza e edita) e Outra Supervisão (viewer — somente leitura). A administração global de listagem de contas é restrita à conta administradora verificada.'
    }
  ];

  const HELP_SECTIONS = [
    {
      id: 'primeiros-passos',
      title: '1. Primeiros passos',
      steps: [
        'Abra o Escala360 no navegador (Chrome no Android/PC ou Safari no iPhone).',
        'Para instalar como aplicativo e usar offline: no Chrome, abra o menu e toque em "Instalar aplicativo"; no Safari (iPhone), toque em "Compartilhar" e em "Adicionar à Tela de Início".',
        'Abra o Painel de Controle e preencha "Empresa ou unidade" (opcional, exibido no cabeçalho e relatórios) e "Como quer ser chamado".',
        'Se desejar usar apenas em um aparelho, você pode começar sem criar conta — todos os dados ficam salvos localmente.'
      ]
    },
    {
      id: 'navegacao',
      title: '2. Navegação pelo aplicativo',
      steps: [
        'No computador, o menu fica fixo à esquerda com as abas Escala, Mensal, Cadastro, Feriados, Backup, Dashboard (quando ativado) e o botão Painel de Controle.',
        'No celular e tablet, a barra inferior fixa exibe as principais abas e o botão do Painel de Controle fica no topo. Se preferir, altere para "Menu superior" no Painel de Controle.',
        'No Painel de Controle você também ativa ou desativa o Dashboard executivo, o Modo Gestão (consulta de outras equipes) e o Tema noturno.'
      ]
    },
    {
      id: 'cadastro',
      title: '3. Cadastro de colaboradores',
      steps: [
        'Acesse a aba Cadastro e use a busca para localizar por nome, matrícula ou função.',
        'Toque em "Incluir" para cadastrar um colaborador informando matrícula, nome, função, letra, escala (4x4, 6x3 ou ADM) e setor/equipe (opcional).',
        'Pelo menu de opções (⋮) de cada colaborador você pode editar o cadastro, ver lançamentos, inativar/reativar (preservando histórico de meses anteriores) ou excluir.'
      ]
    },
    {
      id: 'escalas',
      title: '4. Consulta de escalas (dia a dia)',
      steps: [
        'Na aba Escala, escolha a data desejada, navegue dia a dia ou toque em "Hoje".',
        'Use os cartões de status (PRS, FLG, FLT, FER e ?) ou os filtros de Setor, Letra e Escala para refinar a lista.',
        'Toque em um colaborador para alterar status e horário, registrar justificativa, lançar um período multi-dias ou acionar cobertura/troca.'
      ]
    },
    {
      id: 'ocorrencias',
      title: '5. Lançamento de ocorrências e trocas CLT',
      steps: [
        'Ao editar um colaborador, preencha o campo "Até" para lançar períodos de férias (FER), afastamento/falta (FLT), folga (FLG) ou presença/treinamento (PRS).',
        'Use o campo de observação para justificar ocorrências — evite registrar dados médicos, CID ou informações sensíveis.',
        'Na opção de troca ou cobertura, confira as validações auxiliares de descanso mínimo (11h — Art. 66 CLT), limite de dias/noites seguidas e mesma função antes de confirmar. As permutas ficam registradas no histórico.'
      ]
    },
    {
      id: 'horas-extras',
      title: '6. Horas extras (50% e 100%)',
      steps: [
        'Abra o colaborador e escolha lançar ou consultar HE.',
        'Para HE prevista (gerada automaticamente em feriados e pontes para escalas de turno), você pode Confirmar, Converter em HE 100% (evitando soma dupla), Descartar ou Restaurar.',
        'Para HE manual, informe data, tipo, tempo e justificativa. Escolha se o comentário exportado no Excel incluirá o tempo junto ao texto ("Com tempo") ou apenas a justificativa livre ("Só texto").'
      ]
    },
    {
      id: 'medicao',
      title: '7. Medição mensal (dia 16 ao dia 15)',
      steps: [
        'Na aba Mensal, use os botões Anterior e Próximo (ou toque no nome do mês) para escolher a medição desejada.',
        'No modo Individual, consulte os totais do colaborador em Calendário ou Lista e toque em qualquer dia para editar.',
        'No modo Equipe inteira, visualize todos os colaboradores ativos em ordem alfabética (linhas) e os dias de 16 a 15 (colunas). Pontos âmbar indicam HE; a faixa inferior indica troca de horário no turno; datas sublinhadas indicam feriado ou ponte.'
      ]
    },
    {
      id: 'import-export',
      title: '8. Importação e exportação',
      steps: [
        'Na aba Backup, exporte o Fechamento da medição em Excel (.xlsx), que contém as abas Medição, Resumo HE e Lançamentos HE com fórmulas e comentários nativos.',
        'Para importar colaboradores ou feriados em lote, baixe sempre a planilha modelo (CSV), remova as linhas de exemplo e envie o arquivo de volta. O sistema exibe a prévia e sinaliza linha e coluna em caso de erro.',
        'Atenção: arquivos CSV levam apenas o cadastro ou os feriados. Alterações diárias, períodos, HE e histórico só vão no backup completo JSON, nas cópias na nuvem ou no Google Drive.'
      ]
    },
    {
      id: 'backup',
      title: '9. Backup e restauração',
      steps: [
        'Use o Backup local (JSON) na aba Backup para salvar e restaurar todos os dados do app. Antes de restaurar um arquivo, o sistema cria automaticamente uma cópia de segurança pré-restauração no dispositivo.',
        'Configure a frequência do lembrete de backup no Painel de Controle. Um ponto indicador aparece na aba Backup quando há alterações não salvas.',
        'Com conta verificada e unidade ativa na nuvem, utilize também "Cópias na nuvem (até 3)" na aba Backup para criar até 3 pontos de restauração nomeados por unidade, sem depender do Google Drive.'
      ]
    },
    {
      id: 'sincronizacao',
      title: '10. Sincronização em equipe',
      steps: [
        'No Painel de Controle, em Sincronização em equipe, entre com e-mail e senha (ou cadastre-se e confirme o link enviado para o seu e-mail).',
        'Crie sua unidade na nuvem para sincronizar automaticamente entre celular e computador.',
        'Compartilhe o código de "Gestão" (visualiza e edita) ou o código de "Outra Supervisão" (somente visualiza). O criador pode alterar permissões ou remover membros a qualquer momento.'
      ]
    },
    {
      id: 'google-drive',
      title: '11. Google Drive',
      steps: [
        'O bloco "Conexão com Google Drive" fica localizado no Painel de Controle (e não mais escondido dentro da aba Backup).',
        'Durante a fase atual de testes, esse recurso está habilitado apenas para a conta administradora autorizada (e-mail verificado configurado no sistema).',
        'O acesso solicita exclusivamente o escopo drive.file — o app só enxerga os backups JSON criados por ele mesmo — e o token temporário fica apenas na sessão ativa do navegador (sessionStorage).'
      ]
    },
    {
      id: 'problemas-comuns',
      title: '12. Orientações para problemas comuns',
      steps: [
        'O app não atualizou para a versão nova: abra o Painel de Controle e toque em "Buscar atualização" com internet ativa. O cache antigo é limpo automaticamente sem apagar seus dados.',
        'Não consigo gravar na nuvem: verifique se você confirmou o link enviado ao seu e-mail no cadastro e se o seu papel na unidade não é "Outra Supervisão" (somente leitura).',
        'Perdi um arquivo ao importar CSV: confira se o arquivo segue as colunas do modelo oficial e se tem no máximo 10 MB. Em caso de erro, o app indica a linha e coluna exatas.',
        'Vou trocar de celular ou limpar o navegador: se usar modo local, exporte antes um backup JSON na aba Backup. Se usar unidade na nuvem, certifique-se de estar conectado à internet para concluir o envio antes de sair.'
      ]
    }
  ];

  const HELP_FAQ = [
    {
      question: 'Preciso de internet o tempo todo para usar o Escala360?',
      answer: 'Não. Depois de aberto e instalado como aplicativo, o Escala360 funciona offline no celular ou computador. Se houver uma unidade na nuvem conectada, as alterações sincronizam quando a conexão retornar.'
    },
    {
      question: 'Onde configuro o nome da empresa/unidade e o modo de visualização?',
      answer: 'No Painel de Controle. Lá ficam a identificação da operação, o nome de exibição ("Como quer ser chamado"), tema claro/noturno, Dashboard executivo, Modo Gestão, regras CLT, sincronização em equipe e atualização do app.'
    },
    {
      question: 'Qual é a diferença entre Modo Supervisão e Modo Gestão?',
      answer: 'No Modo Supervisão (Consulta de outras equipes desligada), o app foca apenas no seu setor padrão. No Modo Gestão (ligado), libera a visão de todos os setores na Escala e na Medição.'
    },
    {
      question: 'Outras contas podem fazer backup na nuvem sem Google Drive?',
      answer: 'Sim. Qualquer conta com e-mail verificado vinculada a uma unidade pode salvar até 3 cópias de restauração na nuvem diretamente na aba Backup, sem precisar conectar o Google Drive.'
    },
    {
      question: 'Posso usar a minha própria conta do Google Drive?',
      answer: 'Durante a fase atual de testes, a conexão com Google Drive está liberada apenas para a conta administradora autorizada no Firebase. As demais contas contam com backup local JSON, exportação Excel e até 3 cópias na nuvem por unidade.'
    },
    {
      question: 'Como entro em contato em caso de dúvidas ou suporte?',
      answer: 'Utilize o canal oficial de atendimento e suporte do Escala360: suporte.escala360@gmail.com.'
    }
  ];

  const CHANGELOG = [
    {
      version: '6.53',
      label: 'Versão atual de referência',
      summary: 'Etapa 4 — Aplicação do Design System Corporativo Moderno no aplicativo operacional e central Sobre e Ajuda interna.',
      changes: [
        'Integração de tokens.css e components.css em index.html com paleta oficial azul-marinho (#0B1F3A), azul-petróleo (#0E6F7C), fundo (#F3F6F9) e superfícies (#FFFFFF), preservando tipografia Inter e ícones SVG.',
        'Remoção do tema grafite isolado do Painel de Controle, padronização dos acentos de azul-royal para azul-petróleo (incluindo gráficos ApexCharts) e eliminação de fundos fixos claros que prejudicavam o tema noturno em listas e na grade Mensal.',
        'Inclusão da seção interna "Sobre e Ajuda" no Painel de Controle e modal institucional offline consumindo assets/data/institucional.js e assets/js/institutional.js (sem duplicação de texto).',
        'Renomeação do rótulo curto da aba Dashboard para "Indicadores" na navegação mobile e ajuste de área de toque na barra inferior.',
        'Regras operacionais, armazenamento local, ciclo de medição 16–15, Firebase/Firestore, Google Drive e limite de 3 cópias na nuvem integralmente preservados.'
      ]
    },
    {
      version: '6.52',
      label: 'Registro comprovado anterior',
      summary: 'Remoção da página separada de Novidades e ampliação da Apresentação para um guia passo a passo de 10 slides para novos usuários.',
      changes: [
        'Remoção da página de Novidades e de todos os links que apontavam para ela no aplicativo, no servidor e no cache offline.',
        'Reformulação da Apresentação em 10 slides com mapa das abas, exemplo de planilha de importação, prévia de comentários de HE no Excel, dúvidas rápidas e navegação por botões/toque.',
        'Etapa 2 e Etapa 3 de evolução estrutural: criação da fundação do Design System Corporativo Moderno e da Central Institucional compartilhada (Sobre, Funcionalidades, Ajuda, Versões, Privacidade e Termos).'
      ]
    },
    {
      version: '6.51',
      label: 'Registro comprovado anterior',
      summary: 'Publicação inicial da página de apresentação do aplicativo.',
      changes: [
        'Criação da página inicial de apresentação (7 slides) com quatro imagens ilustrativas em assets/apresentacao/.',
        'Registro das rotas públicas da apresentação e das imagens no servidor Express.'
      ]
    },
    {
      version: '6.50',
      label: 'Registro comprovado anterior',
      summary: 'Introdução das cópias de restauração na nuvem por unidade.',
      changes: [
        'Adição do recurso "Cópias na nuvem (até 3)" por unidade no Cloud Firestore (slots fixos slot_1, slot_2 e slot_3), permitindo backup na nuvem sem depender do Google Drive.',
        'Atualização do esquema e das regras de segurança do Firestore para validar cada cópia salva e restaurada.'
      ]
    },
    {
      version: '6.49',
      label: 'Registro comprovado anterior',
      summary: 'Reorganização do Painel de Controle com blocos dedicados.',
      changes: [
        'Criação do bloco dedicado "Conexão com Google Drive" no Painel de Controle (substituindo seção recolhível anterior).',
        'Inclusão do bloco administrativo de visualização das contas cadastradas no aplicativo, restrito à conta administradora verificada.'
      ]
    },
    {
      version: '6.48',
      label: 'Registro comprovado anterior',
      summary: 'Restrição de acesso ao vínculo com Google Drive durante fase de testes.',
      changes: [
        'Ocultação do botão de login com Google na tela inicial.',
        'Restrição do vínculo e exibição do Google Drive exclusivamente ao e-mail autorizado na fase de testes.'
      ]
    }
  ];

  const PRIVACY_SECTIONS = {
    updatedAt: '26 de dezembro de 2026',
    intro: 'Esta Política de Privacidade explica de forma transparente como o Escala360 trata os dados operacionais e de conta quando utilizado no modo local (offline) ou com os recursos opcionais de nuvem.',
    summary: 'Resumo: o Escala360 funciona diretamente no seu navegador (inclusive offline). Quando você opta por ativar a Sincronização em Equipe, as Cópias na Nuvem ou o Backup no Google Drive (restrito à conta autorizada na fase de testes), os dados trafegam por HTTPS para os serviços Google/Firebase com isolamento por unidade e controle de permissões.',
    legalReviewNote: 'Aviso de governança: antes de uso corporativo amplo com terceiros, recomenda-se validação jurídica formal deste texto (enquadramento de controlador/operador na LGPD, prazo de retenção, base legal para dados de colaboradores e identificação formal do encarregado/DPO).',
    sections: [
      {
        title: '1. Dados armazenados localmente (modo offline)',
        paragraphs: [
          'Os cadastros de colaboradores (matrícula, nome, função, setor/equipe opcional, letra e escala), alterações de turno, permutas, períodos, feriados, horas extras (HE), histórico/auditoria e preferências do dispositivo são gravados no armazenamento local (localStorage) do navegador utilizado.'
        ],
        bullets: [
          'Sem sincronização ativa, nenhum dado operacional sai do seu aparelho.',
          'Ao limpar os dados do navegador, desinstalar o app ou trocar de aparelho, os registros locais podem ser apagados caso não haja backup prévio ou unidade sincronizada.',
          'Em computadores ou tablets compartilhados, recomendamos sair da conta e limpar o armazenamento local caso outras pessoas não autorizadas utilizem o mesmo navegador.',
          'Recomendamos não registrar dados médicos, CID, atestados detalhados ou informações sensíveis nos campos de observação.'
        ]
      },
      {
        title: '2. Autenticação, Sincronização em Equipe e Cópias na Nuvem (opcional)',
        paragraphs: [
          'No Painel de Controle, você pode entrar com e-mail e senha (ou Conta Google, quando disponível) via Firebase Authentication para criar ou acessar unidades compartilhadas no Cloud Firestore:'
        ],
        bullets: [
          'Verificação de e-mail obrigatória: o acesso de leitura e gravação na nuvem só é liberado para contas com e-mail verificado.',
          'Dados de conta tratados: identificador técnico da conta (uid), nome de exibição informado, e-mail autenticado (opcionalmente salvo no perfil para identificação administrativa) e vínculo com as unidades às quais você pertence. Senhas criadas com e-mail/senha são gerenciadas diretamente pelo Firebase Authentication e nunca ficam visíveis ou armazenadas no código do aplicativo.',
          'Isolamento e perfis de acesso: cada unidade na nuvem possui um espaço isolado, acessível apenas ao seu criador e aos membros convidados por código específico: Gestão — Gerência/Coordenação (visualiza e edita) ou Outra Supervisão (somente visualiza). A listagem geral de perfis cadastrados no aplicativo é restrita à conta administradora verificada.',
          'Cópias na nuvem por unidade: membros editores podem gravar até 3 pontos de restauração sob demanda (slot_1, slot_2 e slot_3) dentro da própria unidade no Cloud Firestore, sem depender do Google Drive.',
          'Rastreabilidade operacional: a nuvem registra o identificador e nome do último usuário autenticado que atualizou a escala ou criou uma cópia na unidade, bem como o histórico de auditoria de permutas.'
        ]
      },
      {
        title: '3. Uso opcional do Google Drive para backup',
        paragraphs: [
          'No Painel de Controle, existe o bloco dedicado "Conexão com Google Drive". Durante a fase atual de testes, essa integração está restrita à conta administradora autorizada no Firebase. Quando utilizada, solicita login Google com escopo restrito:'
        ],
        bullets: [
          'Permissão utilizada: https://www.googleapis.com/auth/drive.file — permite exclusivamente criar, listar, ler, atualizar e excluir os arquivos de backup JSON criados pelo próprio Escala360. O aplicativo não acessa outros arquivos, fotos, e-mails ou pastas do seu Google Drive.',
          'Token de acesso: a credencial temporária do Google Drive é mantida apenas na sessão ativa do navegador (sessionStorage); ela não é gravada permanentemente no localStorage e é descartada ao sair da conta ou fechar a aba/navegador.',
          'Ações sob demanda: o envio, sobrescrita, restauração e exclusão no Drive ocorrem somente mediante ação e confirmação explícita do usuário.'
        ]
      },
      {
        title: '4. Compromisso de Uso Limitado (Google API)',
        paragraphs: [
          'O uso e a transferência de informações recebidas das APIs do Google pelo Escala360 seguem integralmente a Google API Services User Data Policy, incluindo os requisitos de Uso Limitado (Limited Use):'
        ],
        bullets: [
          'Os dados obtidos via Google Drive e autenticação Google são usados unicamente para autenticação, sincronização solicitada e backup/restauração das informações do próprio usuário e de sua unidade autorizada.',
          'Não vendemos, não alugamos e não compartilhamos esses dados com terceiros, anunciantes ou corretores de dados.',
          'Não utilizamos essas informações para publicidade personalizada nem para treinamento de modelos de inteligência artificial.'
        ]
      },
      {
        title: '5. Arquivos exportados e compartilhados',
        paragraphs: [
          'Quando você exporta ou compartilha arquivos pelo app (JSON, CSV ou Excel .xlsx), inclusive pelo menu de compartilhamento do celular (Web Share API), o arquivo é entregue ao destino escolhido por você. Esses arquivos contêm nomes, matrículas e escalas de colaboradores; armazene-os em ambiente seguro e não os publique em locais abertos.'
        ]
      },
      {
        title: '6. Seus direitos e exclusão de dados (LGPD)',
        paragraphs: [
          'Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode gerenciar e remover seus dados diretamente:'
        ],
        bullets: [
          'Dados do aparelho: utilize a opção "Trocar de usuário ou recomeçar" no Painel de Controle para sair da conta e limpar todos os dados locais deste aparelho, ou limpe os dados do site nas configurações do navegador.',
          'Unidades e cópias na nuvem: o criador da unidade pode remover membros, excluir cópias salvas ou excluir sua própria unidade diretamente no aplicativo; qualquer usuário pode sair de uma equipe compartilhada ou desconectar seu dispositivo a qualquer momento.',
          'Backups no Google Drive: exclua os arquivos pela seção do Drive no aplicativo (quando habilitada) ou diretamente no seu Google Drive.',
          'Revogar acesso ao Google: acesse myaccount.google.com/permissions e remova o acesso do Escala360 a qualquer momento.'
        ]
      },
      {
        title: '7. Segurança e alterações desta política',
        paragraphs: [
          'Todas as comunicações com autenticação, banco em nuvem e Google Drive ocorrem por conexão criptografada (HTTPS) e são protegidas por regras de acesso no servidor do banco de dados (Firestore Security Rules) por unidade e nível de permissão. Esta Política pode ser atualizada periodicamente; a data da última revisão estará sempre indicada no topo desta página.'
        ]
      },
      {
        title: '8. Contato',
        paragraphs: [
          'Em caso de dúvidas, solicitações sobre privacidade (LGPD) ou uso corporativo do Escala360, entre em contato pelo e-mail: suporte.escala360@gmail.com.'
        ]
      }
    ]
  };

  const TERMS_SECTIONS = {
    updatedAt: '26 de dezembro de 2026',
    intro: 'Ao utilizar o aplicativo Escala360, seja no modo local ou com sincronização em nuvem, você concorda com estes Termos de Serviço.',
    highlight: 'Atenção trabalhista: as escalas projetadas, validações automáticas de interjornada (Art. 66 CLT), limites de sequência, alertas de adicional noturno, previsões de HE 100% e sugestões de cobertura têm caráter meramente auxiliar. Cabe exclusivamente ao usuário, à supervisão e ao RH da empresa conferir e validar todas as escalas, trocas, jornadas e pagamentos conforme a legislação trabalhista brasileira e os acordos coletivos (ACT/CCT) vigentes.',
    legalReviewNote: 'Nota: estes Termos refletem as condições técnicas atuais da versão 6.53. Para operação comercial em escala, recomenda-se revisão jurídica específica.',
    sections: [
      {
        title: '1. Finalidade e condições de utilização',
        paragraphs: [
          'O Escala360 é uma ferramenta de apoio operacional destinada à organização de efetivo por unidade e setor, consulta de escalas de turno (4x4, 6x3 e ADM), registro de folgas, faltas, férias, feriados, pontes, cobertura, permutas de turno, horas extras (HE) e exportação de relatórios e backups.'
        ]
      },
      {
        title: '2. Contas, perfis de acesso e responsabilidades administrativas',
        bullets: [
          'Para usar a sincronização em equipe e as cópias na nuvem, é necessário autenticar-se com e-mail verificado e senha (ou Conta Google, quando liberada).',
          'O usuário criador da unidade recebe dois códigos de acesso distintos: Gestão — Gerência/Coordenação (visualiza e edita) e Outra Supervisão (somente visualiza), sendo responsável por compartilhar cada código apenas com pessoas autorizadas e manter a lista de membros atualizada.',
          'Em caso de desligamento ou troca de área de um supervisor ou gestor, o criador da unidade deve revogar ou ajustar o acesso imediatamente no Painel de Controle — a revogação retira automaticamente somente a unidade do criador do aparelho do usuário removido.'
        ]
      },
      {
        title: '3. Integridade dos dados, backup e sincronização',
        bullets: [
          'Os registros operacionais são armazenados localmente no navegador/aparelho (permitindo consulta offline) e, quando habilitada a sincronização em equipe, replicados para a unidade conectada na nuvem.',
          'É responsabilidade do usuário e da equipe manter backups periódicos em arquivo JSON local, Excel (.xlsx), nas até 3 cópias na nuvem por unidade ou no Google Drive (quando habilitado) antes de limpar dados do navegador, restaurar arquivos ou realizar alterações em massa.',
          'Não nos responsabilizamos por perdas de dados decorrentes de limpeza do navegador, falha/perda do aparelho, sobrescrita acidental ou ausência de backup prévio.'
        ]
      },
      {
        title: '4. Integração opcional com Google Drive',
        paragraphs: [
          'A conexão com o Google Drive é opcional, fica localizada no Painel de Controle e, na fase atual de testes, está restrita à conta administradora autorizada. Ao utilizá-la, o usuário também está sujeito aos Termos de Serviço do Google. O Escala360 solicita acesso apenas aos arquivos de backup criados por ele próprio, conforme detalhado na Política de Privacidade.'
        ]
      },
      {
        title: '5. Uso responsável e privacidade de terceiros (LGPD)',
        paragraphs: [
          'Ao cadastrar dados de colaboradores ou exportar arquivos (JSON, CSV ou Excel), o usuário declara possuir autorização corporativa e base legal para tratar essas informações no âmbito de sua atividade e compromete-se a:'
        ],
        bullets: [
          'Proteger os arquivos exportados e não publicá-los em locais abertos na internet.',
          'Não registrar dados médicos, diagnósticos ou informações pessoais sensíveis desnecessárias nos campos de observação.',
          'Utilizar o aplicativo de forma lícita e em conformidade com a LGPD (Lei nº 13.709/2018).'
        ]
      },
      {
        title: '6. Disponibilidade e limitações',
        paragraphs: [
          'O Escala360 é fornecido "no estado em que se encontra", sem garantia de funcionamento ininterrupto ou isenção absoluta de erros. Recursos online (autenticação, sincronização em equipe, cópias na nuvem e Google Drive) dependem de conexão com a internet e da disponibilidade dos serviços Google/Firebase.'
        ]
      },
      {
        title: '7. Atualizações nos termos e no aplicativo',
        paragraphs: [
          'Funcionalidades, regras de exibição e estes Termos de Serviço podem ser atualizados a qualquer momento para melhorias técnicas, de segurança ou de conformidade. A versão mais recente estará sempre disponível nesta página e no histórico de versões.'
        ]
      },
      {
        title: '8. Contato',
        paragraphs: [
          'Para dúvidas, suporte ou solicitações relacionadas ao Escala360, entre em contato pelo e-mail: suporte.escala360@gmail.com.'
        ]
      }
    ]
  };

  global.ESCALA360_INSTITUCIONAL = Object.freeze({
    APP_META,
    ABOUT_SECTIONS,
    FEATURES_LIST,
    HELP_SECTIONS,
    HELP_FAQ,
    CHANGELOG,
    PRIVACY_SECTIONS,
    TERMS_SECTIONS
  });
})(window);
