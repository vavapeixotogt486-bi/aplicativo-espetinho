import { env } from 'cloudflare:workers';
import { NextResponse } from 'next/server';

async function prepare() {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    table_number INTEGER NOT NULL,
    customer TEXT NOT NULL,
    items TEXT NOT NULL DEFAULT '[]',
    total REAL NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'open',
    payment_method TEXT,
    opened_at TEXT NOT NULL,
    closed_at TEXT
  )`).run();
  await env.DB.prepare("CREATE INDEX IF NOT EXISTS idx_orders_active ON orders(status) WHERE status != 'finished'").run();
}

export async function GET() {
  await prepare();
  const result = await env.DB.prepare("SELECT * FROM orders WHERE status != 'finished' ORDER BY id DESC").all();
  return NextResponse.json(result.results.map((row: Record<string, unknown>) => ({
    id: row.id, table: row.table_number, customer: row.customer, items: JSON.parse(String(row.items)),
    total: row.total, status: row.status, opened: row.opened_at,
  })));
}

export async function POST(request: Request) {
  await prepare();
  const body = await request.json() as { table: number; customer: string; items?: unknown[]; total?: number };
  const now = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const result = await env.DB.prepare('INSERT INTO orders (table_number, customer, items, total, status, opened_at) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(body.table, body.customer.trim() || 'Cliente', JSON.stringify(body.items ?? []), body.total ?? 0, 'open', now).run();
  return NextResponse.json({ id: result.meta.last_row_id }, { status: 201 });
}

export async function PATCH(request: Request) {
  await prepare();
  const body = await request.json() as { id: number; status?: string; items?: unknown[]; total?: number; paymentMethod?: string };
  if (body.status === 'finished') {
    await env.DB.prepare("UPDATE orders SET status='finished', payment_method=?, closed_at=? WHERE id=?")
      .bind(body.paymentMethod ?? 'dinheiro', new Date().toISOString(), body.id).run();
  } else {
    const current = await env.DB.prepare('SELECT items FROM orders WHERE id=?').bind(body.id).first<{ items: string }>();
    const previousItems = current?.items ? JSON.parse(current.items) as Array<{ id: number; quantity: number }> : [];
    const incomingItems = (body.items ?? []) as Array<{ id: number; quantity: number }>;
    const mergedItems = [...previousItems];
    for (const item of incomingItems) {
      const existing = mergedItems.find((saved) => saved.id === item.id);
      if (existing) existing.quantity += item.quantity;
      else mergedItems.push(item);
    }
    await env.DB.prepare('UPDATE orders SET items=?, total=?, status=? WHERE id=?')
      .bind(JSON.stringify(mergedItems), body.total ?? 0, body.status ?? 'open', body.id).run();
  }
  return NextResponse.json({ ok: true });
}
