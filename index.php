<?php
declare(strict_types=1);
require_once __DIR__ . '/api/auth-lib.php';
require_once __DIR__ . '/api/app-version-lib.php';
chevalier_auth_require();
chevalier_security_headers();
$chevalierBuild = chevalier_app_build(__DIR__);
$chevalierUser = chevalier_auth_user();
$chevalierCsrf = chevalier_csrf_token();
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
header('Pragma: no-cache');
header('Expires: 0');
?>
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Dr Gabriel Rosa — Gestão</title>
<meta name="theme-color" content="#171816">
<meta name="description" content="Dr Gabriel Rosa — reabilitação oral e estética. Gestão clínica, financeira, pacientes, custos e próteses.">
<meta name="robots" content="noindex,nofollow">
<?php chevalier_brand_icons_head(); ?>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;550;600;650&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= chevalier_asset_url('assets/css/app.css') ?>">
<link rel="stylesheet" href="<?= chevalier_asset_url('assets/css/protea-layout.css') ?>">
<link rel="stylesheet" href="<?= chevalier_asset_url('assets/css/update.css') ?>">
<script>
window.CHEVALIER_BUILD=<?= json_encode($chevalierBuild, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) ?>;
window.CHEVALIER_USER=<?= json_encode($chevalierUser, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) ?>;
window.CHEVALIER_CSRF=<?= json_encode($chevalierCsrf, JSON_HEX_TAG|JSON_HEX_AMP|JSON_HEX_APOS|JSON_HEX_QUOT) ?>;
</script>
</head>
<body>
<div id="update-root" aria-live="polite"></div>
<div class="app">
  <aside class="sidebar" id="sidebar">
    <div class="brand">
      <button type="button" class="brand-link" onclick="go('dashboard')" title="Ir ao dashboard">
        <img class="brand-mark-img" src="<?= chevalier_asset_url('assets/img/logo-mark-sidebar.png') ?>" alt="">
        <span class="brand-text">
          <strong>Dr Gabriel Rosa</strong>
          <small>Reabilitação oral &amp; estética</small>
        </span>
      </button>
      <button type="button" class="sidebar-compact-btn" id="sidebarCompactBtn" onclick="toggleSidebarCompact()" title="Recolher menu" aria-pressed="false" aria-label="Alternar menu compacto">
        <span aria-hidden="true">‹</span>
      </button>
    </div>

    <div class="workspace" aria-label="Espaço de trabalho">
      <span class="workspace-icon" aria-hidden="true">✚</span>
      <div>
        <strong>Gestão clínica</strong>
        <small>Workspace ativo</small>
      </div>
      <span class="status-dot" aria-hidden="true"></span>
    </div>
    <div class="nav-caption">Navegação</div>

    <nav class="sidebar-nav" id="sidebarNav" aria-label="Menu principal">
      <div class="nav-group" data-nav-group="inicio">
        <button type="button" class="nav-label" id="navLabel-inicio" aria-expanded="true" aria-controls="navItems-inicio" onclick="toggleNavGroup(this)" title="Início">
          <span class="nav-group-icon" aria-hidden="true">◫</span>
          <span class="nav-group-title">Início</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-inicio" role="group" aria-labelledby="navLabel-inicio">
          <button type="button" class="nav-btn active" data-page="dashboard" title="Dashboard"><span class="nav-icon" aria-hidden="true">◫</span><span class="nav-btn-label">Dashboard</span></button>
          <button type="button" class="nav-btn" data-nav-action="pendencias" title="Pendências"><span class="nav-icon" aria-hidden="true">♧</span><span class="nav-btn-label">Pendências</span><span class="nav-badge" id="badgePendencias" hidden>0</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="pacientes">
        <button type="button" class="nav-label" id="navLabel-pacientes" aria-expanded="false" aria-controls="navItems-pacientes" onclick="toggleNavGroup(this)" title="Pacientes">
          <span class="nav-group-icon" aria-hidden="true">◉</span>
          <span class="nav-group-title">Pacientes</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-pacientes" role="group" aria-labelledby="navLabel-pacientes">
          <button type="button" class="nav-btn" data-page="pacientes" title="Todos os pacientes"><span class="nav-icon" aria-hidden="true">◉</span><span class="nav-btn-label">Todos os pacientes</span></button>
          <button type="button" class="nav-btn" data-nav-action="novo-paciente" title="Novo paciente"><span class="nav-icon" aria-hidden="true">＋</span><span class="nav-btn-label">Novo paciente</span></button>
          <button type="button" class="nav-btn" data-nav-action="importar" title="Importação de pacientes"><span class="nav-icon" aria-hidden="true">⇩</span><span class="nav-btn-label">Importação</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="agenda">
        <button type="button" class="nav-label" id="navLabel-agenda" aria-expanded="false" aria-controls="navItems-agenda" onclick="toggleNavGroup(this)" title="Agenda">
          <span class="nav-group-icon" aria-hidden="true">◷</span>
          <span class="nav-group-title">Agenda</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-agenda" role="group" aria-labelledby="navLabel-agenda">
          <button type="button" class="nav-btn" data-page="agenda" title="Agenda clínica"><span class="nav-icon" aria-hidden="true">◷</span><span class="nav-btn-label">Agenda clínica</span><span class="nav-badge" id="badgeAgenda" hidden title="Mensagens de WhatsApp para enviar">0</span></button>
          <button type="button" class="nav-btn" data-page="calendario" title="Calendário de lembretes"><span class="nav-icon" aria-hidden="true">◴</span><span class="nav-btn-label">Calendário de lembretes</span></button>
          <button type="button" class="nav-btn" data-page="planejamento" title="Lembretes e planejamento"><span class="nav-icon" aria-hidden="true">⌖</span><span class="nav-btn-label">Lembretes</span></button>
          <button type="button" class="nav-btn" data-nav-action="novo-lembrete" title="Novo lembrete"><span class="nav-icon" aria-hidden="true">＋</span><span class="nav-btn-label">Novo lembrete</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="tratamentos">
        <button type="button" class="nav-label" id="navLabel-tratamentos" aria-expanded="false" aria-controls="navItems-tratamentos" onclick="toggleNavGroup(this)" title="Tratamentos">
          <span class="nav-group-icon" aria-hidden="true">▣</span>
          <span class="nav-group-title">Tratamentos</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-tratamentos" role="group" aria-labelledby="navLabel-tratamentos">
          <button type="button" class="nav-btn" data-page="orcamento" title="Orçamentos"><span class="nav-icon" aria-hidden="true">▣</span><span class="nav-btn-label">Orçamentos</span></button>
          <button type="button" class="nav-btn" data-page="planejamento" title="Planejamento digital"><span class="nav-icon" aria-hidden="true">⌖</span><span class="nav-btn-label">Planejamento digital</span></button>
          <button type="button" class="nav-btn" data-page="particular" title="Atendimentos particulares"><span class="nav-icon" aria-hidden="true">◇</span><span class="nav-btn-label">Particulares</span></button>
          <button type="button" class="nav-btn" data-page="prestacao" title="Prestação de serviços"><span class="nav-icon" aria-hidden="true">↗</span><span class="nav-btn-label">Prestação de serviços</span> <span class="nav-badge" id="badgeReceber">0</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="protese">
        <button type="button" class="nav-label" id="navLabel-protese" aria-expanded="false" aria-controls="navItems-protese" onclick="toggleNavGroup(this)" title="Prótese">
          <span class="nav-group-icon" aria-hidden="true">⌁</span>
          <span class="nav-group-title">Prótese</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-protese" role="group" aria-labelledby="navLabel-protese">
          <button type="button" class="nav-btn" data-page="trabalhos" title="Trabalhos"><span class="nav-icon" aria-hidden="true">♙</span><span class="nav-btn-label">Trabalhos</span> <span class="nav-badge" id="badgeProtese">0</span></button>
          <button type="button" class="nav-btn" data-page="protese" title="Fluxo de produção"><span class="nav-icon" aria-hidden="true">⌁</span><span class="nav-btn-label">Fluxo de produção</span></button>
          <button type="button" class="nav-btn" data-page="componentes" title="Componentes de implante"><span class="nav-icon" aria-hidden="true">⚙</span><span class="nav-btn-label">Componentes de implante</span> <span class="nav-badge" id="badgeComponentes" hidden>0</span></button>
          <button type="button" class="nav-btn" data-page="entregas" title="Entregas"><span class="nav-icon" aria-hidden="true">◷</span><span class="nav-btn-label">Entregas</span></button>
          <button type="button" class="nav-btn" data-page="timeline" title="Timeline"><span class="nav-icon" aria-hidden="true">≋</span><span class="nav-btn-label">Timeline</span></button>
          <button type="button" class="nav-btn" data-page="consulta" title="Consulta por código"><span class="nav-icon" aria-hidden="true">⌕</span><span class="nav-btn-label">Consulta por código</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="financeiro">
        <button type="button" class="nav-label" id="navLabel-financeiro" aria-expanded="false" aria-controls="navItems-financeiro" onclick="toggleNavGroup(this)" title="Financeiro">
          <span class="nav-group-icon" aria-hidden="true">◌</span>
          <span class="nav-group-title">Financeiro</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-financeiro" role="group" aria-labelledby="navLabel-financeiro">
          <button type="button" class="nav-btn" data-page="relatorios" title="Visão financeira"><span class="nav-icon" aria-hidden="true">▤</span><span class="nav-btn-label">Visão financeira</span></button>
          <button type="button" class="nav-btn" data-page="recebiveis" title="Recebíveis e baixas"><span class="nav-icon" aria-hidden="true">◌</span><span class="nav-btn-label">Recebíveis e baixas</span></button>
          <button type="button" class="nav-btn" data-page="custos" title="Contas a pagar"><span class="nav-icon" aria-hidden="true">↓</span><span class="nav-btn-label">Contas a pagar</span></button>
          <button type="button" class="nav-btn" data-page="provisoes" title="Provisões e fluxo de caixa"><span class="nav-icon" aria-hidden="true">◎</span><span class="nav-btn-label">Provisões e fluxo de caixa</span></button>
          <button type="button" class="nav-btn" data-page="prestacao" title="Honorários"><span class="nav-icon" aria-hidden="true">↗</span><span class="nav-btn-label">Honorários</span></button>
          <button type="button" class="nav-btn" data-page="folha" title="Folha de pagamento"><span class="nav-icon" aria-hidden="true">₿</span><span class="nav-btn-label">Folha de pagamento</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="materiais">
        <button type="button" class="nav-label" id="navLabel-materiais" aria-expanded="false" aria-controls="navItems-materiais" onclick="toggleNavGroup(this)" title="Materiais">
          <span class="nav-group-icon" aria-hidden="true">⬡</span>
          <span class="nav-group-title">Materiais</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-materiais" role="group" aria-labelledby="navLabel-materiais">
          <button type="button" class="nav-btn" data-page="estoque" title="Estoque" data-stock-only><span class="nav-icon" aria-hidden="true">▦</span><span class="nav-btn-label">Estoque</span></button>
          <button type="button" class="nav-btn" data-page="materiais" title="Catálogo de materiais"><span class="nav-icon" aria-hidden="true">⬡</span><span class="nav-btn-label">Catálogo de materiais</span></button>
          <button type="button" class="nav-btn" data-page="banco" data-tab="materiais" title="Banco de custos"><span class="nav-icon" aria-hidden="true">▣</span><span class="nav-btn-label">Banco de custos</span></button>
          <button type="button" class="nav-btn" data-page="procedimentos" title="Procedimentos"><span class="nav-icon" aria-hidden="true">✦</span><span class="nav-btn-label">Procedimentos</span></button>
          <button type="button" class="nav-btn" data-page="banco" data-tab="procedimentos" title="Banco de procedimentos"><span class="nav-icon" aria-hidden="true">☰</span><span class="nav-btn-label">Banco de procedimentos</span></button>
        </div>
      </div>

      <div class="nav-group" data-nav-group="gestao">
        <button type="button" class="nav-label" id="navLabel-gestao" aria-expanded="false" aria-controls="navItems-gestao" onclick="toggleNavGroup(this)" title="Gestão">
          <span class="nav-group-icon" aria-hidden="true">⌂</span>
          <span class="nav-group-title">Gestão</span>
          <span class="nav-chevron" aria-hidden="true"></span>
        </button>
        <div class="nav-items" id="navItems-gestao" role="group" aria-labelledby="navLabel-gestao">
          <button type="button" class="nav-btn" data-page="clinicas" title="Clínicas parceiras"><span class="nav-icon" aria-hidden="true">⌂</span><span class="nav-btn-label">Clínicas parceiras</span></button>
          <button type="button" class="nav-btn" data-page="relatorios" title="Relatórios gerenciais"><span class="nav-icon" aria-hidden="true">▤</span><span class="nav-btn-label">Relatórios gerenciais</span></button>
          <button type="button" class="nav-btn" data-nav-action="importar" title="Importações"><span class="nav-icon" aria-hidden="true">⇩</span><span class="nav-btn-label">Importações</span></button>
        </div>
      </div>
    </nav>

    <div class="sidebar-foot">
      <button type="button" class="nav-btn sidebar-foot-btn" data-page="config" title="Configurações"><span class="nav-icon" aria-hidden="true">⚙</span><span class="nav-btn-label">Configurações</span></button>
      <div class="sidebar-foot-meta">
        <span class="avatar" aria-hidden="true"><?= strtoupper(substr($chevalierUser !== '' ? $chevalierUser : 'GR', 0, 2)) ?></span>
        <div class="meta-copy">
          <strong>Dr Gabriel Rosa</strong>
          <p><span id="sidebarUser"><?= htmlspecialchars($chevalierUser, ENT_QUOTES, 'UTF-8') ?></span> · <a href="api/auth.php?action=logout" class="sidebar-logout">Sair</a></p>
        </div>
      </div>
    </div>
  </aside>

  <div class="mobile-overlay" id="overlay"></div>

  <main class="main">
    <header class="topbar">
      <div class="topbar-left">
        <button class="icon-btn mobile-menu" id="mobileMenu" aria-label="Abrir menu">☰</button>
        <nav class="breadcrumb" id="pageBreadcrumb" aria-label="Breadcrumb">
          <ol class="breadcrumb-list">
            <li><button type="button" class="breadcrumb-link" onclick="go('dashboard')">Workspace</button></li>
            <li class="breadcrumb-sep" aria-hidden="true">/</li>
            <li aria-current="page"><span class="breadcrumb-current">Visão geral</span></li>
          </ol>
        </nav>
      </div>
      <div class="topbar-right">
        <div class="search">
          <span>⌕</span>
          <input id="globalSearch" type="search" name="chevalier_q" placeholder="Buscar paciente, clínica, procedimento..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" inputmode="search" role="searchbox" aria-label="Busca global">
        </div>
        <div class="top-date" id="todayLabel"></div>
        <button type="button" class="sync-status" id="syncStatus" data-kind="saving" onclick="openSyncDiagnostics()" aria-live="polite">Conectando…</button>
        <button class="icon-btn" title="Notificações" onclick="openNotifications()" id="notifBtn" aria-label="Notificações">♧</button>
        <button class="btn primary top-new" onclick="openQuickModal()">＋ Novo</button>
      </div>
    </header>

    <div class="content">
      <!-- DASHBOARD -->
      <section class="page active" id="page-dashboard">
        <div class="page-head">
          <div>
            <h2 id="dashGreeting">Visão geral</h2>
            <p id="dashGuide">O que precisa da sua atenção — depois o panorama financeiro do período.</p>
          </div>
          <div class="page-actions">
            <select class="select" id="periodSelect" onchange="renderAll()">
              <option value="30">Últimos 30 dias</option>
              <option value="60">Últimos 60 dias</option>
              <option value="90">Últimos 90 dias</option>
              <option value="180">6 meses</option>
              <option value="365">1 ano</option>
            </select>
            <button class="btn" onclick="exportReportCsv()">⇩ Exportar CSV</button>
          </div>
        </div>

        <div class="flow">
          <section class="block" id="weeklyDrawBlock">
            <div class="block-head">
              <div class="step" aria-hidden="true">R$</div>
              <div>
                <h3>Retirada da semana</h3>
                <p>Quanto pode sair para você (pró-labore) sem faltar para custos, impostos e reserva.</p>
              </div>
            </div>
            <div class="block-body" id="weeklyDrawCard"></div>
          </section>

          <section class="block" id="agendaDashBlock" hidden>
            <div class="block-head">
              <div class="step" aria-hidden="true">◷</div>
              <div>
                <h3>Agenda de hoje</h3>
                <p>Atendimentos do dia e mensagens de WhatsApp (confirmação e pós-operatório) para enviar.</p>
              </div>
              <div class="right"><button type="button" class="btn small" onclick="go('agenda')">Abrir</button></div>
            </div>
            <div class="block-body" id="agendaDashCard"></div>
          </section>

          <section class="block" id="compDashBlock" hidden>
            <div class="block-head">
              <div class="step" aria-hidden="true">⚙</div>
              <div>
                <h3>Componentes de implante</h3>
                <p>Pedidos atrasados e urgentes em aberto.</p>
              </div>
              <div class="right"><button type="button" class="btn small" onclick="go('componentes')">Abrir</button></div>
            </div>
            <div class="block-body" id="compDashCard"></div>
          </section>

          <section class="block">
            <div class="block-head">
              <div class="step" aria-hidden="true">1</div>
              <div>
                <h3>Prioridades de hoje</h3>
                <p>Itens que bloqueiam caixa ou produção se não forem tratados.</p>
              </div>
              <div class="right"><span class="badge b-red" id="attentionCount">0 itens</span></div>
            </div>
            <div class="block-body list" id="attentionList"></div>
          </section>

          <section class="block">
            <div class="block-head">
              <div class="step" aria-hidden="true">2</div>
              <div>
                <h3>Panorama do período</h3>
                <p>Leitura rápida — detalhe em Prestação e Recebíveis.</p>
              </div>
            </div>
            <div class="block-body">
              <div class="hero-note" style="margin:0 0 14px">
                <div>
                  <h3>Resultado operacional</h3>
                  <p>Receita recebida menos custos atribuíveis aos casos do período.</p>
                </div>
                <div class="hero-kpi">
                  <strong id="heroResult">R$ 0,00</strong>
                  <small id="heroMargin">Margem 0%</small>
                </div>
              </div>
              <div class="grid kpi-grid">
                <div class="kpi"><div class="label">Faturamento</div><div class="value" id="kpiFaturamento">R$ 0</div><div class="meta up">Produção contratada</div></div>
                <div class="kpi kpi-ok"><div class="label">Recebido</div><div class="value" id="kpiRecebido">R$ 0</div><div class="meta">Caixa realizado</div></div>
                <div class="kpi kpi-warn"><div class="label">A receber</div><div class="value" id="kpiReceber">R$ 0</div><div class="meta down" id="kpiVencidos">0 vencidos</div></div>
                <div class="kpi"><div class="label">Custos diretos</div><div class="value" id="kpiCustos">R$ 0</div><div class="meta">Materiais + lab + clínica</div></div>
                <div class="kpi kpi-ok"><div class="label">Lucro operacional</div><div class="value" id="kpiLucro">R$ 0</div><div class="meta up">Resultado dos casos</div></div>
                <div class="kpi"><div class="label">Margem média</div><div class="value" id="kpiMargem">0%</div><div class="meta">Sobre receita recebida</div></div>
              </div>
            </div>
          </section>

          <section class="block">
            <div class="block-head">
              <div class="step" aria-hidden="true">3</div>
              <div>
                <h3>Evolução e distribuição</h3>
                <p>Lucro × custos, caixa e ranking de procedimentos.</p>
              </div>
            </div>
            <div class="block-body">
              <div class="grid layout-2">
                <div class="card" style="box-shadow:none">
                  <div class="card-head">
                    <div><h3>Lucro, bruto e custos</h3><small>Evolução mensal · Lucro = Bruto − Custos</small></div>
                    <div class="right legend chart-legend chart-toggles" id="chartMonthlyToggles" role="group" aria-label="Séries do gráfico">
                      <label class="leg-toggle"><input type="checkbox" value="profit" checked><span class="leg-dot" style="background:#dd9f4c"></span>Lucro</label>
                      <label class="leg-toggle"><input type="checkbox" value="gross" checked><span class="leg-dot" style="background:#2b7448"></span>Bruto</label>
                      <label class="leg-toggle"><input type="checkbox" value="cost" checked><span class="leg-dot" style="background:#4a7fd0"></span>Custos</label>
                    </div>
                  </div>
                  <div class="card-body chart-wrap">
                    <div id="chartMonthly" class="chart-monthly" aria-label="Gráfico mensal de lucro e custos"></div>
                    <div class="chart-axis" id="chartMonthlyLabels"></div>
                  </div>
                </div>
                <div class="card" style="box-shadow:none">
                  <div class="card-head"><div><h3>Recebido × a receber</h3><small>Caixa do período</small></div></div>
                  <div class="card-body" id="chartCash"></div>
                </div>
              </div>
              <div class="grid layout-2" style="margin-top:14px">
                <div class="card" style="box-shadow:none">
                  <div class="card-head"><div><h3>Top procedimentos</h3><small>Lucro por tipo</small></div></div>
                  <div class="card-body" id="chartTopProcs"></div>
                </div>
                <div class="card" style="box-shadow:none">
                  <div class="card-head"><h3>Distribuição de custos</h3></div>
                  <div class="card-body" id="costDistribution"></div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div class="section-title">Resultado por centro</div>
        <div class="grid layout-3" id="clinicSummary"></div>

        <div class="grid layout-2" style="margin-top:14px">
          <div class="card">
            <div class="card-head"><h3>Últimos pacientes / lançamentos</h3><div class="right"><button class="btn small" onclick="go('pacientes')">Ver todos</button></div></div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Paciente</th><th>Origem</th><th>Tratamento</th><th>Financeiro</th><th>Resultado</th></tr></thead>
                <tbody id="dashboardPatients"></tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>Atalhos</h3></div>
            <div class="card-body" style="display:flex;flex-wrap:wrap;gap:8px">
              <button type="button" class="btn" onclick="go('recebiveis')">Recebíveis</button>
              <button type="button" class="btn" onclick="go('prestacao')">Prestação</button>
              <button type="button" class="btn" onclick="go('trabalhos')">Produção</button>
              <button type="button" class="btn" onclick="go('estoque')" data-stock-only>Estoque</button>
              <button type="button" class="btn primary" onclick="openQuickModal()">＋ Novo</button>
            </div>
          </div>
        </div>
      </section>

      <!-- PACIENTES -->
      <section class="page" id="page-pacientes">
        <div class="page-head">
          <div>
            <h2>Pacientes</h2>
            <p>Cada linha é um tratamento. A ficha reúne cadastro, financeiro e prótese da mesma pessoa — sem misturar homônimos.</p>
          </div>
          <div class="page-actions">
            <button class="btn" onclick="openImportSpreadsheetModal()" title="Folha de honorários em PDF, foto ou planilha: a IA lê e você confere">⇪ Importar documento</button>
            <button class="btn" onclick="openPeopleBatchModal()" title="Só nomes: cria os cadastros vinculados a uma clínica, sem tratamentos">☰ Cadastrar lista de pacientes</button>
            <button class="btn" onclick="openPatientModal()">＋ Novo tratamento</button>
            <button class="btn primary" onclick="openPersonModal()">＋ Novo paciente</button>
          </div>
        </div>
        <div class="flow">
          <section class="block">
            <div class="block-head">
              <div class="step" aria-hidden="true">1</div>
              <div>
                <h3>Como visualizar</h3>
                <p>Lista para o dia a dia · Kanban para status · Gráfico para distribuição.</p>
              </div>
            </div>
            <div class="block-body">
              <div class="toolbar patients-toolbar" style="margin:0">
                <input class="input" id="patientSearch" type="search" name="chevalier_patient_q" placeholder="Nome, telefone ou tratamento…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderPatients()">
                <select class="select" id="patientClinicFilter" onchange="renderPatients()">
                  <option value="">Todas as clínicas</option>
                </select>
                <div class="view-toggle" role="tablist" aria-label="Visualização">
                  <button type="button" class="view-tab active" data-view="lista" onclick="setPatientView('lista',this)">Lista</button>
                  <button type="button" class="view-tab" data-view="kanban" onclick="setPatientView('kanban',this)">Kanban</button>
                  <button type="button" class="view-tab" data-view="grafico" onclick="setPatientView('grafico',this)">Gráfico</button>
                  <button type="button" class="view-tab" data-view="cadastros" onclick="setPatientView('cadastros',this)">Cadastros</button>
                </div>
                <select class="select" id="patientAxisFilter" onchange="setPatientAxis(this.value)" title="Agrupar / filtrar por">
                  <option value="financeiro">Status financeiro</option>
                  <option value="tratamento">Status de tratamento</option>
                </select>
                <select class="select" id="patientStatusFilter" onchange="renderPatients()">
                  <option value="">Todos os status</option>
                </select>
              </div>
            </div>
          </section>
          <section class="block">
            <div class="block-head">
              <div class="step" aria-hidden="true">2</div>
              <div>
                <h3>Casos em acompanhamento</h3>
                <p>Abra a ficha integrada ou edite só o lançamento. Cadastro = pessoa · Tratamento = caso.</p>
              </div>
            </div>
            <div class="block-body tight">
              <div id="patientsListView">
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Paciente</th><th>Origem / Clínica</th><th>Tratamento</th><th>Data</th><th>Valor</th><th>Custos</th><th>Lucro</th><th>Status</th><th></th></tr></thead>
                    <tbody id="patientsTable"></tbody>
                  </table>
                </div>
              </div>
              <div id="patientsKanbanView" class="patients-kanban-wrap" hidden></div>
              <div id="patientsPeopleView" hidden>
                <p class="field-hint" id="patientsPeopleCount" style="margin:0 0 8px"></p>
                <div class="table-wrap">
                  <table>
                    <thead><tr><th>Paciente</th><th>Clínica</th><th>Telefone</th><th>Tratamentos</th><th>Cadastrado em</th><th></th></tr></thead>
                    <tbody id="patientsPeopleTable"></tbody>
                  </table>
                </div>
              </div>
              <div id="patientsChartView" hidden>
                <div class="card-head" style="padding-left:0;padding-right:0;border:0"><h3 id="patientsChartTitle">Distribuição</h3><div class="right"><span class="badge b-gray" id="patientsChartCount">0</span></div></div>
                <div class="card-body" id="patientsChartBody" style="padding:0"></div>
              </div>
              <div class="flow-hint"><strong>Cadastro</strong> = pessoa · <strong>Tratamento</strong> = lançamento clínico/financeiro. Um paciente pode ter vários tratamentos.</div>
            </div>
          </section>
        </div>
      </section>

      <!-- CLINICAS -->
      <section class="page" id="page-clinicas">
        <div class="page-head">
          <div><h2>Clínicas e cobrança</h2><p>Cadastre clínicas e, em cada uma, o modelo de cobrança: %, cartão, materiais e reembolso — com simulação e IA.</p></div>
          <div class="page-actions"><button class="btn primary" onclick="openClinicModal()">＋ Nova clínica</button></div>
        </div>
        <div class="grid layout-3" id="clinicsGrid"></div>
      </section>

      <!-- PROCEDIMENTOS -->
      <section class="page" id="page-procedimentos">
        <div class="page-head">
          <div><h2>Procedimentos</h2><p>Catálogo clínico e cirúrgico — custo fracionado (g/ml/un) e uma IA para recalcular a ficha.</p></div>
          <div class="page-actions">
            <button class="btn" onclick="atualizarCustosDaTabela(window.__costSheetId)">↻ Atualizar tabela</button>
            <button class="btn primary" onclick="openProcedureModal()">＋ Novo procedimento</button>
          </div>
        </div>
        <div class="toolbar">
          <input class="input" id="procSearch" type="search" name="chevalier_proc_q" placeholder="Buscar procedimento..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderProcedures()">
          <select class="select" id="procSpecialtyFilter" onchange="renderProcedures()">
            <option value="">Todas as especialidades</option>
          </select>
          <select class="select" id="procKindFilter" onchange="renderProcedures()">
            <option value="">Clínicos e cirúrgicos</option>
            <option value="clinico">Só clínicos</option>
            <option value="cirurgico">Só cirúrgicos</option>
          </select>
        </div>
        <div class="grid layout-2">
          <div class="card">
            <div class="card-head"><h3>Catálogo</h3></div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Procedimento</th><th>Preço base</th><th>Custo padrão</th><th>Margem proj.</th><th></th></tr></thead>
                <tbody id="proceduresTable"></tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><div><h3>Ficha de custo</h3><small id="costSheetTitle">Selecione um procedimento</small></div></div>
            <div class="card-body" id="costSheet"><div class="empty">Clique em “Ver ficha” em um procedimento.</div></div>
          </div>
        </div>
      </section>

      <!-- ORÇAMENTO -->
      <section class="page" id="page-orcamento">
        <div class="page-head">
          <div><h2>Orçamento de pacientes</h2><p>Monte o tratamento por clínica — honorário, materiais, lab e margem calculam sozinhos pelo modelo de cobrança.</p></div>
          <div class="page-actions">
            <button class="btn" type="button" onclick="clearOrcamento()">Limpar</button>
            <button class="btn" type="button" onclick="printOrcamento()">Imprimir</button>
            <button class="btn primary" type="button" onclick="saveOrcamentoAsPatient()">Salvar orçamento</button>
          </div>
        </div>
        <div class="orcamento-layout">
          <div class="card orcamento-builder">
            <div class="orc-form">
              <div class="orc-meta-row">
                <div class="field"><label>Paciente</label><input id="oName" class="input" placeholder="Nome do paciente"></div>
                <div class="field"><label>Clínica</label><select id="oClinic" class="select" onchange="onOrcamentoClinicChange()"></select></div>
                <div class="field"><label>Origem</label>
                  <select id="oOrigin" class="select" onchange="onOrcamentoOriginChange()">
                    <option>Prestação</option>
                    <option>Particular</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label>Composição do tratamento</label>
                <p class="field-hint">Edite o praticado de cada item — o cálculo ao lado atualiza na hora.</p>
                <div id="oTreatLines" class="orc-treat-list"></div>
                <div class="treat-add orc-add">
                  <select id="oAddProc" class="select"></select>
                  <input id="oAddQty" class="input" type="number" min="1" step="1" value="1" title="Quantidade" aria-label="Quantidade">
                  <button type="button" class="btn small primary" onclick="addOrcamentoLine()">＋ Adicionar</button>
                </div>
              </div>
              <div class="field"><label>Observações</label><textarea id="oNotes" class="textarea" rows="2" placeholder="Opcional — aparece na impressão"></textarea></div>
            </div>
            <input type="hidden" id="oEditId" value="">
          </div>
          <aside class="card orcamento-summary" id="orcamentoSummary">
            <div class="orc-summary-head">
              <h3>Resumo</h3>
              <p class="field-hint" id="oBillingChips">Selecione a clínica e os procedimentos.</p>
            </div>
            <div class="orc-kpi-hero">
              <div class="orc-kpi"><small>Praticado</small><strong id="oPracticed">R$ 0</strong></div>
              <div class="orc-kpi accent"><small>Você recebe</small><strong id="oReceivable">R$ 0</strong></div>
            </div>
            <div class="orc-kpi-strip">
              <div><span>Materiais</span><strong id="oMatCost">R$ 0</strong></div>
              <div><span>Componentes</span><strong id="oCompCost">R$ 0</strong></div>
              <div><span>Lab</span><strong id="oLabCost">R$ 0</strong></div>
              <div><span>Custo</span><strong id="oCostTotal">R$ 0</strong></div>
              <div><span>Margem</span><strong id="oProfit">R$ 0</strong></div>
              <div><span>Cartão</span><strong id="oCardFee">R$ 0</strong></div>
            </div>
            <div class="orc-breakdown" id="oBreakdown"></div>
            <div class="orc-bom" id="oBom"></div>
          </aside>
        </div>
        <div class="card" style="margin-top:16px">
          <div class="card-head"><h3>Orçamentos salvos</h3><div class="right"><input class="input" id="oSearch" type="search" name="chevalier_orc_q" placeholder="Buscar paciente…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderOrcamento()" style="min-width:200px"></div></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Paciente</th><th>Clínica</th><th>Tratamento</th><th>Praticado</th><th>Você recebe</th><th>Custos</th><th>Margem</th><th>Data</th><th></th></tr></thead>
            <tbody id="orcamentoTable"></tbody>
          </table></div>
        </div>
      </section>

      <section class="page" id="page-prestacao">
        <div class="page-head">
          <div><h2>Prestação de serviço</h2><p>Honorários por clínica parceira — componha tratamentos (plantio + enxerto + prótese) e cobre por centro.</p></div>
          <div class="page-actions"><button class="btn primary" onclick="openReceivableModal('prestacao')">＋ Lançar honorário</button></div>
        </div>
        <div class="subtabs" id="serviceClinicTabs" role="tablist" aria-label="Clínica"></div>
        <div class="svc-filter-row">
          <span class="svc-filter-label">Período</span>
          <div class="subtabs svc-period-tabs" id="servicePeriodTabs" role="tablist" aria-label="Período dos totais"></div>
        </div>
        <div class="grid kpi-grid" style="grid-template-columns:repeat(4,1fr)">
          <div class="kpi"><div class="label">Honorários lançados <span class="kpi-hint" id="svcPeriodHint">30d</span></div><div class="value" id="svcTotal">R$ 0</div></div>
          <div class="kpi"><div class="label">Recebidos</div><div class="value" id="svcReceived">R$ 0</div></div>
          <div class="kpi"><div class="label">Em aberto</div><div class="value" id="svcOpen">R$ 0</div></div>
          <div class="kpi"><div class="label">Vencidos</div><div class="value" id="svcOverdue">R$ 0</div></div>
        </div>
        <div class="svc-filter-row svc-status-row">
          <span class="svc-filter-label">Lançamentos</span>
          <div class="subtabs svc-status-tabs" id="serviceStatusTabs" role="tablist" aria-label="Status dos lançamentos"></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Paciente</th><th>Clínica</th><th>Tratamento</th><th>Honorário</th><th>Recebido</th><th>Vencimento</th><th>Status</th><th></th></tr></thead>
          <tbody id="serviceTable"></tbody>
        </table></div></div>
        <h3 class="section-title">Extrato de baixas</h3>
        <p class="page-subhint">Movimentações de recebimento desta clínica — pagamento parcial fica identificado.</p>
        <div class="card" id="servicePaymentExtrato"><div class="empty">Nenhuma baixa registrada ainda.</div></div>
      </section>

      <!-- PARTICULAR -->
      <section class="page" id="page-particular">
        <div class="page-head">
          <div><h2>Pacientes particulares</h2><p>Componha o tratamento (plantio + enxerto + prótese), com receita, laboratório, componentes e margem por caso.</p></div>
          <div class="page-actions"><button class="btn primary" onclick="openPatientModal('Particular')">＋ Novo caso particular</button></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Paciente</th><th>Tratamento</th><th>Contratado</th><th>Recebido</th><th>Lab</th><th>Componentes</th><th>Clínica</th><th>Lucro proj.</th><th>Progresso</th><th></th></tr></thead>
          <tbody id="privateTable"></tbody>
        </table></div></div>
      </section>

      <!-- TRABALHOS PROTÉTICOS -->
      <section class="page" id="page-trabalhos">
        <div class="page-head">
          <div><h2>Trabalhos</h2><p>Casos protéticos e cirúrgicos — paciente, etapa, prazo e fluxo.</p></div>
          <div class="page-actions"><button class="btn primary" onclick="openProsthesisModal()">＋ Novo trabalho</button></div>
        </div>
        <div class="grid kpi-grid" style="grid-template-columns:repeat(4,1fr)">
          <div class="kpi"><div class="label">Em acompanhamento</div><div class="value" id="prosthActive">0</div></div>
          <div class="kpi"><div class="label">No laboratório</div><div class="value" id="prosthLab">0</div></div>
          <div class="kpi"><div class="label">Atrasados</div><div class="value" id="prosthLate">0</div></div>
          <div class="kpi"><div class="label">Urgentes</div><div class="value" id="prosthUrgent">0</div></div>
        </div>
        <div class="toolbar">
          <input class="input" id="prosthSearch" type="search" name="chevalier_prosth_q" placeholder="Buscar paciente, código, lab..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderTrabalhos()">
          <select class="select" id="prosthFilter" onchange="renderTrabalhos()">
            <option value="all">Todos</option>
            <option value="protetico">Só protéticos</option>
            <option value="cirurgico">Só cirúrgicos</option>
            <option value="active">Em andamento</option>
            <option value="late">Atrasados</option>
            <option value="urgent">Urgentes</option>
          </select>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Paciente / trabalho</th><th>Laboratório</th><th>Previsão</th><th>Prazo</th><th>Etapa atual</th><th></th></tr></thead>
          <tbody id="prosthTable"></tbody>
        </table></div></div>
      </section>

      <!-- FLUXO DE PRODUÇÃO -->
      <section class="page" id="page-protese">
        <div class="page-head">
          <div>
            <h2>Fluxo de produção</h2>
            <p id="flowSubtitle">Acompanhe casos protéticos e cirúrgicos em quadros separados.</p>
          </div>
          <div class="page-actions"><button class="btn primary" onclick="openProsthesisModal()">＋ Novo trabalho</button></div>
        </div>
        <div class="flow-tabs" role="tablist" aria-label="Tipo de fluxo">
          <button type="button" class="flow-tab active" data-flow="protetico" onclick="setProductionFlow('protetico',this)">Fluxo protético</button>
          <button type="button" class="flow-tab" data-flow="cirurgico" onclick="setProductionFlow('cirurgico',this)">Fluxo cirúrgico</button>
          <button type="button" class="flow-tab" data-flow="todos" onclick="setProductionFlow('todos',this)">Todos</button>
        </div>
        <div id="labColumns"></div>
      </section>

      <!-- ENTREGAS -->
      <section class="page" id="page-agenda">
        <div class="page-head">
          <div><h2>Agenda clínica</h2><p>Organize consultas, retornos, provas, procedimentos e cirurgias — com confirmação e pós-operatório pelo WhatsApp.</p></div>
          <div class="page-actions">
            <button class="btn" onclick="openAgendaAi()" title="Caixinha da IA para as mensagens">✦ IA</button>
            <button class="btn primary" onclick="openAppointmentModal()">＋ Novo agendamento</button>
          </div>
        </div>
        <div class="flow" id="agendaBody"></div>
      </section>

      <section class="page" id="page-componentes">
        <div class="page-head">
          <div><h2>Componentes de implante</h2><p>Ti-Bases, scan bodies, pilares, análogos e mini pilares pedidos para cada paciente: prazo, status e custo do caso.</p></div>
          <div class="page-actions">
            <button class="btn" onclick="openComponentListsModal()" title="Tipos, fabricantes, conexões e fornecedores">⚙ Listas</button>
            <button class="btn" onclick="openImportSpreadsheetModal('components')" title="Planilha Controle de Componentes (XLSX/CSV)">⇪ Importar planilha</button>
            <button class="btn primary" onclick="openComponentOrderModal()">＋ Novo componente</button>
          </div>
        </div>
        <div class="flow" id="componentesBody"></div>
      </section>

      <section class="page" id="page-entregas">
        <div class="page-head">
          <div><h2>Agenda de entregas</h2><p>Trabalhos prontos, provas e prazos dos próximos 14 dias.</p></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Quando</th><th>Paciente</th><th>Trabalho</th><th>Laboratório</th><th>Etapa</th><th>Prazo</th><th></th></tr></thead>
          <tbody id="entregasTable"></tbody>
        </table></div></div>
      </section>

      <!-- TIMELINE -->
      <section class="page" id="page-timeline">
        <div class="page-head">
          <div><h2>Timeline</h2><p>Histórico visual de cada movimentação protética.</p></div>
        </div>
        <div class="card"><div class="card-body" id="prosthTimeline"></div></div>
      </section>

      <!-- CONSULTAR CÓDIGO -->
      <section class="page" id="page-consulta">
        <div class="page-head">
          <div><h2>Consultar código</h2><p>Localize um trabalho pelo código impresso na ficha ou na etiqueta.</p></div>
        </div>
        <div class="grid layout-2">
          <div class="card">
            <div class="card-head"><h3>Consultar pelo código</h3></div>
            <div class="card-body">
              <p class="lookup-lead">Digite o código do trabalho (ex.: GR0001) para abrir a ficha completa.</p>
              <div class="lookup-row">
                <input class="input" id="lookupCode" placeholder="Ex.: GR0001" maxlength="40" onkeydown="if(event.key==='Enter')lookupProsthesis()">
                <button class="btn primary" onclick="lookupProsthesis()">Consultar</button>
              </div>
              <div id="lookupResult" class="lookup-result"></div>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>Do código ao cuidado</h3></div>
            <div class="card-body">
              <ol class="lookup-steps">
                <li><strong>Cadastre o trabalho.</strong><span>Cada caso recebe um código exclusivo.</span></li>
                <li><strong>Acompanhe a etapa.</strong><span>Laboratório, prova, prazo e urgência ficam na ficha.</span></li>
                <li><strong>Consulte quando precisar.</strong><span>Use o código para achar o paciente e o histórico.</span></li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <!-- RECEBIVEIS -->
      <section class="page" id="page-recebiveis">
        <div class="page-head">
          <div>
            <h2>Recebíveis</h2>
            <p>Acompanhe previsto, recebido e em aberto. Baixe parcial ou quite sem alterar o valor original do lançamento.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn" onclick="setReceivablesTab('fechamento')">Fechamento</button>
            <button type="button" class="btn" onclick="openBatchReceiveModal()" title="Cole a lista de repasses (data, paciente, valor) e baixe vários recebíveis de uma vez">⇊ Baixa em lote</button>
            <button class="btn primary" onclick="openReceivableModal()">＋ Novo recebível</button>
          </div>
        </div>
        <div class="bill-tabs recv-tabs" role="tablist" aria-label="Recebíveis">
          <button type="button" class="bill-tab active" data-recv-tab="lista" onclick="setReceivablesTab('lista')">Lista e baixas</button>
          <button type="button" class="bill-tab" data-recv-tab="fechamento" onclick="setReceivablesTab('fechamento')">Fechamento por clínica</button>
        </div>

        <div id="recvPaneLista" data-recv-pane="lista">
          <div class="flow">
            <section class="block">
              <div class="block-head">
                <div class="step" aria-hidden="true">1</div>
                <div>
                  <h3>Panorama do período</h3>
                  <p>Totais da seleção atual — use os filtros abaixo para afunilar.</p>
                </div>
              </div>
              <div class="block-body">
                <div class="grid kpi-grid recv-kpi" style="grid-template-columns:repeat(7,minmax(100px,1fr))">
                  <div class="kpi"><div class="label">Previsto</div><div class="value" id="recvKpiPrevisto">R$ 0</div></div>
                  <div class="kpi kpi-ok"><div class="label">Recebido</div><div class="value" id="recvKpiRecebido">R$ 0</div></div>
                  <div class="kpi kpi-warn"><div class="label">Em aberto</div><div class="value" id="recvKpiAberto">R$ 0</div></div>
                  <div class="kpi"><div class="label">Parciais</div><div class="value" id="recvKpiParcial">0</div></div>
                  <div class="kpi kpi-danger"><div class="label">Vencidos</div><div class="value" id="recvKpiVencido">0</div></div>
                  <div class="kpi kpi-ok"><div class="label">Quitados</div><div class="value" id="recvKpiQuitado">0</div></div>
                  <div class="kpi"><div class="label">Divergências</div><div class="value" id="recvKpiDiverg">0</div></div>
                </div>
              </div>
            </section>
            <section class="block">
              <div class="block-head">
                <div class="step" aria-hidden="true">2</div>
                <div>
                  <h3>Filtrar e localizar</h3>
                  <p>Clínica, procedimento, período, vencimento, forma de pagamento e situação.</p>
                </div>
              </div>
              <div class="block-body">
                <div class="toolbar patients-toolbar recv-toolbar" style="margin:0 0 10px">
                  <input class="input" id="recvSearch" type="search" name="chevalier_recv_q" placeholder="Buscar paciente…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderReceivables()">
                  <select class="select" id="recvClinicFilter" onchange="renderReceivables()"><option value="">Todas as clínicas</option></select>
                  <select class="select" id="recvProcFilter" onchange="renderReceivables()"><option value="">Todos os procedimentos</option></select>
                  <input class="input" id="recvFrom" type="date" title="Período (data do lançamento) de" onchange="renderReceivables()">
                  <input class="input" id="recvTo" type="date" title="até" onchange="renderReceivables()">
                  <select class="select" id="recvDueFilter" onchange="renderReceivables()">
                    <option value="">Vencimento: todos</option>
                    <option value="overdue">Vencidos</option>
                    <option value="open">Em aberto</option>
                    <option value="due7">Vence em 7 dias</option>
                    <option value="diverg">Só divergências</option>
                  </select>
                  <select class="select" id="recvMethodFilter" onchange="renderReceivables()">
                    <option value="">Forma de pgto: todas</option>
                  </select>
                  <input class="input" id="recvMinValue" type="number" min="0" step="0.01" placeholder="Valor mín." title="Valor mínimo do recebível" oninput="renderReceivables()">
                  <input class="input" id="recvMaxValue" type="number" min="0" step="0.01" placeholder="Valor máx." title="Valor máximo do recebível" oninput="renderReceivables()">
                </div>
                <div class="toolbar" style="margin:0">
                  <button type="button" class="filter-chip active" data-recv-status="" onclick="setReceivableFilter('',this)">Todos</button>
                  <button type="button" class="filter-chip" data-recv-status="À receber" onclick="setReceivableFilter('À receber',this)">À receber</button>
                  <button type="button" class="filter-chip" data-recv-status="Recebido parcial" onclick="setReceivableFilter('Recebido parcial',this)">Parcial</button>
                  <button type="button" class="filter-chip" data-recv-status="Faturado / Recebido" onclick="setReceivableFilter('Faturado / Recebido',this)">Recebidos</button>
                  <button type="button" class="filter-chip" data-recv-status="Aguardando acerto" onclick="setReceivableFilter('Aguardando acerto',this)">Aguardando acerto</button>
                </div>
              </div>
            </section>
            <section class="block">
              <div class="block-head">
                <div class="step" aria-hidden="true">3</div>
                <div>
                  <h3>Lançamentos</h3>
                  <p>Abra a ficha ou registre a baixa. O honorário original nunca é substituído pela parcela.</p>
                </div>
              </div>
              <div class="block-body tight">
                <div class="table-wrap"><table>
                  <thead><tr><th>Paciente</th><th>Clínica</th><th>Tratamento</th><th>Valor</th><th>Recebido</th><th>Saldo</th><th>Vencimento</th><th>Status</th><th></th></tr></thead>
                  <tbody id="receivablesTable"></tbody>
                </table></div>
                <div class="flow-hint">Use <strong>Fechamento</strong> no topo para o demonstrativo por clínica com snapshot da regra — sem recalcular histórico.</div>
                <h3 class="section-title">Extrato de baixas</h3>
                <p class="page-subhint">Histórico individual — quitação, parcial ou estorno.</p>
                <div id="receivablesPaymentExtrato"><div class="empty">Nenhuma baixa registrada ainda.</div></div>
              </div>
            </section>
          </div>
        </div>

        <div id="recvPaneFechamento" data-recv-pane="fechamento" hidden>
          <div class="flow">
            <section class="block">
              <div class="block-head">
                <div class="step" aria-hidden="true">1</div>
                <div>
                  <h3>Período e clínica</h3>
                  <p>Demonstrativo usa o snapshot da regra nos lançamentos; não recalcula ao mudar o contrato.</p>
                </div>
              </div>
              <div class="block-body">
                <div class="toolbar patients-toolbar" style="margin:0">
                  <select class="select" id="closeClinic" onchange="onClosingClinicChange()"><option value="">Selecione a clínica</option></select>
                  <input class="input" id="closeFrom" type="date" onchange="renderClinicClosing()">
                  <input class="input" id="closeTo" type="date" onchange="renderClinicClosing()">
                  <button type="button" class="btn" id="closeSuggestBtn" onclick="suggestClosingPeriod()">Usar período do contrato</button>
                </div>
              </div>
            </section>
            <section class="block">
              <div class="block-head">
                <div class="step" aria-hidden="true">2</div>
                <div>
                  <h3>Totais e demonstrativo</h3>
                  <p>Honorários, taxas, reembolsos, recebido e saldo do período.</p>
                </div>
              </div>
              <div class="block-body">
                <div class="grid kpi-grid" style="grid-template-columns:repeat(5,minmax(120px,1fr));margin-bottom:14px">
                  <div class="kpi"><div class="label">Honorários</div><div class="value" id="closeKpiHonor">R$ 0</div></div>
                  <div class="kpi"><div class="label">Taxas</div><div class="value" id="closeKpiTaxa">R$ 0</div></div>
                  <div class="kpi"><div class="label">Reembolsos</div><div class="value" id="closeKpiReemb">R$ 0</div></div>
                  <div class="kpi kpi-ok"><div class="label">Recebido</div><div class="value" id="closeKpiRec">R$ 0</div></div>
                  <div class="kpi kpi-warn"><div class="label">Saldo</div><div class="value" id="closeKpiSaldo">R$ 0</div></div>
                </div>
                <div id="clinicClosingBox"><div class="empty">Selecione clínica e período.</div></div>
              </div>
            </section>
          </div>
        </div>
      </section>

      <!-- CUSTOS -->
      <section class="page" id="page-custos">
        <div class="page-head">
          <div><h2>Custos</h2><p>Despesas operacionais por categoria, vencimento e centro de custo.</p></div>
          <div class="page-actions">
            <button class="btn" id="costReconcileBtn" onclick="openCostReconcileModal()">⇄ Conciliar NF × boletos</button>
            <button class="btn" onclick="openNfeImportModal()" title="Compra do fornecedor: agrupa os boletos e atualiza o custo dos materiais">⇪ Importar NF-e</button>
            <button class="btn" onclick="openBoletoScanModal()" title="Boleto, DAS, DARF, GPS ou FGTS — identifica o tipo e os dados">⎙ Escanear documento</button>
            <button class="btn" onclick="openCostBatchPayModal()" title="Marcar como pagos todos os custos vencidos até uma data">✓ Baixa em lote</button>
            <button class="btn" onclick="openImportSpreadsheetModal('costs')" title="Vários custos de uma vez: planilha CSV/XLSX (ex.: lista de boletos exportada)">⇪ Importar planilha</button>
            <button class="btn primary" onclick="openCostModal()">＋ Novo custo</button>
          </div>
        </div>
          <div class="ai-banner scan-banner">
            <div>
              <strong>Leitor de documentos</strong>
              <p>Boleto, DAS, DARF, GPS ou FGTS: aponte a câmera para o código de barras ou importe o PDF/foto. O sistema identifica o tipo e os dados (valor, vencimento, apuração, multa e juros) — confira e confirme para lançar em Contas a pagar, com alerta se já existir lançamento parecido.</p>
            </div>
            <button class="btn primary" onclick="openBoletoScanModal()">Escanear agora</button>
          </div>
        <div class="grid kpi-grid" style="grid-template-columns:repeat(4,1fr)">
          <div class="kpi"><div class="label">Total lançado</div><div class="value" id="costTotal">R$ 0</div></div>
          <div class="kpi"><div class="label">Pago</div><div class="value" id="costPaid">R$ 0</div></div>
          <div class="kpi"><div class="label">A pagar</div><div class="value" id="costOpen">R$ 0</div></div>
          <div class="kpi"><div class="label">Maior categoria</div><div class="value" id="costLargest">—</div></div>
        </div>
        <div class="toolbar costs-toolbar">
          <div class="view-toggle" role="tablist" aria-label="Visualização dos custos">
            <button type="button" class="view-tab active" data-cview="compra" onclick="setCostsView('compra')">Por compra (NF)</button>
            <button type="button" class="view-tab" data-cview="boletos" onclick="setCostsView('boletos')">Boletos a pagar</button>
            <button type="button" class="view-tab" data-cview="status" onclick="setCostsView('status')">Por status</button>
          </div>
          <span class="costs-view-hint" id="costsViewHint"></span>
        </div>
        <div class="card"><div class="table-wrap"><table class="costs-table">
          <thead><tr><th>Descrição</th><th>Tipo</th><th>Centro</th><th>Data</th><th>Vencimento</th><th>Forma pg.</th><th>Valor</th><th>Status</th><th></th></tr></thead>
          <tbody id="costsTable"></tbody>
        </table></div></div>
      </section>

      <!-- FOLHA -->
      <section class="page" id="page-folha">
        <div class="page-head">
          <div><h2>Folha de pagamento</h2><p>Fixos, diárias, comissões e remuneração por produção.</p></div>
          <div class="page-actions"><button class="btn primary" onclick="openPayrollModal()">＋ Novo lançamento</button></div>
        </div>
        <div class="grid layout-2">
          <div class="card"><div class="card-head"><h3>Lançamentos</h3></div><div class="table-wrap"><table>
            <thead><tr><th>Profissional</th><th>Tipo</th><th>Competência</th><th>Centro</th><th>Valor</th><th>Status</th><th></th></tr></thead>
            <tbody id="payrollTable"></tbody>
          </table></div></div>
          <div class="card"><div class="card-head"><h3>Resumo</h3></div><div class="card-body" id="payrollSummary"></div></div>
        </div>
      </section>

      <!-- PROVISÕES E FLUXO DE CAIXA -->
      <section class="page" id="page-provisoes">
        <div class="page-head">
          <div><h2>Provisões e fluxo de caixa</h2><p>Cobertura das obrigações futuras: provisão requerida × saldo provisionado, semana a semana.</p></div>
          <div class="page-actions"><button class="btn" onclick="openWeeklyDrawModal(0)">Retirada da semana</button></div>
        </div>
        <div class="flow" id="provisoesBody"></div>
      </section>

      <!-- RELATORIOS -->
      <section class="page" id="page-relatorios">
        <div class="page-head">
          <div><h2>Relatórios</h2><p>Análises gerenciais para identificar onde sua margem cresce ou se perde.</p></div>
          <div class="page-actions"><button class="btn" onclick="exportReportCsv()">⇩ Exportar CSV</button></div>
        </div>
        <div class="report-grid">
          <div class="report-tile"><small>Melhor clínica por margem</small><strong id="reportBestClinic">—</strong></div>
          <div class="report-tile"><small>Procedimento mais rentável</small><strong id="reportBestProcedure">—</strong></div>
          <div class="report-tile"><small>Ticket médio</small><strong id="reportTicket">R$ 0</strong></div>
          <div class="report-tile"><small>Custo médio por caso</small><strong id="reportAvgCost">R$ 0</strong></div>
        </div>
        <div class="grid layout-2">
          <div class="card"><div class="card-head"><h3>Rentabilidade por clínica</h3></div><div class="card-body" id="reportClinics"></div></div>
          <div class="card"><div class="card-head"><h3>Rentabilidade por procedimento</h3></div><div class="card-body" id="reportProcedures"></div></div>
        </div>
      </section>

      <!-- MATERIAIS -->
      <section class="page" id="page-materiais">
        <div class="page-head">
          <div><h2>Materiais e banco de preços</h2><p>Marca, fornecedor, embalagem, preço atual e histórico de compra.</p></div>
          <div class="page-actions">
            <button class="btn" onclick="openBarcodeScanModal()">▮▮ Escanear código</button>
            <button class="btn primary" onclick="openMaterialModal()">＋ Novo material</button>
          </div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Material</th><th>Código de barras</th><th>Marca</th><th>Tipo</th><th>Fornecedor</th><th>Embalagem</th><th>Preço atual</th><th>Custo unit.</th><th>Atualizado</th><th></th></tr></thead>
          <tbody id="materialsTable"></tbody>
        </table></div></div>
      </section>

      <!-- ESTOQUE -->
      <section class="page" id="page-estoque">
        <div class="page-head">
          <div><h2>Estoque</h2><p>Saldo, estoque mínimo e valor financeiro imobilizado em materiais. Importação de NF-e atualiza quantidade e custo médio.</p></div>
          <div class="page-actions">
            <button class="btn" onclick="openBarcodeScanModal()">▮▮ Escanear código</button>
            <button class="btn" onclick="openStockModal()">＋ Movimentar estoque</button>
            <button class="btn primary" onclick="openNfeImportModal()">⇩ Importar NF-e</button>
          </div>
        </div>
        <div class="ai-banner scan-banner">
          <div>
            <strong>Importar nota fiscal (XML ou PDF)</strong>
            <p>Envie o XML ou o PDF (DANFE) da NF-e do fornecedor. O sistema lê quantidade e valor unitário, soma no estoque e recalcula o custo médio — procedimentos que usam o material passam a refletir o novo custo.</p>
          </div>
          <button class="btn primary" onclick="openNfeImportModal()">Importar NF-e</button>
        </div>
        <div class="ai-banner scan-banner">
          <div>
            <strong>Leitor de código de barras</strong>
            <p>Use a câmera do celular ou um leitor USB. O código busca o material cadastrado e abre a movimentação de estoque.</p>
          </div>
          <button class="btn primary" onclick="openBarcodeScanModal()">Escanear material</button>
        </div>
        <div class="grid kpi-grid" style="grid-template-columns:repeat(4,1fr)">
          <div class="kpi"><div class="label">Valor em estoque</div><div class="value" id="stockValue">R$ 0</div></div>
          <div class="kpi"><div class="label">Itens abaixo do mínimo</div><div class="value" id="stockLow">0</div></div>
          <div class="kpi"><div class="label">Itens cadastrados</div><div class="value" id="stockItems">0</div></div>
          <div class="kpi"><div class="label">NF-e importadas</div><div class="value" id="stockNfeCount">0</div></div>
        </div>
        <div class="card" style="margin-bottom:16px">
          <div class="card-head"><h3>Últimas NF-e</h3><div class="right"><button class="btn small" onclick="openNfeImportModal()">Importar</button></div></div>
          <div class="table-wrap"><table>
            <thead><tr><th>Data</th><th>NF</th><th>Fornecedor</th><th>Itens</th><th>Total NF</th></tr></thead>
            <tbody id="nfeImportsTable"></tbody>
          </table></div>
        </div>
        <div class="card"><div class="table-wrap"><table>
          <thead><tr><th>Item</th><th>Marca</th><th>Tipo</th><th>Atual</th><th>Mínimo</th><th>Custo unit.</th><th>Valor estoque</th><th>Status</th><th></th></tr></thead>
          <tbody id="stockTable"></tbody>
        </table></div></div>
      </section>

      <!-- BANCO DE DADOS -->
      <section class="page" id="page-banco">
        <div class="page-head">
          <div><h2>Banco de dados</h2><p>Custos unitários, sincronização com fornecedores e ficha de consumo de cada procedimento.</p></div>
          <div class="page-actions" id="bancoActions"></div>
        </div>
        <div class="subtabs" role="tablist">
          <button class="subtab active" data-tab="materiais" onclick="setBancoTab('materiais')">Materiais</button>
          <button class="subtab" data-tab="procedimentos" onclick="setBancoTab('procedimentos')">Procedimentos</button>
        </div>
        <div id="bancoMateriais">
          <div class="ai-banner">
            <div>
              <strong>Assistente de preços</strong>
              <p>Busca Dental Cremer, Dental Speed e Surya Dental, calcula consumo fracionado da embalagem e sugere custo unitário.</p>
            </div>
            <button class="btn primary" onclick="openPriceSyncModal()">↻ Sincronizar preços</button>
          </div>
          <div class="toolbar">
            <input class="input" id="matDbSearch" type="search" name="chevalier_mat_q" placeholder="Buscar material, marca, tipo..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderBanco()">
            <select class="select" id="matDbType" onchange="renderBanco()"><option value="">Todas as categorias</option></select>
            <button class="btn" onclick="recalcAllUnitCosts()">Recalcular fracionados</button>
          </div>
          <div class="card"><div class="table-wrap"><table>
            <thead><tr><th>Material</th><th>Marca</th><th>Tipo</th><th>Embalagem</th><th>Preço embalagem</th><th>Custo unitário</th><th>Estoque</th><th></th></tr></thead>
            <tbody id="bancoMaterialsTable"></tbody>
          </table></div></div>
        </div>
        <div id="bancoProcedimentos" hidden>
          <div class="ai-banner">
            <div>
              <strong>Custo fracionado</strong>
              <p>Atualize a tabela (g/ml/un) sem IA. Na ficha do procedimento, “Recalcular com IA” faz materiais + fracionamento + análise numa só chamada.</p>
            </div>
            <button class="btn primary" onclick="go('procedimentos')">Abrir procedimentos</button>
          </div>
          <div class="toolbar">
            <input class="input" id="procDbSearch" type="search" name="chevalier_procdb_q" placeholder="Buscar procedimento..." autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="renderBanco()">
          </div>
          <div class="card"><div class="table-wrap"><table>
            <thead><tr><th>Procedimento</th><th>Preço</th><th>Materiais</th><th>Lab / extra</th><th>Custo total</th><th>Margem</th><th></th></tr></thead>
            <tbody id="bancoProcTable"></tbody>
          </table></div></div>
        </div>
      </section>

      <!-- CALENDÁRIO -->
      <section class="page" id="page-calendario">
        <div class="page-head">
          <div>
            <h2>Calendário / Lembretes</h2>
            <p>Compromissos clínicos, retornos, revisões de planejamento e alertas do dia.</p>
          </div>
          <div class="page-actions">
            <button class="btn primary" onclick="ChevalierPlan.openReminderModal()">＋ Lembrete</button>
          </div>
        </div>
        <div class="kpi-grid cal-kpis">
          <div class="kpi"><div class="label">Em aberto</div><div class="value" id="calOpen">0</div></div>
          <div class="kpi"><div class="label">Hoje</div><div class="value" id="calToday">0</div></div>
          <div class="kpi"><div class="label">Próximos 7 dias</div><div class="value" id="calWeek">0</div></div>
        </div>
        <div class="toolbar">
          <input class="input" id="calSearch" type="search" name="chevalier_cal_q" placeholder="Buscar lembrete, paciente, tipo…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="ChevalierPlan.renderCalendario()">
          <select class="select" id="calFilter" onchange="ChevalierPlan.renderCalendario()">
            <option value="open">Em aberto</option>
            <option value="today">Hoje</option>
            <option value="all">Todos</option>
            <option value="done">Concluídos</option>
          </select>
        </div>
        <div id="calendarList" class="cal-list"></div>
      </section>

      <!-- PLANEJAMENTO -->
      <section class="page" id="page-planejamento">
        <div class="page-head">
          <div>
            <h2>Planejamento</h2>
            <p>Arquivos ICON, CBCT, guias e avaliação por IA da tomografia de planejamento.</p>
          </div>
          <div class="page-actions">
            <label class="btn primary" for="planFileInput">＋ Enviar arquivo</label>
            <input type="file" id="planFileInput" hidden multiple accept="image/*,.pdf,.dcm,.dicom,.stl,.ply,.zip,.icon,.json,.xml,application/pdf">
          </div>
        </div>
        <div class="kpi-grid cal-kpis">
          <div class="kpi"><div class="label">Arquivos</div><div class="value" id="planCount">0</div></div>
          <div class="kpi"><div class="label">Com análise IA</div><div class="value" id="planAiCount">0</div></div>
        </div>
        <div class="ai-banner">
          <div>
            <strong>IA de tomografia odontológica</strong>
            <p>Envie fatias de CBCT, exports ICON ou PDFs de planejamento. A IA monta achados, riscos anatômicos e sugestões de implante.</p>
          </div>
        </div>
        <div class="plan-upload-bar">
          <input class="input" id="planPatient" placeholder="Paciente (opcional)">
          <select class="select" id="planKind">
            <option>Planejamento ICON / CBCT</option>
            <option>Tomografia / fatia</option>
            <option>Guia cirúrgico</option>
            <option>STL / modelo</option>
            <option>Relatório PDF</option>
            <option>Outro</option>
          </select>
        </div>
        <div class="plan-drop" id="planDrop">
          <strong>Solte arquivos aqui</strong>
          <span>PNG, JPG, PDF, DICOM, STL, ZIP ou export ICON — até 40 MB</span>
        </div>
        <div class="toolbar">
          <input class="input" id="planSearch" type="search" name="chevalier_plan_q" placeholder="Buscar planejamento…" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" oninput="ChevalierPlan.renderPlanejamento()">
        </div>
        <div id="planList" class="plan-list"></div>
      </section>

      <!-- CONFIG -->
      <section class="page" id="page-config">
        <div class="page-head">
          <div><h2>Configurações</h2><p>Preferências financeiras, automações e integrações futuras.</p></div>
        </div>
        <div class="grid settings-layout">
          <div class="card">
            <div class="card-head"><h3>Motor financeiro</h3></div>
            <div class="card-body">
              <div class="settings-row"><div class="desc"><strong>Calcular margem automaticamente</strong><span>Atualiza lucro e margem sempre que custos ou recebimentos mudarem.</span></div><div class="toggle on" id="setAutoMargin" role="switch" aria-checked="true" onclick="toggleSetting('autoMargin', this)"></div></div>
              <div class="settings-row"><div class="desc"><strong>Alertar recebíveis vencidos</strong><span>Destaca cobranças com vencimento anterior à data atual.</span></div><div class="toggle on" id="setAlertOverdue" role="switch" aria-checked="true" onclick="toggleSetting('alertOverdue', this)"></div></div>
              <div class="settings-row"><div class="desc"><strong>Controle de estoque</strong><span>Saldo, estoque mínimo, baixa automática ao lançar tratamento e exigência de implante/enxerto/componente em estoque. Desligado: ficam só materiais (preço e custo) e custos; nada é apagado.</span></div><div class="toggle" id="setStockEnabled" role="switch" aria-checked="false" onclick="toggleSetting('stockEnabled', this)"></div></div>
              <div class="settings-row" data-stock-only><div class="desc"><strong>Alertar estoque mínimo</strong><span>Sinaliza materiais cujo saldo atingiu o mínimo configurado.</span></div><div class="toggle on" id="setAlertStock" role="switch" aria-checked="true" onclick="toggleSetting('alertStock', this)"></div></div>
              <div class="settings-row"><div class="desc"><strong>Ratear custos fixos</strong><span>Preparado para cálculo de lucro líquido por centro de resultado.</span></div><div class="toggle" id="setAllocateFixed" role="switch" aria-checked="false" onclick="toggleSetting('allocateFixed', this)"></div></div>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>OpenAI (API real)</h3></div>
            <div class="card-body">
              <p class="field-hint" id="openaiStatusHint">Carregando status da chave…</p>
              <div class="form-grid" style="margin-top:10px">
                <div class="field full"><label>Chave da API (sk-…)</label><input id="openaiKeyInput" class="input" type="password" autocomplete="off" placeholder="Cole sua chave OpenAI"></div>
                <div class="field"><label>Modelo chat</label><input id="openaiChatModel" class="input" placeholder="gpt-4o-mini"></div>
                <div class="field"><label>Modelo visão</label><input id="openaiVisionModel" class="input" placeholder="gpt-4o-mini"></div>
              </div>
              <div class="row-actions" style="margin-top:10px">
                <button type="button" class="btn primary" onclick="saveOpenAiSettings()">Salvar chave</button>
                <button type="button" class="btn" onclick="testOpenAiSettings()">Testar conexão</button>
              </div>
              <div class="settings-row" style="margin-top:14px"><div class="desc"><strong>IA de custos</strong><span>Analisa ficha, sincroniza materiais e fraciona embalagens (microbrush 100 un, etc.).</span></div><span class="badge b-green">OpenAI</span></div>
              <div class="settings-row"><div class="desc"><strong>IA de cobrança</strong><span>Interpreta regra da clínica em texto.</span></div><span class="badge b-green">OpenAI</span></div>
              <div class="settings-row"><div class="desc"><strong>IA de tomografia</strong><span>Vision + chat no planejamento.</span></div><span class="badge b-green">OpenAI</span></div>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>Notaas (NFS-e)</h3></div>
            <div class="card-body">
              <p class="field-hint" id="notaasStatusHint">Carregando status da chave…</p>
              <div class="form-grid" style="margin-top:10px">
                <div class="field full"><label>API Key (ntaas_…)</label><input id="notaasKeyInput" class="input" type="password" autocomplete="off" placeholder="Cole a chave gerada no Notaas"></div>
                <div class="field"><label>Alíquota ISS (%)</label><input id="notaasAliquota" class="input" type="number" min="0" max="100" step="0.01" placeholder="5"></div>
                <div class="field"><label>Código LC 116</label><input id="notaasServicoCodigo" class="input" placeholder="ex.: 040101 (opcional)"></div>
                <div class="field full"><label>Descrição padrão do serviço</label><input id="notaasServicoDescricao" class="input" placeholder="Serviços odontológicos / honorários profissionais"></div>
              </div>
              <div class="row-actions" style="margin-top:10px">
                <button type="button" class="btn primary" onclick="saveNotaasSettings()">Salvar Notaas</button>
                <button type="button" class="btn" onclick="testNotaasSettings()">Testar conexão</button>
              </div>
              <p class="field-hint" style="margin-top:12px">A chave fica só no servidor (<code>api/config.local.php</code>), fora do Git. Emita pela ficha da cobrança após a baixa.</p>
            </div>
          </div>
          <div class="card">
            <div class="card-head"><h3>Integrações</h3></div>
            <div class="card-body">
              <div class="settings-row"><div class="desc"><strong>Importação assistida</strong><span>Planilha (CSV, HTML, XLSX) ou documento (PDF, foto da folha de honorários) lido pela IA. Você confere o mapeamento, revisa linha a linha e confirma. Duplicatas são ignoradas, sem sobrescrever existentes.</span></div>
                <button type="button" class="btn small primary" onclick="openImportSpreadsheetModal()">Importar arquivo</button>
              </div>
              <div class="settings-row"><div class="desc"><strong>Conciliação e vínculos</strong><span>Saúde dos relacionamentos paciente ↔ tratamentos ↔ financeiro ↔ prótese; reparo de personId e divergências.</span></div>
                <button type="button" class="btn small" onclick="openModuleHealthModal()">Abrir painel</button>
              </div>
              <div class="settings-row"><div class="desc"><strong>Históricos empacotados</strong><span>Allon, Daniele, Gerlúcia, Particular e Custos ficam selados após limpeza operacional — não reentram sozinhos.</span></div><span class="badge b-gray">Selado</span></div>
              <div class="settings-row"><div class="desc"><strong>Banco de preços</strong><span>Assistente busca Dental Cremer, Dental Speed e Surya Dental e calcula custo fracionado.</span></div><span class="badge b-green">Ativo</span></div>
              <div class="settings-row"><div class="desc"><strong>Consumo automático</strong><span>Ao lançar procedimento, materiais da ficha preenchem o custo (editável).</span></div><span class="badge b-green">Ativo</span></div>
              <div class="settings-row"><div class="desc"><strong>Leitor de boletos</strong><span>Escaneia boleto (câmera/arquivo/linha digitável), lança em Custos e alerta duplicatas.</span></div><span class="badge b-green">Ativo</span></div>
              <div class="settings-row"><div class="desc"><strong>Código de barras</strong><span>Lê EAN/código do material para localizar e movimentar estoque.</span></div><span class="badge b-green">Ativo</span></div>
              <div class="settings-row"><div class="desc"><strong>IA gerencial</strong><span>Consultas em linguagem natural sobre lucro e clínicas — evolução futura sobre os dados já conciliados.</span></div><span class="badge b-gray">Próximo</span></div>
              <div class="settings-row"><div class="desc"><strong>Backup local</strong><span>Baixe os dados do protótipo em JSON.</span></div><button class="btn small" onclick="exportData()">Exportar JSON</button></div>
              <div class="settings-row"><div class="desc"><strong>Zerar pacientes</strong><span>Apaga todos os pacientes, tratamentos, recebíveis e baixas, próteses e planejamentos, para recomeçar o cadastro. Mantém custos, folha, agenda, estoque, clínicas e procedimentos. Baixa um backup antes.</span></div>
                <button type="button" class="btn small danger" onclick="wipePatientsData()">Zerar pacientes</button>
              </div>
              <div class="settings-row"><div class="desc"><strong>Zerar dados operacionais</strong><span>Remove pacientes, cobranças, recebimentos, custos e movimentações. Mantém clínicas, procedimentos e itens do estoque com quantidade 0.</span></div>
                <button type="button" class="btn small danger" onclick="wipeOperationalData()">Zerar agora</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>
