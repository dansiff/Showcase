"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Check,
  ChefHat,
  Clock3,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Store,
  Utensils,
  X,
} from "lucide-react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  emoji: string;
  label?: string;
  customizations: { id: string; name: string; price: number }[];
};

type CartLine = {
  id: string;
  item: MenuItem;
  quantity: number;
  customizations: string[];
  note: string;
};

type OrderStatus = "Received" | "Confirmed" | "Preparing" | "Ready" | "Completed";
type DemoOrder = {
  id: string;
  customer: string;
  items: CartLine[];
  total: number;
  pickup: string;
  status: OrderStatus;
  time: string;
};

const categories = ["Popular", "Mains", "Sides", "Drinks"] as const;
type Category = (typeof categories)[number];

const menu: { category: Category; items: MenuItem[] }[] = [
  {
    category: "Popular",
    items: [
      { id: "smash-burger", name: "The Sunday Smash", description: "Two crispy-edged patties, aged cheddar, house pickles, and our signature sauce.", price: 14, emoji: "🍔", label: "Guest favorite", customizations: [{ id: "bacon", name: "Add maple bacon", price: 2 }, { id: "avocado", name: "Add avocado", price: 2 }, { id: "gluten-free", name: "Gluten-free bun", price: 2 }] },
      { id: "crispy-chicken", name: "Crispy Chicken Sandwich", description: "Buttermilk-fried chicken, crunchy slaw, and hot honey on a brioche bun.", price: 13, emoji: "🍗", customizations: [{ id: "extra-pickles", name: "Extra pickles", price: 0 }, { id: "extra-hot", name: "Make it extra hot", price: 0 }] },
      { id: "market-salad", name: "Market Greens", description: "Seasonal greens, roasted squash, toasted pepitas, and lemon dressing.", price: 12, emoji: "🥗", customizations: [{ id: "chicken", name: "Add grilled chicken", price: 4 }, { id: "avocado", name: "Add avocado", price: 2 }] },
    ],
  },
  {
    category: "Mains",
    items: [
      { id: "mushroom-melt", name: "Wild Mushroom Melt", description: "Roasted mushrooms, caramelized onions, gruyère, and thyme on sourdough.", price: 15, emoji: "🥪", customizations: [{ id: "gluten-free", name: "Gluten-free bread", price: 2 }, { id: "side-salad", name: "Swap for side salad", price: 2 }] },
      { id: "tomato-pasta", name: "Sunday Tomato Pasta", description: "Slow-simmered tomato sauce, basil, parmesan, and fresh rigatoni.", price: 16, emoji: "🍝", customizations: [{ id: "meatballs", name: "Add meatballs", price: 4 }, { id: "extra-parmesan", name: "Extra parmesan", price: 1 }] },
      { id: "grain-bowl", name: "Harvest Grain Bowl", description: "Warm farro, crispy chickpeas, seasonal vegetables, and green tahini.", price: 14, emoji: "🥙", customizations: [{ id: "chicken", name: "Add grilled chicken", price: 4 }, { id: "no-dairy", name: "No dairy", price: 0 }] },
    ],
  },
  {
    category: "Sides",
    items: [
      { id: "fries", name: "Rosemary Sea Salt Fries", description: "Golden fries tossed with fresh rosemary and flaky sea salt.", price: 6, emoji: "🍟", customizations: [{ id: "aioli", name: "Add garlic aioli", price: 1 }, { id: "parmesan", name: "Add parmesan", price: 1 }] },
      { id: "mac-cheese", name: "Skillet Mac & Cheese", description: "Creamy three-cheese sauce with a buttery crumb topping.", price: 7, emoji: "🧀", customizations: [{ id: "chili-crisp", name: "Add chili crisp", price: 1 }] },
    ],
  },
  {
    category: "Drinks",
    items: [
      { id: "lemonade", name: "Fresh Mint Lemonade", description: "House-squeezed lemons, garden mint, just the right amount of sweet.", price: 5, emoji: "🍋", customizations: [{ id: "sparkling", name: "Make it sparkling", price: 1 }] },
      { id: "iced-tea", name: "Peach Iced Tea", description: "Brewed black tea with ripe peach and a splash of lemon.", price: 4, emoji: "🧋", customizations: [{ id: "less-sweet", name: "Less sweet", price: 0 }] },
    ],
  },
];

