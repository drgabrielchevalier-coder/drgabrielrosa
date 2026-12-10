<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

require_once __DIR__ . '/db.php';
require_once __DIR__ . '/auth-lib.php';
require_once __DIR__ . '/historico-lib.php';
require_once __DIR__ . '/ops-wipe-lib.php';

chevalier_auth_boot();
chevalier_security_headers();
chevalier_auth_require_api();

try {
    $pdo = chevalier_pdo();
} catch (Throwable $e) {
    http_response_code(503);
    echo json_encode([
        'ok' => false,
        'needsSetup' => true,
        'error' => $e->getMessage(),
        'setupUrl' => 'api/setup.php',
    ], JSON_UNESCAPED_UNICODE);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

/**
 * Versão do estado (_rev, guardada no próprio payload). Cada gravação aceita soma 1.
 * O cliente envia __baseRev (a versão em que se baseou): se o banco já está numa versão mais nova
 * (outro aparelho gravou antes), a gravação é recusada com STATE_CONFLICT em vez de sobrescrever.
 */
function chevalier_state_rev($state): int
{
    return is_array($state) ? (int) ($state['_rev'] ?? 0) : 0;
}

if ($method === 'GET' && isset($_GET['rev'])) {
    // consulta leve: só a versão atual (o celular confere ao voltar para o app)
    $row = $pdo->query('SELECT payload, UNIX_TIMESTAMP(updated_at) AS ts FROM app_state WHERE id = 1')->fetch();
    $cur = $row ? json_decode((string) $row['payload'], true) : null;
    echo json_encode(['ok' => true, 'rev' => chevalier_state_rev($cur), 'updatedAt' => $row ? (int) ($row['ts'] ?? 0) : 0], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'GET') {
    $row = $pdo->query('SELECT payload, UNIX_TIMESTAMP(updated_at) AS ts FROM app_state WHERE id = 1')->fetch();
    $state = $row ? json_decode($row['payload'], true) : null;
    $importMeta = null;
    $opsWiped = false;
    if (is_array($state)) {
        // One-shot: zera pacientes/cobranças/estoque ao subir nova versão de limpeza.
        $opsWiped = chevalier_maybe_auto_wipe_ops($state);
        $importMeta = chevalier_historico_apply_to_state($state, false);
        if ($opsWiped || !empty($importMeta['changed'])) {
            $state['_rev'] = chevalier_state_rev($state) + 1;
            $json = json_encode($state, JSON_UNESCAPED_UNICODE);
            if ($json !== false && strlen($json) <= 8_000_000) {
                $stmt = $pdo->prepare('INSERT INTO app_state (id, payload) VALUES (1, :payload)
                    ON DUPLICATE KEY UPDATE payload = VALUES(payload)');
                $stmt->execute(['payload' => $json]);
                $row = $pdo->query('SELECT payload, UNIX_TIMESTAMP(updated_at) AS ts FROM app_state WHERE id = 1')->fetch();
                $state = $row ? json_decode($row['payload'], true) : $state;
            }
        }
    }
    $out = json_encode([
        'ok' => true,
        'state' => $state,
        'updatedAt' => $row ? (int) ($row['ts'] ?? 0) : 0,
        'rev' => chevalier_state_rev($state),
        'historicoImport' => $importMeta,
        'opsWiped' => $opsWiped,
        'csrf' => chevalier_csrf_token(),
    ], JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    if ($out === false) {
        // nunca devolver corpo vazio: o celular não consegue ler e cai na cópia local sem saber por quê
        http_response_code(500);
        echo json_encode(['ok' => false, 'error' => 'Falha ao montar os dados: ' . json_last_error_msg()], JSON_UNESCAPED_UNICODE);
        exit;
    }
    echo $out;
    exit;
}

if ($method === 'POST') {
    chevalier_csrf_require();
    $raw = chevalier_request_body();
    $data = json_decode($raw ?: 'null', true);
    if (!is_array($data)) {
        http_response_code(400);
        echo json_encode(['ok' => false, 'error' => 'JSON inválido'], JSON_UNESCAPED_UNICODE);
        exit;
    }
    // Não persistir token CSRF dentro do blob do app
    unset($data['csrf']);

    // Evolução controlada: recusa wipe acidental (estado parcial/vazio sobre dados reais).
    // Não cria segunda fonte de verdade — continua um único app_state, com guarda.
    $forceWipe = !empty($data['__forceWipe']);
    unset($data['__forceWipe']);
    $baseRev = array_key_exists('__baseRev', $data) && is_numeric($data['__baseRev']) ? (int) $data['__baseRev'] : null;
    unset($data['__baseRev']);
    $existingRow = $pdo->query('SELECT payload FROM app_state WHERE id = 1')->fetch();
    $existing = $existingRow ? json_decode((string) ($existingRow['payload'] ?? ''), true) : null;
    $currentRev = chevalier_state_rev($existing);
    // Concorrência: aparelho com versão antiga não sobrescreve o que outro aparelho gravou depois.
    if ($baseRev !== null && $baseRev < $currentRev && !$forceWipe) {
        http_response_code(409);
        echo json_encode([
            'ok' => false,
            'code' => 'STATE_CONFLICT',
            'error' => 'Os dados foram alterados em outro aparelho. Carregue a versão mais recente antes de gravar.',
            'rev' => $currentRev,
            'csrf' => chevalier_csrf_token(),
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }
    if (is_array($existing) && !$forceWipe) {
        $exPatients = isset($existing['patients']) && is_array($existing['patients']) ? $existing['patients'] : [];
        $exClinics = isset($existing['clinics']) && is_array($existing['clinics']) ? $existing['clinics'] : [];
        $inPatients = array_key_exists('patients', $data) && is_array($data['patients']) ? $data['patients'] : null;
        $inClinics = array_key_exists('clinics', $data) && is_array($data['clinics']) ? $data['clinics'] : null;
        $exCount = count($exPatients);
        $suspiciousEmptyPatients = $exCount >= 3 && is_array($inPatients) && count($inPatients) === 0;
        $missingCore = $exCount >= 1 && ($inPatients === null || $inClinics === null);
        $wipeClinics = count($exClinics) >= 1 && is_array($inClinics) && count($inClinics) === 0;
        // Componentes de implante: lista vazia sobre 3+ itens gravados = apagamento suspeito
        $exComponents = isset($existing['componentOrders']) && is_array($existing['componentOrders']) ? count($existing['componentOrders']) : 0;
        $inComponents = array_key_exists('componentOrders', $data) && is_array($data['componentOrders']) ? $data['componentOrders'] : null;
        $wipeComponents = $exComponents >= 3 && is_array($inComponents) && count($inComponents) === 0;
        // Agenda: mesma proteção
        $exAppointments = isset($existing['appointments']) && is_array($existing['appointments']) ? count($existing['appointments']) : 0;
        $inAppointments = array_key_exists('appointments', $data) && is_array($data['appointments']) ? $data['appointments'] : null;
        $wipeAppointments = $exAppointments >= 3 && is_array($inAppointments) && count($inAppointments) === 0;
        if ($suspiciousEmptyPatients || $missingCore || $wipeClinics || $wipeComponents || $wipeAppointments) {
            http_response_code(409);
            echo json_encode([
                'ok' => false,
                'error' => 'Gravação recusada: payload incompleto ou vazio sobre estado existente. Evita apagar histórico.',
                'code' => 'STATE_WIPE_GUARD',
                'existingPatients' => $exCount,
                'existingComponents' => $exComponents,
                'existingAppointments' => $exAppointments,
                'csrf' => chevalier_csrf_token(),
            ], JSON_UNESCAPED_UNICODE);
            exit;
        }
        // Preserva lotes de importação se o cliente omitir a chave
        if (!array_key_exists('importBatches', $data) && isset($existing['importBatches'])) {
            $data['importBatches'] = $existing['importBatches'];
        }
        if (!array_key_exists('people', $data) && isset($existing['people'])) {
            $data['people'] = $existing['people'];
        }
        if (!array_key_exists('componentOrders', $data) && isset($existing['componentOrders'])) {
            $data['componentOrders'] = $existing['componentOrders'];
        }
        if (!array_key_exists('appointments', $data) && isset($existing['appointments'])) {
            $data['appointments'] = $existing['appointments'];
        }
        if (!isset($data['schemaVersion']) && isset($existing['schemaVersion'])) {
            $data['schemaVersion'] = $existing['schemaVersion'];
        }
    }
    if (!isset($data['schemaVersion'])) {
        $data['schemaVersion'] = 5;
    }
    $data['_rev'] = $currentRev + 1;

    $json = json_encode($data, JSON_UNESCAPED_UNICODE);
    if ($json === false || strlen($json) > 8_000_000) {
        http_response_code(413);
        echo json_encode(['ok' => false, 'error' => 'Estado grande demais para gravar.'], JSON_UNESCAPED_UNICODE);
        exit;
    }

    $stmt = $pdo->prepare('INSERT INTO app_state (id, payload) VALUES (1, :payload)
        ON DUPLICATE KEY UPDATE payload = VALUES(payload)');
    $stmt->execute(['payload' => $json]);
    $ts = (int) $pdo->query('SELECT UNIX_TIMESTAMP(updated_at) FROM app_state WHERE id = 1')->fetchColumn();
    echo json_encode(['ok' => true, 'updatedAt' => $ts, 'rev' => $data['_rev'], 'csrf' => chevalier_csrf_token()], JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(405);
echo json_encode(['ok' => false, 'error' => 'Método não permitido'], JSON_UNESCAPED_UNICODE);
