/* ==========================================================================
   Escala 360 — Fonte Única de Conteúdo Institucional
   Compatibilidade: script clássico (window.ESCALA360_INSTITUCIONAL)
   Uso: compartilhado entre páginas públicas e o modal interno Sobre e Ajuda,
        sem depender de bundler ou requisições de rede.
   ========================================================================== */
(function (global) {
  'use strict';

  const APP_META = {
    name: 'Escala 360',
    tagline: 'Gestão inteligente de escalas',
    subtitle: 'Controle operacional de efetivo, turnos, folgas, férias, horas extras e feriados.',
    version: '6.54',
    lastReview: '26 de dezembro de 2026',
    contactEmail: 'suporte.escala360@gmail.com',
    contactNote: 'Canal oficial de atendimento e suporte do Escala 360.',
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

  const NAV_MAP = [
    {
      label: 'Escala',
      description: 'Visão do dia selecionado para consultar quem trabalha, folga, está ausente ou de férias e registrar ocorrências, períodos, HE e trocas.'
    },
    {
      label: 'Mensal',
      description: 'Grade completa do ciclo de medição (dia 16 ao dia 15) nos modos Individual e Equipe inteira, com legenda visual de status, HE, troca de horário e feriado.'
    },
    {
      label: 'Equipe',
      description: 'Cadastro de colaboradores com busca, filtros, inclusão, edição, organização por setor, histórico individual e inativação ou reativação.'
    },
    {
      label: 'Feriados',
      description: 'Cadastro manual de feriados e pontes, com atalho direto para importar planilhas. Aplica folga ao ADM e previsão de HE 100% aos turnos.'
    },
    {
      label: 'Backup',
      description: 'Backup local (JSON) com lembrete configurável, cópias na nuvem (até 3 por unidade), exportação do Excel da medição (.xlsx), listas CSV e importação de planilhas.'
    },
    {
      label: 'Indicadores',
      description: 'Gráficos de presença, absenteísmo, distribuição por turno e alertas de cobertura. Oculta por padrão no menu e ativável a qualquer momento no Painel de Controle.'
    },
    {
      label: 'Painel de Controle',
      description: 'Reúne Preferências, Conta e nuvem (sincronização, convites e Google Drive para conta autorizada), Regras CLT e Sobre e app.'
    },
    {
      label: 'Sobre e Ajuda',
      description: 'Central disponível offline dentro do Painel de Controle com Apresentação, Sobre, Funcionalidades, Ajuda, Privacidade e Termos.'
    }
  ];

  const ABOUT_SECTIONS = {
    intro: {
      title: 'O que é o Escala 360',
      summary: 'O Escala 360 é um aplicativo web instalável desenvolvido para apoiar a gestão diária de efetivo e escalas de trabalho em operações contínuas e administrativas. Funciona diretamente no navegador do celular ou computador, inclusive sem sinal de internet.',
      highlights: [
        { label: 'Escalas suportadas', value: '4x4, 6x3 e ADM' },
        { label: 'Ciclo de medição', value: 'Dia 16 ao dia 15' },
        { label: 'Uso sem internet', value: 'Funciona offline' },
        { label: 'Versão atual', value: '6.54' }
      ]
    },
    problem: {
      title: 'Qual problema o sistema resolve',
      paragraphs: [
        'Equipes em turno costumam controlar presenças, folgas, faltas, férias, permutas e horas extras em papel, planilhas isoladas e mensagens dispersas. Esse modelo dificulta a conferência diária, gera retrabalho no fechamento do mês e aumenta o risco de erros nas substituições.',
        'O Escala 360 centraliza a projeção automática de turnos, os lançamentos diários, as verificações auxiliares de jornada (CLT), os feriados e a exportação pronta em Excel (.xlsx) em um ambiente claro para uso em campo ou no escritório.'
      ]
    },
    audience: {
      title: 'Público-alvo',
      items: [
        {
          title: 'Supervisores de turno e encarregados',
          text: 'Consultam a posição do dia pelo celular, registram ausências, folgas, férias e horas extras e avaliam trocas ou coberturas com histórico organizado.'
        },
        {
          title: 'Coordenadores e gerentes',
          text: 'Acompanham a operação pela aba Indicadores, visualizam múltiplos setores ou unidades e utilizam permissões de edição ou somente leitura.'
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
        'Reduzir erros manuais na projeção de turnos 4x4 (12h), 6x3 e ADM.',
        'Dar visibilidade imediata sobre quem está presente, de folga, ausente ou de férias em qualquer data.',
        'Apoiar decisões de permuta e cobertura com checagens auxiliares de descanso entre jornadas (Art. 66 CLT) e limite de sequência.',
        'Agilizar o fechamento mensal (16 a 15) com horas extras de 50% e 100% e comentários nativos no Excel.',
        'Assegurar continuidade offline com opções simples de backup e compartilhamento por unidade.'
      ]
    },
    characteristics: {
      title: 'Principais diferenciais',
      items: [
        { title: 'Simplicidade no primeiro acesso', text: 'Funciona sem exigir conta e oferece caminhos claros para cadastrar a equipe, importar dados ou entrar em uma unidade.' },
        { title: 'Pronto para celular e computador', text: 'Barra inferior fixa ou menu superior retrátil no celular, barra lateral no computador e temas claro e noturno.' },
        { title: 'Conferência antes de confirmar', text: 'Checagens auxiliares nas trocas e coberturas e prévia detalhada na importação de planilhas.' },
        { title: 'Fechamento organizado', text: 'Planilha Excel (.xlsx) com 3 abas, cores por status e comentários de observação e horas extras.' }
      ]
    },
    offlineAndSync: {
      title: 'Uso offline, conta na nuvem e backups',
      paragraphs: [
        'Sem login, o Escala 360 opera integralmente no próprio aparelho: os dados ficam salvos no navegador e o aplicativo continua abrindo e aceitando lançamentos mesmo sem internet.',
        'Ao criar ou conectar uma conta com e-mail verificado, é possível sincronizar a unidade entre aparelhos, compartilhar acesso por códigos de permissão e salvar até 3 cópias de restauração na nuvem por unidade.',
        'A conexão opcional com Google Drive está atualmente liberada apenas para a conta administradora autorizada durante a fase de testes.'
      ]
    },
    technology: {
      title: 'Plataforma e funcionamento',
      items: [
        { label: 'Acesso', value: 'Direto no navegador do celular, tablet ou computador, com opção de instalação como aplicativo.' },
        { label: 'Disponibilidade', value: 'Funcionamento offline para consulta e lançamentos diários, com atualização sob demanda.' },
        { label: 'Visualização e relatórios', value: 'Gráficos interativos na aba Indicadores e geração nativa de planilhas Excel (.xlsx) e CSV.' },
        { label: 'Armazenamento opcional', value: 'Dados locais no aparelho, sincronização por unidade em nuvem com controle de permissões e backup em arquivo JSON.' }
      ]
    }
  };

  const FEATURES_LIST = [
    {
      id: 'escalas',
      icon: 'grid',
      title: 'Gestão de escalas',
      description: 'Projeção automática das escalas 4x4 (12h, letras A–D: 2 diurnos 07h–19h, 2 noturnos 19h–07h e 4 folgas), 6x3 (letras A–C: 3 manhãs 07h–15h, 3 tardes 15h–23h e 3 folgas) e ADM (07h–17h), com filtros por data, setor, letra, escala e status (PRS, FLG, FLT, FER e ?). Quando não há equipe cadastrada, exibe 3 atalhos rápidos para começar.'
    },
    {
      id: 'colaboradores',
      icon: 'users',
      title: 'Equipe e colaboradores',
      description: 'Na aba Equipe, faça busca por nome, matrícula ou função, inclusão individual, edição, agrupamento por setor (opcional), inativação ou reativação preservando o histórico de meses anteriores e exclusão com confirmação.'
    },
    {
      id: 'ocorrencias',
      icon: 'repeat',
      title: 'Ocorrências e lançamentos',
      description: 'Registro diário de status, horário e observações, com acesso rápido a Fechar e Salvar no celular, sugestão de cobertura e trocas com validação auxiliar CLT (descanso de 11h, limite de sequência e mesma função). Os lançamentos ficam separados em Alterações, Períodos, Horas extras e Histórico.'
    },
    {
      id: 'ferias',
      icon: 'calendar',
      title: 'Férias e afastamentos',
      description: 'Lançamento de períodos contínuos (campo "Até") para FER, FLT, FLG e PRS — atendendo férias, afastamentos ou treinamentos — com alerta discreto para colaboradores próximos ao retorno de férias.'
    },
    {
      id: 'he',
      icon: 'clock',
      title: 'Horas extras',
      description: 'Controle de HE de 50% e 100%, separando HE prevista (gerada em feriados e pontes para turnos) e HE manual. Permite confirmar, converter em HE 100% ou descartar, e escolher entre exibir o tempo junto ao texto ou apenas a justificativa no Excel.'
    },
    {
      id: 'medicao',
      icon: 'file',
      title: 'Medição mensal 16–15',
      description: 'Na aba Mensal, acompanhe o ciclo oficial do dia 16 ao dia 15 nos modos Individual (calendário ou lista) e Equipe inteira (grade completa), com legenda visual compacta para PRS, FLG, FLT, FER, HE, troca de horário e feriado.'
    },
    {
      id: 'feriados',
      icon: 'flag',
      title: 'Feriados e pontes',
      description: 'Cadastro manual ou importação de planilha pelo atalho direto "Importar planilha" (que leva à seção correta no Backup). Aplica folga automática (FLG) para ADM e previsão de HE 100% para turnos 4x4 e 6x3 escalados no dia.'
    },
    {
      id: 'dashboard',
      icon: 'dashboard',
      title: 'Indicadores',
      description: 'Disponível por padrão no menu principal (pode ser ocultado no Painel de Controle). Reúne filtros, indicadores de efetivo e absenteísmo, 4 gráficos interativos, resumo por equipe/escala e alertas de cobertura.'
    },
    {
      id: 'backup',
      icon: 'save',
      title: 'Backup e exportação',
      description: 'Backup local completo em JSON com validação, lembrete configurável na própria aba Backup e opção para desfazer a última restauração. Inclui até 3 cópias na nuvem por unidade, Excel da medição (.xlsx) em 3 abas e importação/exportação CSV.'
    },
    {
      id: 'nuvem',
      icon: 'cloud',
      title: 'Conta e nuvem',
      description: 'Disponível no Painel de Controle. Permite criar unidades na nuvem vinculadas a conta com e-mail verificado, sincronizar automaticamente entre aparelhos, receber avisos de alterações remotas e compartilhar por códigos de convite.'
    },
    {
      id: 'drive',
      icon: 'drive',
      title: 'Google Drive (fase de testes)',
      description: 'Integração opcional no Painel de Controle para enviar, listar, sobrescrever, restaurar e excluir arquivos de backup JSON criados pelo próprio Escala 360. Atualmente liberada apenas para a conta administradora autorizada.'
    },
    {
      id: 'perfis',
      icon: 'shield',
      title: 'Perfis de acesso',
      description: 'Isolamento por unidade com três níveis: Criador (gerencia membros, códigos e exclusão da unidade), Gestão (visualiza e edita) e Outra Supervisão (somente leitura).'
    }
  ];

  const HELP_SECTIONS = [
    {
      id: 'primeiros-passos',
      title: '1. Primeiros passos',
      steps: [
        'Abra o Escala 360 no navegador (Chrome no Android/PC ou Safari no iPhone). Se ainda não houver equipe cadastrada, escolha na tela inicial entre Cadastrar colaborador, Importar dados ou Entrar em uma equipe.',
        'Para instalar como aplicativo e usar offline: no Chrome, abra o menu e toque em "Instalar aplicativo"; no Safari (iPhone), toque em "Compartilhar" e depois em "Adicionar à Tela de Início".',
        'No Painel de Controle, preencha se desejar "Empresa ou unidade" (exibido no cabeçalho e relatórios) e "Como quero ser chamado", e toque em "Salvar identificação" para gravar os dois campos de uma vez.',
        'Para usar apenas neste aparelho, não é obrigatório criar conta.'
      ]
    },
    {
      id: 'navegacao',
      title: '2. Navegação pelo aplicativo',
      steps: [
        'No computador, o menu lateral exibe Escala, Mensal, Equipe, Feriados, Backup, Indicadores e o botão Painel de Controle.',
        'No celular e tablet, a barra inferior fixa dá acesso rápido às abas e o botão do Painel de Controle fica no topo. Se preferir, mude para "Menu superior" em Painel de Controle → Preferências.',
        'No Painel de Controle, use as categorias Preferências, Conta e nuvem, Regras CLT e Sobre e app (toque em "Mostrar tudo" ou novamente na categoria ativa para voltar à visão completa). Lá você também pode ocultar ou reexibir Indicadores no menu, ativar o Modo Gestão e alternar o Tema noturno.'
      ]
    },
    {
      id: 'cadastro',
      title: '3. Equipe e colaboradores',
      steps: [
        'Acesse a aba Equipe e use a busca para localizar por nome, matrícula ou função.',
        'Toque em "Incluir" para cadastrar matrícula, nome, função, letra, escala (4x4, 6x3 ou ADM) e setor/equipe (opcional). Use as dicas dos campos Matrícula e Férias para padronizar o preenchimento.',
        'Pelo menu de opções (⋮) de cada colaborador você pode editar dados, abrir lançamentos, inativar/reativar (preservando o histórico anterior) ou excluir.'
      ]
    },
    {
      id: 'escalas',
      title: '4. Consulta de escalas (dia a dia)',
      steps: [
        'Na aba Escala, escolha a data desejada, navegue dia a dia ou toque em "Hoje".',
        'Use os cartões de status (PRS, FLG, FLT, FER e ?) ou os filtros de Setor, Letra e Escala para refinar a visualização.',
        'Toque em um colaborador para alterar status e horário, registrar observação e salvar rapidamente pelos botões Fechar e Salvar. Em "Outras ações neste dia" ficam os atalhos para HE, troca de turno, cobertura e retorno à escala prevista.'
      ]
    },
    {
      id: 'ocorrencias',
      title: '5. Ocorrências, períodos e trocas CLT',
      steps: [
        'Ao editar um colaborador, ajuste o campo "Até (opcional)" para lançar um período contínuo de férias (FER), falta/afastamento (FLT), folga (FLG) ou presença/treinamento (PRS).',
        'Use o campo de observação para justificar ocorrências — evite registrar dados médicos, CID ou informações sensíveis.',
        'Em troca ou cobertura, confira as verificações auxiliares de descanso mínimo (11h — Art. 66 CLT), limite de dias/noites seguidas e mesma função antes de confirmar.',
        'Ao abrir "Lançamentos" de um colaborador, os registros aparecem separados em Alterações, Períodos, Horas extras e Histórico.'
      ]
    },
    {
      id: 'horas-extras',
      title: '6. Horas extras (50% e 100%)',
      steps: [
        'Abra o colaborador e toque em "+ HE" ou acesse "Lançamentos" para consultar o total do período.',
        'Para HE prevista (gerada em feriados e pontes para turnos 4x4 e 6x3), é possível Confirmar, Converter em HE 100% (evitando soma dupla), Descartar ou Restaurar.',
        'Para HE manual, informe data, tipo, tempo e justificativa, e escolha se o comentário exportado no Excel incluirá o tempo ("Com tempo") ou apenas o texto livre ("Só texto").'
      ]
    },
    {
      id: 'medicao',
      title: '7. Medição mensal (16 a 15)',
      steps: [
        'Na aba Mensal, use Anterior e Próximo (ou toque no nome do mês) para alternar o ciclo de fechamento.',
        'No modo Individual, confira os totais em Calendário ou Lista e toque em qualquer dia para ajustar.',
        'No modo Equipe inteira, visualize todos os colaboradores ativos por dia. Logo abaixo da grade há uma legenda visual compacta indicando PRS, FLG, FLT, FER, HE, Troca de horário e Feriado.'
      ]
    },
    {
      id: 'import-export',
      title: '8. Importação e exportação',
      steps: [
        'Na aba Backup → Exportar, gere o Excel da medição (.xlsx) com as abas Medição, Resumo HE e Lançamentos HE, fórmulas e comentários nativos.',
        'Para importar colaboradores em lote, acesse Backup → Importar → Importar equipe. Para feriados e pontes, você pode tocar diretamente em "Importar planilha" na aba Feriados.',
        'Baixe sempre a planilha modelo (CSV), remova as linhas de exemplo e envie o arquivo de volta. O Escala 360 mostra uma prévia e aponta linha e coluna caso haja algum erro.',
        'Arquivos CSV levam apenas cadastros ou feriados. Alterações diárias, períodos, HE e histórico são salvos somente no backup local (JSON), nas cópias na nuvem ou no Google Drive.'
      ]
    },
    {
      id: 'backup',
      title: '9. Backup e restauração',
      steps: [
        'Na aba Backup → Backup local, exporte e restaure o arquivo .json com todos os dados do aplicativo. Após uma restauração, fica disponível a opção "Desfazer última restauração".',
        'A frequência do lembrete de backup é configurada na própria aba Backup. Um ponto indicador aparece no menu quando há alterações ainda não salvas em backup.',
        'Com conta verificada e unidade ativa na nuvem, use também "Cópias na nuvem" (até 3 pontos de restauração nomeados por unidade), sem depender do Google Drive.'
      ]
    },
    {
      id: 'sincronizacao',
      title: '10. Conta e nuvem',
      steps: [
        'Abra Painel de Controle → Conta e nuvem para entrar com e-mail e senha ou criar sua conta e confirmar o link enviado ao seu e-mail.',
        'Crie uma unidade na nuvem para manter os dados sincronizados automaticamente entre celular e computador.',
        'Compartilhe o código de "Gestão" (visualiza e edita) ou o código de "Outra Supervisão" (somente leitura). O criador pode alterar permissões ou remover membros quando necessário.'
      ]
    },
    {
      id: 'google-drive',
      title: '11. Google Drive',
      steps: [
        'Quando habilitado para a conta, o bloco "Google Drive" fica em Painel de Controle → Conta e nuvem, com gerenciamento completo na aba Backup.',
        'Durante a fase atual de testes, essa integração está liberada apenas para a conta administradora autorizada.',
        'O aplicativo acessa exclusivamente os arquivos de backup JSON criados por ele próprio, mediante confirmação explícita de cada ação.'
      ]
    },
    {
      id: 'problemas-comuns',
      title: '12. Problemas comuns',
      steps: [
        'O app não atualizou: abra Painel de Controle → Sobre e app e toque em "Buscar atualização" com internet ativa. Seus dados locais são preservados.',
        'Não consigo gravar na nuvem: confirme se o link de verificação do e-mail foi clicado e se o seu perfil na unidade não é "Outra Supervisão" (somente leitura).',
        'Erro ao importar CSV ou Excel: confira se as colunas seguem o modelo oficial (no Excel, use a aba Cadastro para equipe e Feriados para feriados) e se o arquivo tem até 10 MB.',
        'Vou trocar de celular ou limpar o navegador: no modo local, exporte um backup JSON na aba Backup antes da troca. Com unidade na nuvem, confirme que há internet para concluir o envio antes de sair.'
      ]
    }
  ];

  const HELP_FAQ = [
    {
      question: 'Preciso de internet o tempo todo para usar o Escala 360?',
      answer: 'Não. Depois de aberto e instalado no aparelho, o Escala 360 funciona offline. Se houver uma unidade conectada em Conta e nuvem, as alterações sincronizam quando a conexão retornar.'
    },
    {
      question: 'Onde configuro o nome da unidade, minha identificação e o tema?',
      answer: 'No Painel de Controle. Em Preferências ficam "Empresa ou unidade" e "Como quero ser chamado" (com botão único "Salvar identificação"), tema claro/noturno, navegação mobile, Indicadores no menu e Modo Gestão.'
    },
    {
      question: 'Qual é a diferença entre Modo Supervisão e Modo Gestão?',
      answer: 'Com "Modo Gestão (outras equipes)" desligado, o aplicativo foca apenas na equipe padrão definida neste aparelho. Ligado, libera todos os setores em Escala e Mensal.'
    },
    {
      question: 'Posso ocultar a aba Indicadores do menu principal?',
      answer: 'Sim. Indicadores vem exibido por padrão para facilitar o acompanhamento, mas você pode ocultá-lo ou reexibi-lo em Painel de Controle → Preferências → Indicadores no menu.'
    },
    {
      question: 'Outras contas podem fazer backup na nuvem sem Google Drive?',
      answer: 'Sim. Qualquer conta com e-mail verificado vinculada a uma unidade pode salvar até 3 cópias de restauração diretamente em Backup → Cópias na nuvem.'
    },
    {
      question: 'Posso usar minha própria conta do Google Drive?',
      answer: 'Durante a fase atual de testes, a conexão com Google Drive está liberada apenas para a conta administradora autorizada. As demais contas contam com backup local JSON, exportação Excel e até 3 cópias na nuvem por unidade.'
    },
    {
      question: 'Como entro em contato para dúvidas ou suporte?',
      answer: 'Utilize o canal oficial de atendimento e suporte do Escala 360: suporte.escala360@gmail.com.'
    }
  ];

  const CHANGELOG = [
    {
      version: '6.54',
      label: 'Versão atual de referência',
      summary: 'Consolidação das melhorias de usabilidade, refinamento institucional e correções visuais, de contraste e responsividade.',
      changes: [
        'Correções de contraste no tema escuro (KPI HE Total e células de colaboradores inativos na grade Mensal), preservando todas as cores de status operacionais.',
        'Ajuste dos campos de formulário móveis para 16px (evitando zoom automático no iOS) e ampliação das áreas de toque em botões secundários e controles de fechar.',
        'Ajustes de responsividade na barra inferior de 6 abas em telas estreitas (360px e 375px), melhor aproveitamento vertical em modo paisagem no celular, reorganização dos Indicadores em desktop 1024px e maior legibilidade da grade Mensal.',
        'Refinamento institucional das páginas públicas e da central offline Sobre e Ajuda, com padronização de nomes e grafia oficial Escala 360.'
      ]
    },
    {
      version: '6.53',
      label: 'Versão anterior',
      summary: 'Refinamento visual Corporativo Moderno, central Sobre e Ajuda offline e melhorias de usabilidade e clareza.',
      changes: [
        'Aplicação da identidade visual Corporativo Moderno com temas claro e noturno em todas as telas operacionais.',
        'Inclusão da central interna Sobre e Ajuda (offline) no Painel de Controle, reunindo Apresentação, Sobre, Funcionalidades, Ajuda, Privacidade e Termos.',
        'Melhorias de experiência: tela inicial guiada com 3 caminhos, modal do colaborador otimizado para celular, legenda visual na grade Mensal, filtros do Painel adaptados ao celular e salvamento unificado de identificação.',
        'Aba Equipe padronizada, Indicadores visível por padrão no menu principal (ocultável no Painel), atalho direto de Feriados para importação e Lançamentos organizados por categoria.',
        'Regras operacionais, ciclo de medição 16–15, backups locais, até 3 cópias na nuvem e Google Drive preservados.'
      ]
    },
    {
      version: '6.52',
      label: 'Versão anterior',
      summary: 'Ampliação da Apresentação para guia interativo de 10 slides e unificação da central institucional.',
      changes: [
        'Remoção da página separada de Novidades e consolidação da comunicação nas páginas institucionais.',
        'Reformulação da Apresentação em 10 slides com mapa das abas, exemplo de planilha de importação, prévia de comentários de HE no Excel e dúvidas rápidas.',
        'Criação da base compartilhada para Sobre, Funcionalidades, Ajuda, Versões, Privacidade e Termos.'
      ]
    },
    {
      version: '6.51',
      label: 'Versão anterior',
      summary: 'Publicação inicial da página de apresentação do Escala 360.',
      changes: [
        'Criação da apresentação inicial em slides com ilustrações de apoio para novos usuários.'
      ]
    },
    {
      version: '6.50',
      label: 'Versão anterior',
      summary: 'Introdução das cópias de restauração na nuvem por unidade.',
      changes: [
        'Adição do recurso Cópias na nuvem (até 3 pontos de restauração por unidade), permitindo backup na nuvem sem depender do Google Drive.'
      ]
    },
    {
      version: '6.49',
      label: 'Versão anterior',
      summary: 'Reorganização do Painel de Controle com blocos dedicados.',
      changes: [
        'Criação do bloco dedicado Google Drive no Painel de Controle.',
        'Inclusão da área administrativa de visualização de contas cadastradas, restrita à conta administradora verificada.'
      ]
    },
    {
      version: '6.48',
      label: 'Versão anterior',
      summary: 'Restrição de acesso ao vínculo com Google Drive durante a fase de testes.',
      changes: [
        'Ocultação do botão de login com Google na tela inicial.',
        'Restrição do vínculo e exibição do Google Drive exclusivamente à conta autorizada na fase de testes.'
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
    legalReviewNote: 'Nota: estes Termos refletem as condições técnicas atuais da versão 6.54. Para operação comercial em escala, recomenda-se revisão jurídica específica.',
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
    NAV_MAP,
    ABOUT_SECTIONS,
    FEATURES_LIST,
    HELP_SECTIONS,
    HELP_FAQ,
    CHANGELOG,
    PRIVACY_SECTIONS,
    TERMS_SECTIONS
  });
})(window);