const statusSequence: OrderStatus[] = ["Received", "Confirmed", "Preparing", "Ready", "Completed"];
const money = (amount: number) => `$${amount.toFixed(2)}`;

function lineTotal(line: CartLine) {
  const extras = line.customizations.reduce((total, id) => {
    const option = line.item.customizations.find((customization) => customization.id === id);
    return total + (option?.price ?? 0);
  }, 0);
  return (line.item.price + extras) * line.quantity;
}

function makeSampleOrder(id: string, customer: string, itemId: string, quantity: number, status: OrderStatus, time: string): DemoOrder {
  const item = menu.flatMap((group) => group.items).find((candidate) => candidate.id === itemId) ?? menu[0].items[0];
  const items = [{ id, item, quantity, customizations: [], note: "" }];
  return { id, customer, items, total: lineTotal(items[0]), pickup: "ASAP · 15–20 min", status, time };
}

export default function RestaurantOrderingDemo() {
  const [view, setView] = useState<"order" | "kitchen" | "owner">("order");
  const [category, setCategory] = useState<Category>("Popular");
  const [cart, setCart] = useState<CartLine[]>([]);
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [selectedCustomizations, setSelectedCustomizations] = useState<string[]>([]);
  const [itemNote, setItemNote] = useState("");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customer, setCustomer] = useState("");
  const [phone, setPhone] = useState("");
  const [pickup, setPickup] = useState("ASAP · 15–20 min");
  const [payment, setPayment] = useState("Card ···· 4242");
  const [checkoutError, setCheckoutError] = useState("");
  const [trackedOrderId, setTrackedOrderId] = useState<string | null>(null);
  const [orders, setOrders] = useState<DemoOrder[]>([
    makeSampleOrder("1047", "Jordan Lee", "smash-burger", 2, "Preparing", "2 min ago"),
    makeSampleOrder("1046", "Taylor Kim", "market-salad", 1, "Received", "5 min ago"),
    makeSampleOrder("1045", "Morgan Reed", "mushroom-melt", 1, "Ready", "9 min ago"),
  ]);
  const [nextOrderNumber, setNextOrderNumber] = useState(1048);

  const subtotal = useMemo(() => cart.reduce((total, line) => total + lineTotal(line), 0), [cart]);
  const tax = Math.round(subtotal * 0.0825 * 100) / 100;
  const total = subtotal + tax;
  const trackedOrder = orders.find((order) => order.id === trackedOrderId);
  const visibleItems = menu.find((group) => group.category === category)?.items ?? [];
  const activeOrders = orders.filter((order) => order.status !== "Completed");

  function openCustomizer(item: MenuItem) {
    setCustomizing(item);
    setSelectedCustomizations([]);
    setItemNote("");
  }

  function addCustomizedItem() {
    if (!customizing) return;
    setCart((current) => [...current, {
      id: `${customizing.id}-${Date.now()}`,
      item: customizing,
      quantity: 1,
      customizations: selectedCustomizations,
      note: itemNote.trim(),
    }]);
    setCustomizing(null);
  }

  function changeQuantity(lineId: string, delta: number) {
    setCart((current) => current.flatMap((line) => {
      if (line.id !== lineId) return [line];
      const quantity = line.quantity + delta;
      return quantity > 0 ? [{ ...line, quantity }] : [];
    }));
  }

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!customer.trim() || !phone.trim()) {
      setCheckoutError("Add your name and phone number to continue.");
      return;
    }
    if (!cart.length) {
      setCheckoutError("Add at least one item to your order.");
      return;
    }
    const id = String(nextOrderNumber);
    const order: DemoOrder = { id, customer: customer.trim(), items: cart, total, pickup, status: "Received", time: "Just now" };
    setOrders((current) => [order, ...current]);
    setNextOrderNumber((current) => current + 1);
    setTrackedOrderId(id);
    setCart([]);
    setCheckoutOpen(false);
    setCheckoutError("");
    setView("order");
  }

  function advanceOrder(orderId: string) {
    setOrders((current) => current.map((order) => {
      if (order.id !== orderId) return order;
      const nextStatus = statusSequence[Math.min(statusSequence.indexOf(order.status) + 1, statusSequence.length - 1)];
      return { ...order, status: nextStatus };
    }));
  }

  return (
    <div className="min-h-screen bg-[#f7f5ef] text-[#29271f]">
      <header className="sticky top-0 z-30 border-b border-[#e9e5db] bg-[#f7f5ef]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link href="/restaurant-demo" className="flex items-center gap-3 text-inherit no-underline">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#34433a] text-white"><Utensils size={19} /></span>
            <span><span className="block text-base font-bold tracking-tight">Sunday Table</span><span className="block text-[11px] text-[#777569]">NEIGHBORHOOD KITCHEN</span></span>
          </Link>
          <nav aria-label="Demo views" className="flex rounded-xl bg-[#eeece4] p-1">
            {([
              ["order", "Order", ShoppingBag],
              ["kitchen", "Kitchen", ChefHat],
              ["owner", "Owner", Store],
            ] as const).map(([id, label, Icon]) => (
              <button key={id} onClick={() => setView(id)} className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition sm:px-4 sm:text-sm ${view === id ? "bg-white text-[#34433a] shadow-sm" : "text-[#777569] hover:text-[#29271f]"}`}>
                <Icon size={15} /> <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>
          <div className="hidden items-center gap-2 text-xs font-medium text-[#59664f] sm:flex"><span className="h-2 w-2 rounded-full bg-[#6f9c5e]" /> Open until 9 PM</div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-6 sm:px-6 sm:pt-10">
        {view === "order" && (
          <>
            <section className="relative mb-8 overflow-hidden rounded-[1.75rem] bg-[#34433a] px-6 py-8 text-white sm:px-10 sm:py-11">
              <div className="absolute -right-10 -top-20 h-72 w-72 rounded-full bg-[#b7c28b]/20 blur-3xl" />
              <div className="relative max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-[#e2e8ce]"><span className="h-1.5 w-1.5 rounded-full bg-[#bad48c]" /> GOOD FOOD, RIGHT AROUND THE CORNER</div>
                <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">A little comfort,<br className="hidden sm:block" /> made fresh for you.</h1>
                <p className="mt-4 max-w-md text-sm leading-6 text-[#d0d5c9] sm:text-base">Seasonal plates, familiar favorites, and something sweet. Order ahead and skip the wait.</p>
                <div className="mt-6 flex flex-wrap gap-4 text-xs text-[#e0e2d9] sm:text-sm"><span className="inline-flex items-center gap-2"><Clock3 size={15} /> 15–20 min pickup</span><span>·</span><span>123 Garden Street</span></div>
              </div>
              <div aria-hidden="true" className="absolute bottom-1 right-7 hidden text-[9rem] drop-shadow-xl sm:block">🥘</div>
            </section>

            {trackedOrder && (
              <section className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce4d1] bg-[#eef3e9] p-4 sm:p-5" aria-live="polite">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#59714c]"><Check size={19} /></span>
                  <div><p className="text-sm font-bold">Order #{trackedOrder.id} · {trackedOrder.status}</p><p className="mt-0.5 text-xs text-[#777569]">We’ll have it ready: {trackedOrder.pickup}</p></div>
                </div>
                <div className="flex items-center gap-1 text-[10px] font-semibold text-[#737568] sm:text-xs">
                  {statusSequence.slice(0, 4).map((status, index) => {
                    const complete = statusSequence.indexOf(trackedOrder.status) >= index;
                    return <span key={status} className="flex items-center gap-1.5"><span className={`rounded-full px-2 py-1 ${complete ? "bg-[#d6e1ca] text-[#405338]" : "bg-white text-[#8b897e]"}`}>{status}</span>{index < 3 && <span>—</span>}</span>;
                  })}
                </div>
              </section>
            )}

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
              <section>
                <div className="mb-5 flex items-end justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b8068]">Made with care</p><h2 className="mt-1 text-2xl font-semibold tracking-tight">The menu</h2></div><span className="text-xs text-[#8b897e]">Fresh, local, and delicious</span></div>
                <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
                  {categories.map((name) => <button key={name} onClick={() => setCategory(name)} className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition ${category === name ? "bg-[#34433a] text-white" : "border border-[#e5e1d7] bg-white text-[#777569] hover:border-[#9ca78b]"}`}>{name}</button>)}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {visibleItems.map((item) => (
                    <article key={item.id} className="group rounded-2xl border border-[#e9e5db] bg-white p-4 transition hover:border-[#c5cbb7] hover:shadow-sm">
                      <div className="mb-4 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-[#f3ead8] to-[#e6eadc] text-7xl transition group-hover:scale-[1.01]" aria-hidden="true">{item.emoji}</div>
                      <div className="flex items-start justify-between gap-3"><div><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold">{item.name}</h3>{item.label && <span className="rounded-full bg-[#f6ead7] px-2 py-0.5 text-[10px] font-semibold text-[#987144]">{item.label}</span>}</div><p className="mt-1.5 text-xs leading-5 text-[#777569]">{item.description}</p></div></div>
                      <div className="mt-4 flex items-center justify-between"><span className="font-semibold">{money(item.price)}</span><button onClick={() => openCustomizer(item)} className="inline-flex items-center gap-1.5 rounded-lg bg-[#34433a] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#26342b]"><Plus size={14} /> Add</button></div>
                    </article>
                  ))}
                </div>
              </section>

              <aside className="rounded-2xl border border-[#e9e5db] bg-white p-5 lg:sticky lg:top-24">
                <div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-semibold"><ShoppingCart size={18} /> Your order</h2><span className="rounded-full bg-[#f1f0ea] px-2.5 py-1 text-xs font-medium text-[#777569]">{cart.reduce((sum, line) => sum + line.quantity, 0)} items</span></div>
                {cart.length === 0 ? (
                  <div className="py-9 text-center"><div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#f5f3ed] text-[#9b988d]"><ShoppingBag size={20} /></div><p className="mt-3 text-sm font-medium">Your bag is waiting</p><p className="mt-1 text-xs text-[#8b897e]">Add a favorite to get started.</p></div>
                ) : (
                  <div className="mt-5 space-y-4">
                    {cart.map((line) => <div key={line.id} className="flex items-start justify-between gap-3 border-b border-[#efede7] pb-3"><div className="min-w-0"><p className="text-sm font-medium">{line.item.name}</p>{line.customizations.map((id) => <p key={id} className="mt-1 text-[11px] text-[#777569]">+ {line.item.customizations.find((option) => option.id === id)?.name}</p>)}{line.note && <p className="mt-1 text-[11px] italic text-[#777569]">{line.note}</p>}<div className="mt-2 inline-flex items-center gap-2 rounded-lg border border-[#e9e5db] px-1.5 py-1"><button aria-label={`Remove one ${line.item.name}`} onClick={() => changeQuantity(line.id, -1)} className="text-[#777569] hover:text-[#29271f]"><Minus size={13} /></button><span className="w-4 text-center text-xs">{line.quantity}</span><button aria-label={`Add one ${line.item.name}`} onClick={() => changeQuantity(line.id, 1)} className="text-[#777569] hover:text-[#29271f]"><Plus size={13} /></button></div></div><span className="shrink-0 text-sm font-medium">{money(lineTotal(line))}</span></div>)}
                    <div className="space-y-2 pt-1 text-sm"><div className="flex justify-between text-[#777569]"><span>Subtotal</span><span>{money(subtotal)}</span></div><div className="flex justify-between text-[#777569]"><span>Estimated tax</span><span>{money(tax)}</span></div><div className="flex justify-between border-t border-[#efede7] pt-3 text-base font-semibold"><span>Total</span><span>{money(total)}</span></div></div>
                    <button onClick={() => { setCheckoutError(""); setCheckoutOpen(true); }} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#bd674b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a9553c]">Continue to checkout <ArrowRight size={16} /></button>
                    <p className="text-center text-[10px] leading-4 text-[#8b897e]">Demo checkout · no payment will be charged</p>
                  </div>
                )}
              </aside>
            </div>
          </>
        )}

        {view === "kitchen" && (
          <section>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b8068]">Service view</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Kitchen orders</h1><p className="mt-2 text-sm text-[#777569]">Move orders through the kitchen and keep guests in the loop.</p></div><span className="rounded-full bg-[#e8eddf] px-3 py-1.5 text-xs font-semibold text-[#526348]">{activeOrders.length} active orders</span></div>
            {activeOrders.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {activeOrders.map((order) => <article key={order.id} className="rounded-2xl border border-[#e9e5db] bg-white p-5"><div className="flex items-start justify-between"><div><p className="text-xs font-medium text-[#8b897e]">ORDER #{order.id} · {order.time}</p><h2 className="mt-1 text-lg font-semibold">{order.customer}</h2></div><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${order.status === "Ready" ? "bg-[#e6efe0] text-[#4c6942]" : order.status === "Preparing" ? "bg-[#f7eddb] text-[#987144]" : "bg-[#efede7] text-[#777569]"}`}>{order.status}</span></div>
                <div className="my-4 space-y-3 border-y border-[#efede7] py-4">{order.items.map((line) => <div key={line.id}><div className="flex justify-between gap-3 text-sm"><span><strong>{line.quantity}×</strong> {line.item.name}</span><span className="text-[#777569]">{money(lineTotal(line))}</span></div>{line.customizations.map((id) => <p key={id} className="ml-6 mt-1 text-xs text-[#777569]">+ {line.item.customizations.find((option) => option.id === id)?.name}</p>)}{line.note && <p className="ml-6 mt-1 text-xs italic text-[#987144]">Note: {line.note}</p>}</div>)}</div>
                <div className="mb-4 flex items-center justify-between text-xs text-[#777569]"><span className="flex items-center gap-1.5"><Clock3 size={14} /> Pickup · {order.pickup}</span><strong className="text-sm text-[#29271f]">{money(order.total)}</strong></div>
                <button onClick={() => advanceOrder(order.id)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#d9dfd0] bg-[#f5f7f1] px-4 py-2.5 text-sm font-semibold text-[#46563e] transition hover:bg-[#eaf0e3]">{order.status === "Ready" ? "Mark picked up" : order.status === "Preparing" ? "Mark ready for pickup" : order.status === "Confirmed" ? "Start preparing" : "Confirm order"} <ArrowRight size={15} /></button>
              </article>)}
            </div> : <div className="rounded-2xl border border-[#e9e5db] bg-white p-12 text-center text-sm text-[#777569]">All caught up — no active orders.</div>}
          </section>
        )}

        {view === "owner" && (
          <section>
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b8068]">Sunday Table</p><h1 className="mt-1 text-3xl font-semibold tracking-tight">Owner dashboard</h1><p className="mt-2 text-sm text-[#777569]">A clear view of today’s service.</p></div><button onClick={() => setView("kitchen")} className="inline-flex items-center gap-2 rounded-lg bg-[#34433a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#26342b]">Open kitchen <ArrowRight size={15} /></button></div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Sales today", value: money(orders.reduce((sum, order) => sum + order.total, 642.5)), note: "↑ 12% from last Sunday" },
                { label: "Orders today", value: String(orders.length + 24), note: `${activeOrders.length} orders in progress` },
                { label: "Average order", value: money((642.5 + orders.reduce((sum, order) => sum + order.total, 0)) / (orders.length + 24)), note: "Across today’s orders" },
                { label: "Avg. prep time", value: "16 min", note: "↓ 3 min this week" },
              ].map((stat) => <article key={stat.label} className="rounded-2xl border border-[#e9e5db] bg-white p-5"><p className="text-sm text-[#777569]">{stat.label}</p><p className="mt-3 text-3xl font-semibold tracking-tight">{stat.value}</p><p className="mt-2 text-xs text-[#718064]">{stat.note}</p></article>)}
            </div>
            <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
              <section className="rounded-2xl border border-[#e9e5db] bg-white p-5"><div className="mb-4 flex items-center justify-between"><div><h2 className="font-semibold">Recent orders</h2><p className="mt-1 text-xs text-[#8b897e]">Live updates from the kitchen</p></div><button onClick={() => setView("kitchen")} className="text-xs font-semibold text-[#59664f] hover:underline">View kitchen</button></div>
                <div className="divide-y divide-[#efede7]">{orders.slice(0, 5).map((order) => <div key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-1"><div><p className="text-sm font-medium">{order.customer} <span className="font-normal text-[#8b897e]">· #{order.id}</span></p><p className="mt-1 text-xs text-[#8b897e]">{order.items.reduce((sum, line) => sum + line.quantity, 0)} items · {order.time}</p></div><div className="flex items-center gap-3"><span className="text-sm font-semibold">{money(order.total)}</span><span className="rounded-full bg-[#f1f0ea] px-2.5 py-1 text-[10px] font-semibold text-[#777569]">{order.status}</span></div></div>)}</div>
              </section>
              <aside className="rounded-2xl border border-[#e9e5db] bg-white p-5"><h2 className="font-semibold">Menu snapshot</h2><p className="mt-1 text-xs text-[#8b897e]">{menu.reduce((sum, group) => sum + group.items.length, 0)} items across {categories.length} categories</p><div className="mt-4 space-y-3">{menu.map((group) => <div key={group.category} className="flex items-center justify-between rounded-xl bg-[#f7f5ef] px-3 py-2.5 text-sm"><span>{group.category}</span><span className="text-xs text-[#777569]">{group.items.length} items</span></div>)}</div><div className="mt-5 rounded-xl bg-[#eef3e9] p-3 text-xs leading-5 text-[#58664f]">Your menu, orders, and service metrics in one place — built for independent restaurants.</div></aside>
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-[#e9e5db] bg-[#f1efe8] px-4 py-5 text-center text-[11px] text-[#8b897e]">Sunday Table · Interactive product demo · Sample data only — orders and payments are simulated.</footer>

      {customizing && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#211f1a]/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setCustomizing(null); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="customize-title" className="w-full max-w-lg rounded-t-3xl bg-[#fbfaf6] p-5 shadow-2xl sm:rounded-2xl sm:p-6">
            <div className="flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-wider text-[#8b8068]">Make it yours</p><h2 id="customize-title" className="mt-1 text-xl font-semibold">{customizing.name}</h2><p className="mt-1 text-sm text-[#777569]">Starting at {money(customizing.price)}</p></div><button aria-label="Close customization" onClick={() => setCustomizing(null)} className="rounded-full p-2 text-[#777569] hover:bg-[#efede7]"><X size={18} /></button></div>
            {customizing.customizations.length > 0 && <fieldset className="mt-5"><legend className="mb-2 text-sm font-semibold">Add a little extra</legend><div className="space-y-2">{customizing.customizations.map((option) => <label key={option.id} className="flex cursor-pointer items-center justify-between rounded-xl border border-[#e9e5db] bg-white px-3 py-3 text-sm"><span className="flex items-center gap-3"><input type="checkbox" checked={selectedCustomizations.includes(option.id)} onChange={() => setSelectedCustomizations((current) => current.includes(option.id) ? current.filter((id) => id !== option.id) : [...current, option.id])} className="rounded border-[#c6c1b4] text-[#59664f] focus:ring-[#59664f]" />{option.name}</span><span className="text-xs text-[#777569]">{option.price ? `+${money(option.price)}` : "Free"}</span></label>)}</div></fieldset>}
            <label className="mt-4 block text-sm font-semibold">Note for the kitchen <span className="font-normal text-[#8b897e]">(optional)</span><input value={itemNote} onChange={(event) => setItemNote(event.target.value)} placeholder="Allergies or special requests" className="mt-2 w-full rounded-xl border border-[#e2ded3] bg-white px-3 py-3 text-sm font-normal outline-none focus:border-[#9ca78b]" /></label>
            <button onClick={addCustomizedItem} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#34433a] px-4 py-3 text-sm font-semibold text-white hover:bg-[#26342b]">Add to order <span>·</span> {money(customizing.price + selectedCustomizations.reduce((sum, id) => sum + (customizing.customizations.find((option) => option.id === id)?.price ?? 0), 0))}</button>
          </section>
        </div>
      )}

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#211f1a]/50 p-0 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setCheckoutOpen(false); }}>
          <form onSubmit={placeOrder} className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[#fbfaf6] p-5 shadow-2xl sm:rounded-2xl sm:p-6">
            <div className="flex items-start justify-between"><div><p className="text-xs font-semibold uppercase tracking-wider text-[#8b8068]">Almost there</p><h2 className="mt-1 text-2xl font-semibold">Checkout</h2><p className="mt-1 text-sm text-[#777569]">Your total today is {money(total)}.</p></div><button type="button" aria-label="Close checkout" onClick={() => setCheckoutOpen(false)} className="rounded-full p-2 text-[#777569] hover:bg-[#efede7]"><X size={18} /></button></div>
            <div className="mt-5 space-y-4"><label className="block text-sm font-medium">Name<input required value={customer} onChange={(event) => setCustomer(event.target.value)} autoComplete="name" placeholder="Your name" className="mt-1.5 w-full rounded-xl border border-[#e2ded3] bg-white px-3 py-3 outline-none focus:border-[#9ca78b]" /></label><label className="block text-sm font-medium">Phone<input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} autoComplete="tel" placeholder="(555) 123-4567" className="mt-1.5 w-full rounded-xl border border-[#e2ded3] bg-white px-3 py-3 outline-none focus:border-[#9ca78b]" /></label>
              <label className="block text-sm font-medium">Pickup time<select value={pickup} onChange={(event) => setPickup(event.target.value)} className="mt-1.5 w-full rounded-xl border border-[#e2ded3] bg-white px-3 py-3 outline-none focus:border-[#9ca78b]"><option>ASAP · 15–20 min</option><option>In 30 minutes</option><option>In 45 minutes</option></select></label>
              <fieldset><legend className="mb-2 text-sm font-medium">Payment method</legend><div className="grid grid-cols-2 gap-2">{["Card ···· 4242", "Pay at pickup"].map((method) => <label key={method} className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-3 text-xs font-medium ${payment === method ? "border-[#9ca78b] bg-[#eef3e9] text-[#46563e]" : "border-[#e2ded3] bg-white"}`}><input type="radio" name="payment" value={method} checked={payment === method} onChange={(event) => setPayment(event.target.value)} className="text-[#59664f] focus:ring-[#59664f]" />{method === "Card ···· 4242" && <CreditCard size={15} />}{method}</label>)}</div></fieldset>
            </div>
            {checkoutError && <p role="alert" className="mt-4 rounded-lg bg-[#fae9e4] px-3 py-2 text-sm text-[#9c4c35]">{checkoutError}</p>}
            <div className="mt-5 flex items-center justify-between border-t border-[#e9e5db] pt-4"><span className="text-sm text-[#777569]">Order total · demo only</span><strong className="text-lg">{money(total)}</strong></div>
            <button type="submit" className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#bd674b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#a9553c]">Place demo order <ArrowRight size={16} /></button>
            <p className="mt-3 text-center text-[10px] text-[#8b897e]">No real payment is processed. Your order appears in the kitchen demo.</p>
          </form>
        </div>
      )}
    </div>
  );
}
