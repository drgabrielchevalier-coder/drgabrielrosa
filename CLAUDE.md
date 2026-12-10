# CLAUDE.md — Dr Gabriel Rosa (site + gestão clínica)

Projeto em produção, **não é greenfield**. Evoluir o que existe; nunca reconstruir do zero.

## Identidade
- Repo: `drgabrielchevalier-coder/drgabrielrosa` · produção: https://drgabrielrosa.implantstore.com.br
- Hosting: Hostinger (PHP + MySQL), `public_html` = raiz do repo
- Branch de produção: `main` (Git do hPanel com auto-deploy a cada push/merge)
- Versão do app: `release.json` (atual 2.35.0)
- E-mail oficial: drgabrielchevalier@gmail.com (usar em todo o site e no AUTH_EMAIL padrão)
- CRO-RJ 52957 · WhatsApp clínico 5521967329133 · Instagram @dr_gabrielrosa · GR Scan https://grscan.implantstore.com.br/

## Stack
PHP + JS vanilla + MySQL. Sem Next/React/Node no runtime. Sem build step no front.

```
index.html      hub Instagram (Para pacientes × Para dentistas/GR Scan) — DirectoryIndex #1
home.php        site profissional (tratamentos, prova social Lattes em #credenciais)
login.php → index.php   painel de gestão (sessão PHP)
forgot-password.php / reset-password.php
api/            APIs JSON em PHP
assets/{css,js,img,data}
scripts/        build/import/testes (node .mjs, python, sh)
uploads/        sem execução de PHP (.htaccess)
```

`.htaccess`: `DirectoryIndex index.html home.php login.php index.php`

