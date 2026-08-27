'use client';

import { useEffect, useMemo, useState } from 'react';

type Order = { id: number; table: number; customer: string; items: number; total: number; opened: string; status: 'open' | 'preparing' | 'ready' };
const initialOrders: Order[] = [
  { id: 1048, table: 3, customer: 'Rafael', items: 4, total: 47, opened: '19:32', status: 'preparing' },
  { id: 1047, table: 7, customer: 'Camila', items: 6, total: 76.5, opened: '19:18', status: 'ready' },
  { id: 1046, table: 2, customer: 'João', items: 3, total: 31, opened: '19:05', status: 'open' },
];
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Home() {
  const [orders, setOrders] = useState(initialOrders);
  const [active, setActive] = useState<'visao' | 'mesas' | 'pedidos'>('visao');
  const [showNew, setShowNew] = useState(false);
  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  useEffect(() => {
    fetch('/api/orders').then((response) => response.json()).then((saved: Order[]) => {
      if (saved.length) setOrders(saved.map((order) => ({ ...order, items: Array.isArray(order.items) ? order.items.length : order.items })));
    }).catch(() => undefined);
  }, []);

  async function createOrder(form: FormData) {
    const table = Number(form.get('table'));
    const customer = String(form.get('customer') || 'Cliente');
    const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ table, customer }) });
    const saved = await response.json() as { id: number };
    setOrders((current) => [{ id: saved.id, table, customer, items: 0, total: 0, opened: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), status: 'open' }, ...current]);
    setShowNew(false);
  }

  async function finishOrder(order: Order) {
    if (!window.confirm(`Finalizar o pedido #${order.id} da Mesa ${order.table}?`)) return;
    await fetch('/api/orders', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: order.id, status: 'finished', paymentMethod: 'dinheiro' }) });
    setOrders((current) => current.filter((item) => item.id !== order.id));
  }
  return (
    <main className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-fire">♨</span><div><strong>ESPETINHO</strong><small>PEIXOTO</small></div></div>
        <nav>
          <button className={active === 'visao' ? 'active' : ''} onClick={() => setActive('visao')}><span>⌂</span> Visão geral</button>
          <button className={active === 'mesas' ? 'active' : ''} onClick={() => setActive('mesas')}><span>▦</span> Mesas <b>8</b></button>
          <button className={active === 'pedidos' ? 'active' : ''} onClick={() => setActive('pedidos')}><span>▤</span> Pedidos <b>3</b></button>
        </nav>
        <div className="sidebar-bottom"><button><span>☷</span> Cardápio</button><button><span>⚙</span> Configurações</button><div className="profile"><span>JP</span><div><strong>Jeová Peixoto</strong><small>Administrador</small></div><i>›</i></div></div>
      </aside>
      <section className="content">
        <header><div><h1>{active === 'visao' ? 'Boa noite, Jeová! 👋' : active === 'mesas' ? 'Mesas' : 'Pedidos'}</h1><p>Acompanhe o movimento do seu espetinho em tempo real.</p></div><div className="header-actions"><button className="icon-btn" aria-label="Notificações">♢<i /></button><button className="new-btn" onClick={() => setShowNew(true)}>＋ Novo pedido</button></div></header>
        <div className="stats">
          <article><span className="stat-icon orange">▦</span><div><small>Mesas ocupadas</small><strong>8 <em>/ 12</em></strong><p><i className="up">↑ 2</i> desde a última hora</p></div></article>
          <article><span className="stat-icon yellow">▤</span><div><small>Pedidos abertos</small><strong>{orders.length}</strong><p><i className="warn">●</i> 1 aguardando preparo</p></div></article>
          <article><span className="stat-icon green">R$</span><div><small>Faturamento hoje</small><strong>{money(revenue + 1173.5)}</strong><p><i className="up">↑ 12%</i> comparado a ontem</p></div></article>
          <article><span className="stat-icon blue">◴</span><div><small>Tempo médio</small><strong>18 min</strong><p><i className="down">↓ 3 min</i> comparado a ontem</p></div></article>
        </div>
        <div className="section-title"><div><h2>Mesas</h2><p>Visualize e gerencie as mesas do salão.</p></div><button onClick={() => setActive('mesas')}>Ver todas as mesas <span>→</span></button></div>
        <div className="tables">{[1,2,3,4,5,6,7,8].map((table) => { const occupied = [2,3,5,7].includes(table); const order = orders.find((item) => item.table === table); return <button key={table} className={occupied ? 'table occupied' : 'table'} onClick={() => occupied ? setActive('pedidos') : setShowNew(true)}><span className="table-top"><i>{occupied ? 'Ocupada' : 'Livre'}</i><b>•••</b></span><strong>Mesa {String(table).padStart(2,'0')}</strong>{occupied ? <><small>{order?.items ?? table} itens</small><em>{money(order?.total ?? table * 12.5)}</em></> : <><small>Disponível</small><em>＋ Abrir mesa</em></>}</button>; })}</div>
        <div className="section-title orders-title"><div><h2>Pedidos recentes</h2><p>Acompanhe os últimos pedidos realizados.</p></div><button onClick={() => setActive('pedidos')}>Ver todos os pedidos <span>→</span></button></div>
        <div className="order-list"><div className="order-head"><span>Pedido</span><span>Mesa / Cliente</span><span>Itens</span><span>Total</span><span>Status</span><span>Horário</span></div>{orders.map(order => <button className="order-row" key={order.id} onClick={() => finishOrder(order)} title="Clique para finalizar"><span><i className="order-icon">▤</i><strong>#{order.id}</strong></span><span><strong>Mesa {String(order.table).padStart(2,'0')}</strong><small>{order.customer}</small></span><span>{order.items} itens</span><span><strong>{money(order.total)}</strong></span><span><i className={`status ${order.status}`}>{order.status === 'preparing' ? 'Em preparo' : order.status === 'ready' ? 'Pronto' : 'Recebido'}</i></span><span>{order.opened}<b>›</b></span></button>)}</div>
      </section>
      {showNew && <div className="modal-backdrop" onClick={() => setShowNew(false)}><form className="modal" onClick={(e) => e.stopPropagation()} action={createOrder}><button type="button" className="close" onClick={() => setShowNew(false)}>×</button><span className="modal-icon">▤</span><h2>Abrir novo pedido</h2><p>Escolha uma mesa e identifique o cliente.</p><label>Mesa<select name="table" defaultValue="" required><option value="" disabled>Selecionar mesa</option><option value="1">Mesa 01</option><option value="4">Mesa 04</option><option value="6">Mesa 06</option><option value="8">Mesa 08</option></select></label><label>Nome do cliente<input name="customer" placeholder="Ex.: Mariana" required /></label><button className="new-btn full">Abrir pedido</button></form></div>}
    </main>
  );
}
