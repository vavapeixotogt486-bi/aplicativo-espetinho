import { sql } from 'drizzle-orm';
import { index, integer, real, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const orders = sqliteTable('orders', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  tableNumber: integer('table_number').notNull(),
  customer: text('customer').notNull(),
  items: text('items').notNull().default('[]'),
  total: real('total').notNull().default(0),
  status: text('status').notNull().default('open'),
  paymentMethod: text('payment_method'),
  openedAt: text('opened_at').notNull(),
  closedAt: text('closed_at'),
}, (table) => [index('idx_orders_active').on(table.status).where(sql`${table.status} != 'finished'`)]);