## Mapa de código
- `assets/js/app.js` (~6.7k linhas): núcleo do painel (state, pacientes, baixas, kanban, estoque, dashboard, settings, import histórico)
- `assets/js/clinic-billing.js`: motor de regras por clínica (`ChevalierBilling.settleCase`)
- Formulário de tratamento (app.js `treatmentLineRow`/`settleLines`): cada procedimento tem "Valor do procedimento" (`lines[].practicedValue`); o "Honorário a receber" (`p.value`) é calculado pela regra da clínica (percentual, fixo ou misto da ficha `clinicPrices`, ou a regra geral da clínica). Ficha "fixo" com valor igual ao preço (`isFullValuePrice`) = sem regra → honorário = valor digitado. Regras por procedimento da clínica (`billing.procedureRules`, com `category`) valem **linha a linha** em `settleLines` (fixo/percentual/misto); procedimento sem regra segue o Padrão da clínica ("demais procedimentos"). A IA de regra (`api/billing-rule-ai.php` + `billing-rule-ai-lib.php`) recebe o catálogo e devolve `categories[]` + `default`.
- `assets/js/procedure-catalog.js`, `dental-catalog.js`: catálogo
- `assets/js/nfe-stock.js`: NF-e → estoque, materiais controlados. **Controle de estoque desligado por padrão** (`settings.stockEnabled`, função `stockEnabled()`): sem exigência de item em estoque, sem baixa de saldo, sem alertas e página Estoque oculta (`body.stock-off [data-stock-only]`); materiais seguem com preço/custo e NF-e é importada por Custos. Nada é apagado; religável em Configurações.
- `assets/js/cost-link.js`: vínculo NF-e × boletos em Custos (`ChevalierCostLink`). A NF-e (`kind:'nfe'`, em `state.costs`) **não é custo**: só agrupa os pagamentos (boletos ou pagamento à vista, com `nfeCostId`) e dá entrada no estoque; `effectiveValue(NF)=0`. Totais de custos devem usar `costEffectiveValue`. Custos tem 3 visões (Por compra, Boletos a pagar, Por status). Custos → "✓ Baixa em lote" (`openCostBatchPayModal`: em aberto com vencimento até a data → PAGO + `paidAt`) · Custos → "⇪ Importar planilha" = `openImportSpreadsheetModal('costs')` (wizard já em modo Custos; `ChevalierImport.openWizard({kind})`). Teste: `scripts/test-fase6-nfe-boletos.mjs`
- `assets/js/circular-navigation.js`: menu circular em JS puro (`CircularNavigation.create`), demo em `circular-navigation.html` (noindex)
- Importação assistida (honorários): na Revisão a IA (`api/procedure-match-ai.php` + `procedure-match-lib.php`) interpreta descrições livres ("Rasp c/ prof + Rest 24") em procedimentos do catálogo + dente; usuário ajusta por descrição; mapeamentos confirmados ficam em `settings.procTextMap`; procedimentos inexistentes são criados (`createdBy:'import-ia'`). Lançamentos usam o cadastro existente da clínica (`importHistoricoPatients` com `linkPeople`).
- Recebíveis → "Baixa em lote" (`openBatchReceiveModal`, lógica pura em `assets/js/batch-receive.js`, teste `scripts/test-fase7-baixa-lote.mjs`): lista colada data · paciente · valor → cruza nome (abreviado/grafia diferente) com tratamentos em aberto, distribui do mais antigo ao mais novo e lança via `applyReceivablePayment` (mesmas regras de `commitReceivePayment`). Tratamento importado como recebido sem histórico (received > soma de payments ativos) é **conciliado** com `recordReconciledPayment`: grava a baixa no histórico (`reconciled:true`) sem mudar `received`/`value`.
- Pacientes → "Cadastrar lista de pacientes" (`openPeopleBatchModal`): cria só `state.people` (nome + clínica) a partir de CSV/XLSX/TXT ou colado; ignora já cadastrados na clínica e desmarca nomes parecidos. Visão "Cadastros" lista as pessoas. **Nunca versionar nomes de pacientes** (o repo vai para o `public_html`).
- `assets/js/import-assist.js`: wizard de importação (CSV/XLSX/HTML; PDF/foto e planilha fora do padrão via IA em `api/import-ai.php` + `import-ai-lib.php`): arquivo → mapeamento (sugerido pela IA) → revisão linha a linha → confirmar · `planning-calendar.js`: agenda · `scan-tools.js`: boleto/barcode + `readDocumentFromFile`/`pdfTextLines` (Custos → "Escanear documento": identifica boleto, DAS, DARF, GPS, FGTS ou NF-e) · `tax-guide.js` (`ChevalierTaxGuide`, lógica pura de guias de tributo → `askTaxGuideProceed`/`saveTaxGuideAsCost` em app.js, tipo IMPOSTO E CRO; teste `scripts/test-fase8-guias.mjs`)
- Retirada da semana (dashboard `#weeklyDrawCard`): lógica pura em `assets/js/weekly-draw.js` (`ChevalierDraw.compute`; teste `scripts/test-fase9-retirada.mjs`). Simulação semana a semana desde `settings.finance.since` (23/11/2026): recebimento → imposto (só se `p.invoice`; `taxRate` 6% Anexo III) → repor custo do caso (cost+lab+components, proporcional) → reserva 10% → livre; menos provisão INSS do pró-labore e o que os fundos (giro/impostos) não cobrem da provisão gradual das contas das próximas 4 semanas (valor ÷ (semanas até vencer + 1); atrasadas/da semana integrais). Sobra (ou falta) acumula entre semanas; retiradas em `state.withdrawals`. Guias previstas DAS/DARF dia 20, substituídas por custo real com `docType`+`period`. Página Financeiro → "Provisões e fluxo de caixa" (`#page-provisoes`, `renderProvisions`): `compute()` devolve `coverage` (requerido × provisionado; retirada acima do disponível consome provisões), `history` e `forecast` (8 semanas: provisão requerida e desembolsos); meta da reserva `settings.finance.reserveGoal` (0 = 3 meses de desembolsos).
- Componentes de implante (página Prótese → `#page-componentes`): `state.componentOrders[]` (um item por componente: `caseId`, `clinicId`, `personId`, `patientId` opcional, `teeth[]`, `type`, `manufacturer`, `connection`, `antiRotational`, `ref`, `qty`, `unitPrice`, `supplier`, `status`, `priority`, `requestedAt`/`expectedAt`/`receivedAt`/`installedAt`, `implantBrand`, `compatConfirmed`, `statusHistory[]`). Nunca apagar: cancelar = status Cancelado. Listas em `settings.componentLists`. Lógica pura em `assets/js/component-orders.js` (`ChevalierComponents`: prazo no fuso de São Paulo, painel, normalização "SIN"="S.I.N.", regras scan body × Ti-Base e compatível, importação), telas em `component-orders-ui.js`; teste `scripts/test-fase10-componentes.mjs`. Tratamento com `componentsFromOrders` → `p.components` = soma dos Recebidos/Instalados ligados (`syncComponentCosts`); motor de cobrança inalterado. Coleção coberta por `MERGE_KEYS`, guarda anti-wipe (`state.php`: vazio sobre 3+ = 409; chave ausente = mantém) e wipe explícito. Tela espelha a planilha do usuário: abas Painel / Solicitações / Listas, colunas na ordem da aba Solicitações (`SHEET_COLS`), etiqueta da 1ª coluna (`tag` + `tagColor`, `TAG_COLORS`), cores `STATUS_STYLE`, `notesHighlight`, `teethText`, `totalOverride` (total digitado à mão), `clinicLabel` (texto original da coluna CLINICA). `summary()` conta como a planilha (inclui Cancelado em itens/peças/valor) e devolve quebras `{rows,total}` com todas as linhas da lista. Importação: `ChevalierImport.openWizard({kind:'components'})` → `openComponentImportModal` (`readWorkbook` lê todas as abas e as cores de fundo `fills`; datas como série, moeda como número); clínica escolhida por texto da coluna CLINICA na revisão; fornecedores agrupados por `clusterNames`.
- Agenda clínica (menu Agenda → `#page-agenda`, layout da agenda do Protea): `state.appointments[]` (`id`, `personId`, `clinicId`, `patientId` opcional, `title`, `type`, `status`, `date`, `time`, `duration`, `phone`, `postOp`, `confirm{sentAt,answer}`, `followups{d0..}`, `deletedAt` = exclusão suave). Lógica pura em `assets/js/agenda-core.js` (`ChevalierAgenda`: fuso de São Paulo, filtros, conflitos, horários livres, fila de mensagens `messageQueue` → due/awaiting/upcoming, `render` de modelos com `{variáveis}`, `waLink`), telas em `agenda-ui.js` (abas Agenda / WhatsApp / Modelos e IA); teste `scripts/test-fase11-agenda.mjs`. Mensagens: `settings.whatsapp` (templates confirmacao/posop_d0/d1/d3/d7, `confirmLeadDays`, `signature`, `postOpSteps`, `aiStyle`, `autoSend:false`). Fase 1 = copiar/colar ou wa.me; envio automático depende de API do WhatsApp (ainda desligado). IA dos textos: `api/whatsapp-ai.php` (só o modelo com variáveis, nunca dados de paciente). Coleção coberta por `MERGE_KEYS`, guarda anti-wipe (`state.php`: vazio sobre 3+ = 409; chave ausente = mantém) e wipe explícito.
- `assets/css/app.css` (painel), `landing.css` + `landing.js` (home.php)
- `api/state.php`: GET/POST do estado
- `api/ops-wipe-lib.php`, `api/reset-ops.php`: wipe operacional
- `api/historico-lib.php` + `assets/data/*-historico.json` (Allon, Daniele, Gerlúcia, Particular, Custos)
- `api/auth-lib.php`, `db.php`, `config.php`, `app-version-lib.php` (cache-bust via `chevalier_asset_url`)
- IA: `billing-rule-ai.php`, `procedure-cost-ai.php`, `tomography-ai.php`, `price-sync.php` · NFS-e: `notaas-nfse.php`
- Brand: `assets/img/brand/*` (header usa `logo-horizontal-on-dark.png`, dourada)

