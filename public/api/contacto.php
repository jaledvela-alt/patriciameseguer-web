<?php
// Formulario de contacto para Hostinger (PHP).
// Configuración FUERA de la carpeta pública, nunca en el repositorio:
//   /home/<usuario>/domains/patriciameseguer.es/contacto-config.php
// con este contenido (ver README):
//   <?php return ['destino' => 'info@patriciameseguer.es', 'remitente' => 'web@patriciameseguer.es'];
declare(strict_types=1);

function responder(bool $ok, int $estado = 200, string $error = ''): void {
    $json = str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json');
    if ($json) {
        http_response_code($estado);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['ok' => $ok, 'error' => $error ?: null]);
    } else {
        header('Location: ' . ($ok ? '/contacto/gracias/' : '/contacto/?error=1'), true, 303);
    }
    exit;
}
function campo(string $n, int $max): string {
    return mb_substr(trim((string)($_POST[$n] ?? '')), 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { header('Location: /contacto/', true, 303); exit; }

// Antispam: campo trampa, tiempo mínimo de relleno y límite por IP (5 envíos/hora).
$t = (int)($_POST['t'] ?? 0);
if (campo('web', 200) !== '' || ($t > 0 && (int)(microtime(true) * 1000) - $t < 3000)) responder(true);
$ipHash = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('YmdH'));
$registro = sys_get_temp_dir() . '/pm-contacto-' . $ipHash;
$envios = is_file($registro) ? (int)file_get_contents($registro) : 0;
if ($envios >= 5) responder(false, 429, 'limite');

$tipos = ['interiorismo', 'rehabilitacion', 'retail', 'diseno-efimero', 'museografia', 'diseno-de-escenografia', 'direccion-de-arte', 'otro'];
$nombre = campo('nombre', 120);
$email = campo('email', 160);
$telefono = campo('telefono', 30);
$tipo = campo('tipo', 40);
$mensaje = campo('mensaje', 4000);
$consentimiento = ($_POST['consentimiento'] ?? '') === 'si';
if ($nombre === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !in_array($tipo, $tipos, true) || mb_strlen($mensaje) < 5 || !$consentimiento) {
    responder(false, 422, 'validacion');
}

$rutaConfig = dirname($_SERVER['DOCUMENT_ROOT'] ?? __DIR__) . '/contacto-config.php';
$config = is_file($rutaConfig) ? require $rutaConfig : [];
$destino = $config['destino'] ?? 'info@patriciameseguer.es';
$remitente = $config['remitente'] ?? 'web@patriciameseguer.es';

// Evitar inyección de cabeceras
$limpio = fn(string $s): string => str_replace(["\r", "\n"], ' ', $s);
$asunto = '=?UTF-8?B?' . base64_encode('Web: ' . $limpio($nombre) . ' (' . $tipo . ')') . '?=';
$cuerpo = "Nuevo mensaje desde la web\n\n"
    . "Nombre: {$nombre}\nEmail: {$email}\nTeléfono: " . ($telefono ?: '—') . "\nTipo de proyecto: {$tipo}\n\n"
    . "{$mensaje}\n\n"
    . 'Consentimiento de privacidad aceptado el ' . gmdate('c') . "\n";
$cabeceras = implode("\r\n", [
    'From: Web Patricia Meseguer <' . $limpio($remitente) . '>',
    'Reply-To: ' . $limpio($email),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
]);

if (!mail($destino, $asunto, $cuerpo, $cabeceras, '-f' . $remitente)) {
    error_log('Formulario de contacto: mail() falló');
    responder(false, 502, 'envio');
}
@file_put_contents($registro, (string)($envios + 1));
responder(true);
