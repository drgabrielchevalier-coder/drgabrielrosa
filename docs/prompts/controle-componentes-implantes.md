# Prompt — Controle de componentes de implante (por paciente e clínica)

> Pedido do Dr. Gabriel Rosa para o painel de gestão (`drgabrielrosa`). Origem: a planilha `Controle_Componentes_Implantes.xlsx`, que fica com ele.
> **Este arquivo não contém dados reais de pacientes.** Os registros entram depois, pela importação do próprio painel (regra do CLAUDE.md: nunca versionar nomes de pacientes).

---

Leia o `CLAUDE.md` deste repositório antes de tudo e respeite as regras invioláveis: anti-wipe, wipe selado, `_rev`/409, baixas parciais e o motor `clinic-billing.js`. **Push em `claude/**` vai para produção**, então rode localmente `php -l`, `node --check` e `scripts/test-*.mjs` antes de cada push. Primeiro me apresente um desenho curto (dados, telas, regras e testes) e espere a minha aprovação. Só depois construa, em etapas pequenas, cada uma com teste.

## 1. Objetivo

Hoje controlo numa planilha Excel os componentes de implante (Ti-Bases, scan bodies, pilares UCLA, análogos, mini pilares etc.) pedidos para cada paciente, por clínica (Allon, Daniele, Gerlúcia, Particular). Quero isso **dentro do painel**, ligado aos pacientes e tratamentos que já existem, alimentando o custo de componentes do caso (`p.components`), que hoje é digitado à mão.

## 2. Estrutura da planilha atual (sem dados)

**Aba "Solicitações"** (uma linha por componente):
Nº (automático) · Data solic. · Paciente · Dente (FDI, um ou vários, ou "Múltiplos / Arcada") · Tipo de componente · Fabricante · Conexão / Plataforma (inclui AR = antirrotacional) · Referência (cód. do fabricante, ex.: `126.143`, `P1720CSA`) · Descrição · Ø (mm) · Transmucoso (mm) · Qtd · Valor unitário · Total (Qtd × Valor) · Fornecedor · **Prev. entrega** · **Recebido em** · Situação do prazo (Atrasado / No prazo / Entregue / Sem previsão / —) · Status · Prioridade · Clínica · Obs.
(Na versão atual da planilha as colunas Prev. entrega, Recebido em e Situação foram apagadas e o painel quebrou com `#REF!`. No sistema elas **devem existir**.)

**Listas (menus):**
- **Tipo:** Implante; Parafuso de cobertura; Cicatrizador; Munhão universal (pilar reto); Pilar angulado; Mini pilar cônico reto; Mini pilar cônico angulado; Ti-Base; Scanbody / Transfer digital; Transfer analógico – moldeira aberta; Transfer analógico – moldeira fechada; Análogo de implante; Análogo de mini pilar; Parafuso protético; Parafuso passante; Cilindro calcinável; Cilindro de titânio; Coping de impressão; Pilar UCLA; Sistema O'ring / Equator; Barra de protocolo; Coroa provisória; Cap plástico / provisório; Membrana / Biomaterial; Pino de cicatrização; Kit cirúrgico guiado; Guia cirúrgica; Chave / Instrumental; Outro.
- **Fabricante:** Neodent; Straumann; Nobel Biocare; S.I.N. Implant System; Conexão Sistemas de Prótese; Implacil De Bortoli; Singular Implants; **RP Componentes**; Titanium Fix; Emfils; Dentoflex; DSP Biomedical; Tryon; Megagen; Osstem; Zimmer Biomet; Bioconect; Peclab; Outro.
- **Conexão / Plataforma:** Cone Morse (CM); Cone Morse estreito (CM 3.5); Grand Morse (GM); Hexágono Externo (HE); Hexágono Interno (HI); Torx; NP (3.3); RP (4.1); WP (4.8); Mini pilar 4.8; Não se aplica; Outro — com opção **antirrotacional (AR) / rotacional**.
- **Status:** A solicitar → Solicitado → Em trânsito → Recebido → Instalado; ou Cancelado.
- **Prioridade:** Normal; Urgente; Programado.

**Aba "Painel":** itens registrados, peças, pacientes envolvidos, valor total; pendentes de entrega, atrasados, urgentes em aberto, valor já recebido; quebras (itens, peças, valor) por status, prioridade, tipo e fabricante.

**Problemas a resolver:** texto livre inconsistente (o mesmo fornecedor escrito de várias formas, espaços sobrando, conexões fora da lista, "SIN" × "S.I.N."), alerta de atraso quebrado e limite de linhas.

## 3. Como encaixar no painel (proposta — valide no desenho)

