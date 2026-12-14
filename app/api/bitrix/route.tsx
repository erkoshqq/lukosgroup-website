import { NextResponse } from 'next/server';

const BITRIX_WEBHOOK = process.env.BITRIX_WEBHOOK_URL; // задаётся в настройках Vercel

// Простейшее ограничение частоты: не больше 5 заявок в 10 минут с одного IP.
// Хранится в памяти экземпляра сервера — защищает от примитивного спама, не от целевой атаки.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : '';

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'Некорректный запрос' }, { status: 400 });
  }

  // Ловушка для ботов: скрытое поле, которое человек не видит и не заполняет.
  // Боту отвечаем «успешно», чтобы он не пробовал снова.
  if (clean(data.website, 200)) {
    return NextResponse.json({ success: true });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: 'Слишком много заявок. Попробуйте позже или позвоните нам.' },
      { status: 429 },
    );
  }

  const name = clean(data.name, 100);
  const phone = clean(data.phone, 40);
  const email = clean(data.email, 120);
  const message = clean(data.message, 4000);
  const division = clean(data.division, 60);

  if (!name || phone.replace(/\D/g, '').length < 10) {
    return NextResponse.json({ error: 'Укажите имя и номер телефона.' }, { status: 400 });
  }

  if (!BITRIX_WEBHOOK) {
    console.error('BITRIX_WEBHOOK_URL is not set — lead was not sent', { division });
    return NextResponse.json({ error: 'Не удалось отправить заявку' }, { status: 500 });
  }

  try {
    const response = await fetch(`${BITRIX_WEBHOOK}/crm.lead.add.json`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        fields: {
          TITLE: `Заявка с сайта${division ? ` (${division})` : ''}: ${name}`,
          NAME: name,
          PHONE: [{ VALUE: phone, VALUE_TYPE: 'WORK' }],
          ...(email ? { EMAIL: [{ VALUE: email, VALUE_TYPE: 'WORK' }] } : {}),
          COMMENTS: message,
          SOURCE_ID: 'WEB',
        },
      }),
    });

    const result = await response.json();

    if (!response.ok || result.error) {
      // Подробности — только в логах сервера, посетителю общий текст
      console.error('Bitrix API error:', result.error, result.error_description);
      return NextResponse.json({ error: 'Не удалось отправить заявку' }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Bitrix API Error:', error);
    return NextResponse.json({ error: 'Не удалось отправить заявку' }, { status: 500 });
  }
}
