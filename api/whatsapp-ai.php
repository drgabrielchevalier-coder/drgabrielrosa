<?php
declare(strict_types=1);

/**
 * Caixinha da IA das mensagens de WhatsApp: reescreve um MODELO de mensagem conforme a ordem do usuário.
 * Recebe só o modelo com {variáveis} — nunca nome, telefone ou dados do paciente (LGPD).
 */
require_once __DIR__ . '/auth-lib.php';
require_once __DIR__ . '/openai-lib.php';
header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');

chevalier_auth_boot();
chevalier_security_headers();
if (!chevalier_auth_logged_in()) {
    http_response_code(401);
    echo json_encode(['ok' => false, 'needsAuth' => true, 'error' => 'Faça login.'], JSON_UNESCAPED_UNICODE);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Método não permitido'], JSON_UNESCAPED_UNICODE);
    exit;
}
chevalier_csrf_require();
$data = json_decode(chevalier_request_body() ?: 'null', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'JSON inválido'], JSON_UNESCAPED_UNICODE);
    exit;
}

$instruction = mb_substr(trim((string) ($data['instruction'] ?? '')), 0, 1200);
$template = mb_substr(trim((string) ($data['template'] ?? '')), 0, 3000);
$kindLabel = mb_substr(trim((string) ($data['kindLabel'] ?? 'Mensagem')), 0, 80);
$style = mb_substr(trim((string) ($data['style'] ?? '')), 0, 600);
$vars = [];
foreach ((is_array($data['variables'] ?? null) ? $data['variables'] : []) as $k => $label) {
    $k = preg_replace('/[^a-z_]/', '', (string) $k);
    if ($k !== '') {
        $vars[$k] = mb_substr((string) $label, 0, 60);
    }
}
if ($instruction === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Escreva como você quer a mensagem.'], JSON_UNESCAPED_UNICODE);
    exit;
}
if (!chevalier_openai_configured()) {
    http_response_code(400);
    echo json_encode(['ok' => false, 'needsOpenAI' => true, 'error' => 'Configure a chave OpenAI em Configurações para usar a IA.'], JSON_UNESCAPED_UNICODE);
    exit;
}

$varList = [];
foreach ($vars as $k => $label) {
    $varList[] = '{' . $k . '} = ' . $label;
}
$prompt = "Você escreve mensagens de WhatsApp para o consultório odontológico do Dr. Gabriel Rosa (cirurgião-dentista, implantes e reabilitação oral).\n"
    . "Tipo de mensagem: {$kindLabel}.\n"
    . "Modelo atual:\n\"\"\"{$template}\"\"\"\n\n"
    . "Ordem do dentista:\n\"\"\"{$instruction}\"\"\"\n"
    . ($style !== '' ? "Estilo geral que ele pediu para todas as mensagens:\n\"\"\"{$style}\"\"\"\n" : '')
    . "\nReescreva o MODELO seguindo a ordem. Regras:\n"
    . "- Português do Brasil, texto pronto para WhatsApp (pode usar *negrito* e quebras de linha).\n"
    . "- Use somente estas variáveis, exatamente entre chaves, onde fizer sentido: " . implode('; ', $varList) . ".\n"
    . "- Não escreva nomes, datas ou horários fixos: use as variáveis.\n"
    . "- Não invente orientações clínicas que não estejam no modelo ou na ordem.\n"
    . "- Mantenha a variável {assinatura} no final, a menos que a ordem peça para tirar.\n"
    . "Responda SOMENTE JSON: {\"template\":\"novo modelo\",\"notes\":\"o que mudou, em uma frase\"}";

$res = chevalier_openai_chat([
    ['role' => 'system', 'content' => 'Você redige modelos de mensagens de WhatsApp para pacientes de um consultório odontológico. Responda só JSON.'],
    ['role' => 'user', 'content' => $prompt],
], ['json' => true, 'max_tokens' => 1200, 'temperature' => 0.4, 'timeout' => 60]);

if (!$res['ok']) {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => $res['error'] ?? 'Falha OpenAI'], JSON_UNESCAPED_UNICODE);
    exit;
}
$parsed = $res['data']['parsed'] ?? null;
$out = is_array($parsed) ? trim((string) ($parsed['template'] ?? '')) : '';
if ($out === '') {
    http_response_code(502);
    echo json_encode(['ok' => false, 'error' => 'A IA não devolveu a mensagem. Tente de novo.'], JSON_UNESCAPED_UNICODE);
    exit;
}
echo json_encode([
    'ok' => true,
    'template' => mb_substr($out, 0, 3000),
    'notes' => mb_substr(trim((string) ($parsed['notes'] ?? '')), 0, 300),
    'model' => $res['data']['model'] ?? null,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
