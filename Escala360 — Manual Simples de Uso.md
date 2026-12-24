# Escala360 — Manual Simples de Uso

O **Escala360** é um aplicativo para controle de efetivo, escalas de turno, folgas, faltas, férias e horas extras (HE). Ele funciona **offline**, pode ser instalado na tela inicial do celular e salva os dados diretamente no aparelho onde você usa.

---

## Como começar

1. Abra o **Escala360** no navegador (ou instale no celular pelo menu do navegador → *Adicionar à tela inicial*).
2. Na aba **Backup**, se desejar, informe o nome da **empresa ou unidade** (aparece no topo do app).
3. Cadastre os colaboradores na aba **Cadastro** ou importe todos de uma vez usando a **planilha modelo (CSV)** disponível em **Backup → Importar cadastro**.
4. Cadastre os feriados e pontes do ano na aba **Feriados** (manualmente ou por planilha).

---

## O que faz cada aba

### 1. Escala (visão do dia)
Mostra quem deve trabalhar e quem está de folga na data escolhida.
- **Navegação de data:** escolha uma data específica, volte/avance um dia ou toque em **Hoje**.
- **Filtros rápidos:** clique nos cartões de status (**PRS**, **FLG**, **FLT**, **FER**, **?**) ou filtre por **Letra** e **Escala**. Use **Limpar filtros** para voltar a ver todos.
- **Editar um colaborador:** toque no nome dele para:
  - Alterar o status do dia (**PRS** Presente, **FLG** Folga, **FLT** Falta, **FER** Férias ou **?** A confirmar) e o horário.
  - Lançar um **período** (campo *Até*): funciona para **FER**, **FLT**, **FLG** e **PRS** (útil para férias, afastamentos ou treinamentos de vários dias), com campo de observação/motivo.
  - **Lançar / consultar HE:** registra horas extras (50% ou 100%) e permite **confirmar, converter em HE 100% ou descartar** previsões automáticas.
  - **Sugerir cobertura (base CLT):** mostra quem pode cobrir o colaborador respeitando descanso mínimo entre turnos (Art. 66 CLT — 11h), limite de dias seguidos (Art. 67 CLT — máx. 6 dias) e alerta de HE no mês, ordenando por quem tem menos HE acumulada. *(Valide sempre conforme o acordo coletivo/ACT/CCT vigente.)*

---

### 2. Mensal (fechamento 16 a 15)
Mostra a medição completa do dia **16** do mês anterior até o dia **15** do mês selecionado.
- **Barra de navegação:** use **Anterior** e **Próximo** (ou toque no nome do mês) para trocar de medição.
- **Modo Individual:** exibe os totais de um colaborador e os dias em **Calendário** ou **Lista**.
  - Toque em qualquer dia para editar o lançamento.
  - Toque no resumo de **HE 100% prevista** para **Confirmar**, **Converter em HE 100%** (evita soma dupla), **Descartar** ou **Restaurar**.
- **Modo Equipe inteira:** tabela com todos os colaboradores ativos em **ordem alfabética** nas linhas e os dias de `16` a `15` nas colunas. Toque em qualquer célula para editar aquele dia.
- **Marcações visuais:**
  - **● ponto laranja:** dia com HE lançada ou prevista.
  - **faixa laranja (`⇄`):** dia em que o colaborador de turno (`4x4` ou `6x3`) troca de horário (ex.: de diurno `07h–19h` para noturno `19h–07h`).
  - **dia sublinhado:** feriado ou ponte cadastrada.

---

### 3. Cadastro
Gerencia a lista de colaboradores.
- Busque por nome, matrícula ou função.
- Toque em **Incluir** para adicionar um novo colaborador.
- Toque no ícone de opções (`⋮`) de um colaborador para **Editar cadastro**, **Ver lançamentos** (excluir registros específicos), **Inativar/Reativar** (preservando o histórico) ou **Excluir cadastro**.

---

### 4. Feriados
Permite cadastrar **Feriados** e **Pontes**.
- Para a escala **ADM**, a data entra automaticamente como folga (`FLG`).
- Para escalas de **turno (`4x4` e `6x3`)**, quando há jornada no feriado/ponte, o app calcula automaticamente a **HE 100% prevista**.

---

### 5. Backup e Exportações
Reúne configurações, cópias de segurança e arquivos para planilha.
- **Identificação da operação:** nome opcional da empresa/unidade.
- **Data-âncora do rodízio:** define a data inicial de referência para calcular os ciclos automáticos das escalas `4x4 (12hrs)` e `6x3` (padrão: `16/12/2026`). A tela mostra uma prévia de como ficam as letras na data escolhida. Lançamentos manuais e períodos não são perdidos ao alterar.
- **Aviso de backup pendente:** quando houver alterações ainda não salvas em backup, um ponto laranja aparece na aba **Backup** e um aviso discreto é exibido no topo (você pode clicar em *Agora não* para ocultar temporariamente).
- **Backup local (JSON):** exporta e restaura **todos** os dados do app (colaboradores, alterações, períodos, HE, decisões de HE prevista, feriados, histórico e configurações).
- **Backup online (Google Drive):** permite entrar com sua conta Google para enviar, listar, sobrescrever, restaurar ou excluir backups diretamente no seu Google Drive. O app acessa apenas os arquivos criados por ele.
- **Compartilhar pelo celular:** nos botões **Compartilhar** (JSON, Excel e CSV), o app abre o menu padrão do aparelho para enviar direto por WhatsApp, e-mail, etc. Em navegadores que não suportam envio direto, o arquivo é baixado normalmente.
- **Fechamento da medição (Excel `.xlsx`):** gera planilha com 3 abas:
  - **Medição:** grade de `-16` a `-15` com cores `PRS`, `FLG`, `FLT` e `FER` e fórmulas automáticas.
  - **Resumo HE:** totais por colaborador.
  - **Lançamentos HE:** detalhe dia a dia.
- **Importar e exportar CSV:** utilize sempre as **planilhas modelo** (que já vêm com exemplos fictícios). Apague as linhas de exemplo antes de enviar. Se alguma linha tiver erro, o app mostra exatamente qual linha e coluna precisam ser corrigidas.

> **Importante:** o CSV leva apenas o cadastro (ou feriados). Ele **não** inclui alterações diárias, períodos, HE ou histórico. Para backup completo, use sempre o **JSON** ou o **Google Drive**.

---

## Atualizações do aplicativo

Como o Escala360 funciona offline, quando uma nova versão for publicada e o aparelho detectar a atualização, aparecerá o aviso **"Nova versão disponível"** com os botões **Depois** e **Atualizar agora**. Ao tocar em **Atualizar agora**, o app recarrega já atualizado sem apagar seus dados.

---

## Cuidados e privacidade

- Os dados do dia a dia ficam armazenados apenas no navegador/aparelho onde você usa o app. Faça **backup com frequência** antes de limpar os dados do navegador ou trocar de celular.
- Os arquivos exportados (JSON, CSV e Excel) podem conter nomes e matrículas de colaboradores. Guarde-os em local seguro e **não publique** em locais abertos.
- Não registre dados médicos sensíveis nas observações.
- Escalas projetadas e sugestões de cobertura (base CLT) são apoios operacionais: confira sempre os turnos e o acordo coletivo vigente antes do fechamento.