**Dados (no `app_state`, sem tabela nova no MySQL, seguindo o padrão atual):**
- Nova coleção `state.componentOrders[]` — um item por componente: `id`, `createdAt`, `clinicId`, `personId` (paciente em `state.people`), `patientId` opcional (tratamento em `state.patients`, para somar o custo), `teeth[]`, `type`, `manufacturer`, `connection`, `antiRotational`, `ref`, `description`, `diameter`, `transmucosal`, `qty`, `unitPrice`, `supplier`, `status`, `priority`, `expectedAt`, `receivedAt`, `installedAt`, `notes`, `statusHistory[]` (de → para, quando, quem). Nunca apagar: cancelar = status Cancelado.
- Listas editáveis em `state.settings.componentLists` (tipos, fabricantes, conexões, fornecedores), com os valores acima como padrão.
- Incluir a coleção nova em **todos** os pontos do estado: shape/boot, `stateDiff` e `mergeBackupIntoState` (id + assinatura), guarda anti-wipe (contagem de itens), `ops-wipe`/`reset-ops` se aplicável, diagnóstico de sincronização. Subir `schemaVersion` só se o desenho exigir, com migração que preserve os dados.
- Lógica pura num módulo próprio (ex.: `assets/js/component-orders.js`, `ChevalierComponents`): totais, situação do prazo (fuso America/Sao_Paulo), painel, normalização de texto e validações, com teste `scripts/test-fase10-componentes.mjs`.

**Telas (no menu do painel, perto de Pacientes/Custos):**
1. **Componentes** — lista com filtros (clínica, paciente, status, prioridade, fabricante, tipo, período, "só atrasados"), busca, ordenação por prazo e totais no rodapé.
2. **Novo / editar** — paciente escolhido do cadastro (`state.people`) da clínica; ligar a um tratamento quando houver; "adicionar outro item no mesmo caso" sem repetir paciente, clínica e dentes.
3. **Ações rápidas:** Solicitado (pede Prev. entrega), Em trânsito, Recebido (grava a data), Instalado, Cancelado.
4. **Painel de componentes:** os mesmos números da aba Painel, sempre calculados a partir dos registros. Cartão no dashboard: atrasados e urgentes em aberto.
5. **Na ficha do paciente/tratamento:** os componentes daquele caso e o total.
6. **Importar planilha:** reaproveitar o wizard (`ChevalierImport.openWizard({kind:'components'})`) — mapeamento das colunas, revisão linha a linha, casamento de nome do paciente com `state.people` da clínica (como `importHistoricoPatients`/`linkPeople`), normalização de fornecedor e fabricante com confirmação, relatório do que entrou.

**Integração com o financeiro:**
- O custo de componentes do tratamento (`p.components`) passa a poder vir da soma dos componentes **Recebidos/Instalados** ligados a ele (opção "usar componentes lançados", sem apagar valores digitados hoje).
- O motor `clinic-billing.js` e a retirada da semana continuam recebendo `components` como hoje; não alterar as regras deles.
- Se o estoque estiver ligado (`stockEnabled()`), opcionalmente dar entrada/saída de componentes; com o estoque desligado, nada muda.

## 4. Regras do fluxo digital (validação no formulário)

- **Scan body e Ti-Base do mesmo fabricante no mesmo caso.** Se houver scan body de uma marca e Ti-Base de outra no mesmo paciente/caso, avisar: "Scan body e Ti-Base devem ser da mesma marca (mesma biblioteca do laboratório)".
- **Padrão = componente original da marca do implante.** Componente compatível (ex.: Singular ou RP) sobre implante de outra marca: pedir confirmação de que dentista e laboratório concordam (pode afetar a garantia do implante).
- **Transfer Digital Singular é de uso único** (proibido reprocessar): cada unidade lançada é consumo.
- Referência de códigos: PDF "Kit de scan bodies e TiBases · GR Scan" (o Dr. Gabriel envia). Opcional: catálogo de componentes para escolher o item e preencher código, descrição, Ø e transmucoso automaticamente.

## 5. LGPD e segurança

- Paciente é dado de saúde: mostrar só no painel logado; nada de nomes em arquivos versionados, logs, testes ou exemplos (usar nomes fictícios nos testes).
- O arquivo importado não fica salvo no servidor.
- Segredos continuam só em `api/config.local.php`.

## 6. Critérios de aceite

- [ ] Lanço, edito, filtro e mudo o status sem digitar texto livre em tipo, fabricante, conexão, fornecedor e clínica.
- [ ] Números do painel de componentes batem com a lista (teste automático com cenário fictício).
- [ ] Item com Prev. entrega vencida e não recebido aparece como Atrasado (teste com data simulada).
- [ ] A planilha atual é importada pelo wizard, com casamento de pacientes e fornecedores unificados, sem perder linhas.
- [ ] O total de componentes Recebidos/Instalados aparece no tratamento e pode alimentar `p.components`, sem mudar o motor de cobrança.
- [ ] Aviso de scan body × Ti-Base de marcas diferentes funciona.
- [ ] Sincronização entre aparelhos (`_rev`, 409, juntar backup) preserva os componentes; guarda anti-wipe cobre a coleção nova.
- [ ] Funciona no celular e no computador; `release.json` atualizado com a novidade.