## Persistência
- Cliente: `localStorage['chevalier_gestao_v1']`. Servidor: MySQL `app_state` (id=1, payload JSON), `schemaVersion: 5`
- **Sincronização com versão** (`_rev` no payload): o cliente grava via `save()` → fila `pushState()` com `__baseRev`; `api/state.php` recusa com 409 `STATE_CONFLICT` se o banco está mais novo (outro aparelho gravou) e o cliente recarrega (`loadLatestState`, cópia local em `chevalier_gestao_backup_local`). `GET api/state.php?rev=1` = consulta leve usada ao voltar para o app. Indicador `#syncStatus` no topo. Toque nele = `openSyncDiagnostics()`. Antes de trocar os dados do aparelho pelos do banco (boot/`loadLatestState`), `backupLocalBeforeReplace` guarda em `chevalier_gestao_backup_local` o que só existe no aparelho; "Juntar ao banco" (`mergeBackupIntoState`, `stateDiff`) só acrescenta itens ausentes (id + assinatura nome/clínica/data/valor), nunca apaga. Quem grava `app_state` no servidor deve somar 1 em `_rev` (ex.: `reset-ops.php`).
- Shape: `clinics, materials, procedures, patients, people, costs, payroll, prostheses, reminders, plans, importBatches, nfImports, stockLedger, imports{...flags seladas}, settings, schemaVersion, opsWipeVersion, opsWipedAt`
- `patients` = tratamentos/recebíveis, com `payments[]`. Clínicas: allon, daniele, gerlucia, particular.