</div>

<nav class="mobile-bottom-nav" id="mobileBottomNav" aria-label="Navegação principal">
  <button type="button" class="mb-nav-btn active" data-page="dashboard"><span>◫</span>Início</button>
  <button type="button" class="mb-nav-btn" data-page="agenda"><span>◷</span>Agenda</button>
  <button type="button" class="mb-nav-btn" data-page="planejamento"><span>⌖</span>Plano</button>
  <button type="button" class="mb-nav-btn" data-page="pacientes"><span>◉</span>Pacientes</button>
  <button type="button" class="mb-nav-btn" id="mbMenuBtn"><span>☰</span>Menu</button>
</nav>

<div class="modal-backdrop" id="modalRoot">
  <div class="modal">
    <div class="modal-head"><h3 id="modalTitle">Novo lançamento</h3><button onclick="closeModal()">×</button></div>
    <div class="modal-body" id="modalBody"></div>
    <div class="modal-foot"><button class="btn" onclick="closeModal()">Cancelar</button><button class="btn primary" id="modalSave">Salvar</button></div>
  </div>
</div>
<div class="toast" id="toast"></div>

<script src="<?= chevalier_asset_url('assets/js/tax-guide.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/weekly-draw.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/scan-tools.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/dental-catalog.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/procedure-catalog.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/clinic-billing.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/planning-calendar.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/nfe-stock.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/cost-link.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/batch-receive.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/component-orders.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/agenda-core.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/app.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/component-orders-ui.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/agenda-ui.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/import-assist.js') ?>"></script>
<script src="<?= chevalier_asset_url('assets/js/update-manager.js') ?>" defer></script>
</body>
</html>