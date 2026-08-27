'use client';

import { useEffect, useMemo, useState } from 'react';

type Order = { id: number; table: number; customer: string; items: number; total: number; opened: string; status: 'open' | 'preparing' | 'ready' };
type Product = { id: number; name: string; category: string; price: number; image: string; description: string; badge?: string };
const products: Product[] = [
  { id: 1, name: 'Combo Peixoto', category: 'Combos', price: 35.99, image: '/products/combo-peixoto.jpg', description: '6 espetos + baião cremoso grátis', badge: 'Promoção' },
  { id: 2, name: 'Batatinha frita', category: 'Porções', price: 12, image: '/products/batatinha-frita.jpg', description: 'Sequinha e crocante' },
  { id: 3, name: 'Macaxeira frita', category: 'Porções', price: 15, image: '/products/macaxeira-frita.jpg', description: 'Crocante por fora, macia por dentro' },
  { id: 4, name: 'Água Indaiá sem gás 500ml', category: 'Bebidas', price: 5, image: '/products/agua-indaia-sem-gas.webp', description: 'Água mineral Indaiá sem gás, garrafa 500 ml' },
  { id: 5, name: 'Água Crystal com gás 500ml', category: 'Bebidas', price: 5, image: '/products/agua-crystal-com-gas.webp', description: 'Água mineral Crystal com gás, garrafa 500 ml' },
  { id: 6, name: 'Água Crystal sem gás 500ml', category: 'Bebidas', price: 5, image: '/products/agua-crystal-sem-gas.webp', description: 'Água mineral Crystal sem gás, garrafa 500 ml' },
  { id: 7, name: 'Água Indaiá com gás 500ml', category: 'Bebidas', price: 5, image: '/products/agua-indaia-com-gas.webp', description: 'Água mineral Indaiá com gás, garrafa 500 ml' },
  { id: 8, name: 'Coca-Cola lata 350ml', category: 'Bebidas', price: 5, image: '/products/coca-lata-350.webp', description: 'Refrigerante Coca-Cola lata 350 ml bem gelado' },
  { id: 9, name: 'Coca-Cola mini 200ml', category: 'Bebidas', price: 5, image: '/products/coca-mini-200.webp', description: 'Refrigerante Coca-Cola mini 200 ml bem gelado' },
  { id: 10, name: 'Coca-Cola 600ml', category: 'Bebidas', price: 5, image: '/products/coca-600.webp', description: 'Refrigerante Coca-Cola garrafa 600 ml bem gelado' },
  { id: 11, name: 'Coca-Cola Zero lata 350ml', category: 'Bebidas', price: 5, image: '/products/coca-zero-350.webp', description: 'Refrigerante Coca-Cola Zero lata 350 ml bem gelado' },
  { id: 12, name: 'Coca-Cola Zero 600ml', category: 'Bebidas', price: 5, image: '/products/coca-zero-600.webp', description: 'Refrigerante Coca-Cola Zero garrafa 600 ml bem gelado' },
  { id: 13, name: 'Fanta Laranja lata 350ml', category: 'Bebidas', price: 5, image: '/products/fanta-laranja-350.webp', description: 'Refrigerante Fanta Laranja lata 350 ml bem gelado' },
  { id: 14, name: 'Fanta Laranja mini 200ml', category: 'Bebidas', price: 5, image: '/products/fanta-laranja-200.webp', description: 'Refrigerante Fanta Laranja mini 200 ml bem gelado' },
  { id: 15, name: 'Fanta Uva 200ml', category: 'Bebidas', price: 5, image: '/products/fanta-uva-200.webp', description: 'Refrigerante Fanta Uva 200 ml bem gelado' },
  { id: 16, name: 'Fanta Uva lata 350ml', category: 'Bebidas', price: 5, image: '/products/fanta-uva-350.webp', description: 'Refrigerante Fanta Uva lata 350 ml bem gelado' },
  { id: 17, name: 'Kuat lata 350ml', category: 'Bebidas', price: 5, image: '/products/kuat-350.webp', description: 'Refrigerante Kuat Guaraná lata 350 ml bem gelado' },
  { id: 18, name: 'Kuat mini 200ml', category: 'Bebidas', price: 5, image: '/products/kuat-200.webp', description: 'Refrigerante Kuat Guaraná mini 200 ml bem gelado' },
  { id: 19, name: 'Água Natural com gás 500ml', category: 'Bebidas', price: 5, image: '/products/agua-natural-com-gas.webp', description: 'Água Natural com gás, garrafa 500 ml' },
  { id: 20, name: 'Asinha de frango', category: 'Espetinhos', price: 6, image: '/products/asinha-frango.webp', description: 'Espetinho de asinha de frango assado na brasa' },
  { id: 21, name: 'Carne de porco', category: 'Espetinhos', price: 6, image: '/products/carne-porco.webp', description: 'Espetinho de carne de porco temperada na brasa' },
  { id: 22, name: 'Carne de boi', category: 'Espetinhos', price: 6, image: '/products/carne-boi.webp', description: 'Espetinho de carne de boi macia e suculenta' },
  { id: 23, name: 'Coração de boi', category: 'Espetinhos', price: 6, image: '/products/coracao-boi.webp', description: 'Espetinho de coração de boi assado no ponto' },
  { id: 24, name: 'Coração de frango', category: 'Espetinhos', price: 6, image: '/products/coracao-frango.webp', description: 'Espetinho de coração de frango com tempero da casa' },
  { id: 25, name: 'Coxinha de frango', category: 'Espetinhos', price: 6, image: '/products/coxinha-frango.webp', description: 'Espetinho de coxinha de frango dourada na brasa' },
  { id: 26, name: 'Linguiça de frango', category: 'Espetinhos', price: 4, image: '/products/linguica-frango.webp', description: 'Espetinho de linguiça de frango saborosa' },
  { id: 27, name: 'Linguiça mista', category: 'Espetinhos', price: 4, image: '/products/linguica-mista.webp', description: 'Espetinho de linguiça mista assada no ponto certo' },
];
const money = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Home() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [active, setActive] = useState<'visao' | 'mesas' | 'pedidos' | 'menu'>('visao');
  const [showNew, setShowNew] = useState(false);
  const [currentOrder, setCurrentOrder] = useState<Order | null>(null);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [category, setCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const revenue = useMemo(() => orders.reduce((sum, order) => sum + order.total, 0), [orders]);
  const occupiedTables = useMemo(() => new Set(orders.map((order) => order.table)).size, [orders]);
  useEffect(() => {
    fetch('/api/orders').then((response) => response.json()).then((saved: Order[]) => {
      setOrders(saved.map((order) => ({ ...order, items: Array.isArray(order.items) ? (order.items as unknown as Array<{ quantity?: number }>).reduce((sum, item) => sum + (item.quantity ?? 1), 0) : order.items })));
    }).catch(() => undefined);
  }, []);
  useEffect(() => { setDarkMode(localStorage.getItem('espetinho-theme') === 'dark'); }, []);
  function toggleTheme() {
    setDarkMode((current) => {
      const next = !current;
      localStorage.setItem('espetinho-theme', next ? 'dark' : 'light');
      return next;
    });
  }

  async function createOrder(form: FormData) {
    const table = Number(form.get('table'));
    const customer = String(form.get('customer') || 'Cliente');
    const response = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ table, customer }) });
    const saved = await response.json() as { id: number };
    const order: Order = { id: saved.id, table, customer, items: 0, total: 0, opened: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }), status: 'open' };
    setOrders((current) => [order, ...current]);
    setCurrentOrder(order);
    setCart({});
    setShowNew(false);
    setActive('menu');
  }

  function openOrder(order: Order) { setCurrentOrder(order); setCart({}); setActive('menu'); }
  const cartItems = products.filter((product) => cart[product.id]).map((product) => ({ ...product, quantity: cart[product.id] }));
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const filteredProducts = products.filter((product) => (category === 'Todos' || product.category === category) && product.name.toLowerCase().includes(search.toLowerCase()));
  function addProduct(id: number) { setCart((current) => ({ ...current, [id]: (current[id] || 0) + 1 })); }
  function changeQuantity(id: number, amount: number) { setCart((current) => { const quantity = Math.max(0, (current[id] || 0) + amount); return { ...current, [id]: quantity }; }); }
  async function saveItems() {
    if (!currentOrder || !cartCount) return;
    await fetch('/api/orders', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: currentOrder.id, items: cartItems, total: currentOrder.total + cartTotal, status: 'preparing' }) });
    setOrders((current) => current.map((order) => order.id === currentOrder.id ? { ...order, items: order.items + cartCount, total: order.total + cartTotal, status: 'preparing' } : order));
    setCart({}); setActive('pedidos');
  }

  async function finishOrder(order: Order) {
    if (!window.confirm(`Finalizar o pedido #${order.id} da Mesa ${order.table}?`)) return;
    await fetch('/api/orders', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: order.id, status: 'finished', paymentMethod: 'dinheiro' }) });
    setOrders((current) => current.filter((item) => item.id !== order.id));
  }
  return (
    <main className={`app-shell ${darkMode ? 'dark-mode' : ''}`}>
      <aside className="sidebar">
        <div className="brand"><img src="/logo-espetinho-peixoto.png" alt="Espetinho Peixoto" /><div><strong>ESPETINHO</strong><small>PEIXOTO</small></div></div>
        <nav>
          <button className={active === 'visao' ? 'active' : ''} onClick={() => setActive('visao')}><span>⌂</span> Visão geral</button>
          <button className={active === 'mesas' ? 'active' : ''} onClick={() => setActive('mesas')}><span>▦</span> Mesas <b>{occupiedTables}</b></button>
          <button className={active === 'pedidos' ? 'active' : ''} onClick={() => setActive('pedidos')}><span>▤</span> Pedidos <b>{orders.length}</b></button>
        </nav>
        <div className="sidebar-bottom"><button><span>☷</span> Cardápio</button><button><span>⚙</span> Configurações</button><div className="profile"><span>JP</span><div><strong>Jeová Peixoto</strong><small>Administrador</small></div><i>›</i></div></div>
      </aside>
      <section className="content">
        <header><div><h1>{active === 'visao' ? 'Boa noite, Jeová! 👋' : active === 'mesas' ? 'Mesas' : active === 'menu' ? `Pedido • Mesa ${String(currentOrder?.table ?? '').padStart(2, '0')}` : 'Pedidos'}</h1><p>{active === 'menu' ? `Cliente: ${currentOrder?.customer}` : 'Acompanhe o movimento do seu espetinho em tempo real.'}</p></div><div className="header-actions">{active === 'menu' && <button className="back-btn" onClick={() => setActive('visao')}>← Voltar</button>}<button className="theme-btn" onClick={toggleTheme} aria-label={darkMode ? 'Ativar modo claro' : 'Ativar modo noturno'} title={darkMode ? 'Modo claro' : 'Modo noturno'}>{darkMode ? '☀' : '☾'}</button><button className="new-btn" onClick={() => setShowNew(true)}>＋ Novo pedido</button></div></header>
        {active === 'menu' ? <div className="menu-layout"><section className="menu-catalog"><div className="menu-hero"><div><small>NOSSO CARDÁPIO</small><h2>Escolha o seu <em>favorito</em></h2></div><input aria-label="Buscar produto" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="⌕  Buscar por um produto..." /></div><div className="categories">{['Todos','Espetinhos','Porções','Bebidas','Combos'].map((item) => <button key={item} className={category === item ? 'selected' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="products">{filteredProducts.map((product) => <article key={product.id}><div className="product-photo"><img src={product.image} alt={product.name} />{product.badge && <b>{product.badge}</b>}</div><small>{product.category}</small><h3>{product.name}</h3><p>{product.description}</p><footer><strong>{money(product.price)}</strong><button onClick={() => addProduct(product.id)}>Adicionar</button></footer></article>)}</div></section><aside className="cart"><div><span>🛒</span><h2>Comanda da mesa</h2><p>{cartCount ? `${cartCount} item(ns) selecionado(s)` : 'Adicione os produtos escolhidos'}</p></div><div className="cart-items">{cartItems.length ? cartItems.map((item) => <div className="cart-item" key={item.id}><img src={item.image} alt="" /><div><strong>{item.name}</strong><small>{money(item.price)}</small></div><div className="quantity"><button onClick={() => changeQuantity(item.id,-1)}>−</button><b>{item.quantity}</b><button onClick={() => changeQuantity(item.id,1)}>＋</button></div></div>) : <div className="empty-cart"><span>🍢</span><strong>A comanda está vazia</strong><small>Toque em “Adicionar” nos produtos.</small></div>}</div><footer><div><span>Total a adicionar</span><strong>{money(cartTotal)}</strong></div><button disabled={!cartCount} onClick={saveItems}>Confirmar itens na comanda</button></footer></aside></div> : <>
        <div className="stats">
          <article><span className="stat-icon orange">▦</span><div><small>Mesas ocupadas</small><strong>{occupiedTables} <em>/ 8</em></strong><p>Atualizado pelas comandas abertas</p></div></article>
          <article><span className="stat-icon yellow">▤</span><div><small>Pedidos abertos</small><strong>{orders.length}</strong><p>{orders.length ? 'Pedidos reais em andamento' : 'Nenhum pedido aberto'}</p></div></article>
          <article><span className="stat-icon green">R$</span><div><small>Total em comandas</small><strong>{money(revenue)}</strong><p>Somente pedidos abertos</p></div></article>
          <article><span className="stat-icon blue">◴</span><div><small>Tempo médio</small><strong>—</strong><p>Disponível após registrar atendimentos</p></div></article>
        </div>
        <div className="section-title"><div><h2>Mesas</h2><p>Visualize e gerencie as mesas do salão.</p></div><button onClick={() => setActive('mesas')}>Ver todas as mesas <span>→</span></button></div>
        <div className="tables">{[1,2,3,4,5,6,7,8].map((table) => { const order = orders.find((item) => item.table === table); const occupied = Boolean(order); return <button key={table} className={occupied ? 'table occupied' : 'table'} onClick={() => order ? openOrder(order) : setShowNew(true)}><span className="table-top"><i>{occupied ? 'Ocupada' : 'Livre'}</i><b>•••</b></span><strong>Mesa {String(table).padStart(2,'0')}</strong>{occupied ? <><small>{order?.items ?? 0} itens</small><em>{money(order?.total ?? 0)}</em></> : <><small>Disponível</small><em>＋ Abrir mesa</em></>}</button>; })}</div>
        <div className="section-title orders-title"><div><h2>Pedidos recentes</h2><p>Acompanhe os últimos pedidos realizados.</p></div><button onClick={() => setActive('pedidos')}>Ver todos os pedidos <span>→</span></button></div>
        <div className="order-list"><div className="order-head"><span>Pedido</span><span>Mesa / Cliente</span><span>Itens</span><span>Total</span><span>Status</span><span>Horário</span></div>{orders.map(order => <div className="order-row" key={order.id}><span><i className="order-icon">▤</i><strong>#{order.id}</strong></span><span><strong>Mesa {String(order.table).padStart(2,'0')}</strong><small>{order.customer}</small></span><span>{order.items} itens</span><span><strong>{money(order.total)}</strong></span><span><i className={`status ${order.status}`}>{order.status === 'preparing' ? 'Em preparo' : order.status === 'ready' ? 'Pronto' : 'Recebido'}</i></span><span><button className="mini-add" onClick={() => openOrder(order)}>＋ itens</button><button className="finish" onClick={() => finishOrder(order)}>Finalizar</button></span></div>)}</div>
        </>}
      </section>
      {showNew && <div className="modal-backdrop" onClick={() => setShowNew(false)}><form className="modal" onClick={(e) => e.stopPropagation()} action={createOrder}><button type="button" className="close" onClick={() => setShowNew(false)}>×</button><span className="modal-icon">▤</span><h2>Abrir novo pedido</h2><p>Escolha uma mesa e identifique o cliente.</p><label>Mesa<select name="table" defaultValue="" required><option value="" disabled>Selecionar mesa</option><option value="1">Mesa 01</option><option value="4">Mesa 04</option><option value="6">Mesa 06</option><option value="8">Mesa 08</option></select></label><label>Nome do cliente<input name="customer" placeholder="Ex.: Mariana" required /></label><button className="new-btn full">Abrir pedido</button></form></div>}
    </main>
  );
}