## Regras invioláveis
1. **Segredos só no servidor**, em `api/config.local.php` (DB_*, AUTH_*, OPENAI_API_KEY, NOTAAS_*, SMTP). Nunca commitar, nunca sobrescrever. O setup não pode recriar esse arquivo.
2. **Guarda anti-wipe** em `api/state.php` (`STATE_WIPE_GUARD`, 409). Não afrouxar. Apagar dados só com `__forceWipe` / `reset-ops.php` explícito.
3. **Wipe selado**: `chevalier_ops_wipe_version()` (PHP) e `OPS_WIPE_VERSION` (app.js) = 1. **Não incrementar**, porque incrementar apaga a produção de novo. Históricos selados não podem ser reimportados automaticamente.
4. **Baixas parciais** (app.js): `markReceived`, `setReceiveMode`, `refreshReceivePreview`, `commitReceivePayment`, `voidPatientPayment`, `balance`, `paymentStatusOf`, `syncPatientPaymentStatus`, `patientPayments`, `sumActivePayments`, `paymentHistoryHtml`.
   - `p.value` (valor original) nunca muda. Proibido receber acima do saldo.
   - Cada baixa é anexada a `payments[]` (`mode` parcial/total, `balanceAfter`, `method`, `receipt`).
   - Estorno não apaga nada: marca `voided` e cria um lançamento `estorno` com `reverses`. `received` é recalculado pelo ledger ativo.
   - Status especiais (Retrabalho, Não vai receber, Aguardando acerto) são preservados.
5. Preservar o motor `clinic-billing.js`.
6. Landings: hub (`index.html`) ≠ site profissional (`home.php`). Não confundir card clínico (paciente) com GR Scan (dentistas).
7. Deploy = `main`. Nunca subir zip parcial em `public_html` (apaga o app). FTP Actions é só fallback (secrets `FTP_*` ausentes).
8. O repo inteiro vai para `public_html`. Arquivos internos (`*.md`, `scripts/`, `.github/`, `README-INSTALACAO.txt`) são bloqueados no `.htaccess`. Nunca colocar segredo em arquivo versionado.

## Fluxo de trabalho (deploy automático)
- Trabalhar sempre em branch `claude/<nome>` (nunca `cursor/...`). Mudanças pontuais, sem refactors amplos.
- Push em `claude/**` dispara `.github/workflows/auto-merge-claude.yml`: checa segredos, wipe selado, `php -l`, `node --check` e `scripts/test-*.mjs`. Se tudo passar, faz merge em `main` → o Git do hPanel publica (auto-deploy ligado: main, diretório raiz).
- Ou seja: **push em `claude/**` = produção**. Rodar as checagens localmente antes do push. Não abrir PR, a menos que o usuário peça.
- Check falhou ou conflito → nada vai para `main`. Corrigir na branch e fazer push de novo.
- Pausa: variável de repo `AUTO_MERGE_CLAUDE=off`.
- Ao mudar CSS/JS, os assets já são versionados por `chevalier_asset_url`. Em mudança visível ao usuário, atualizar `release.json` (version/name/releasedAt/changes).
- Checagens rápidas: `php -l <arquivo>` nos PHP alterados; `node --check assets/js/<arquivo>.js`; testes em `scripts/test-*.mjs` (`node scripts/test-fase3-recebiveis.mjs` etc.).
- Local: `php -S localhost:8000` na raiz (sem `config.local.php` o painel cai no localStorage).
- Textos de UI e commits em português.
