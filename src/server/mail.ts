/**
 * Письма сервиса.
 *
 * Пока нужен один тип письма — восстановление пароля. Отправляем через
 * Resend, если задан `RESEND_API_KEY`; без ключа письмо не уходит, а в
 * лог попадает предупреждение. В разработке токен возвращается в ответе,
 * чтобы ссылку можно было проверить без почты.
 */

export type MailResult = { sent: boolean; reason?: string };

type Env = Record<string, string | undefined>;

export async function sendResetEmail(
  env: Env,
  to: string,
  link: string
): Promise<MailResult> {
  const key = env.RESEND_API_KEY;
  const from = env.MAIL_FROM ?? "Qrix <noreply@qr-ix.com>";
  if (!key) return { sent: false, reason: "no_key" };

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: "Восстановление пароля Qrix",
        text: [
          "Кто-то запросил сброс пароля для этого адреса.",
          "",
          "Чтобы задать новый пароль, откройте ссылку:",
          link,
          "",
          "Ссылка действует 30 минут и срабатывает один раз.",
          "Если вы ничего не просили, просто игнорируйте письмо.",
        ].join("\n"),
      }),
    });
    if (!res.ok) return { sent: false, reason: `status_${res.status}` };
    return { sent: true };
  } catch {
    return { sent: false, reason: "network" };
  }
}
