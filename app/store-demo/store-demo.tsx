"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  LockKeyhole,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState, type FormEvent, type KeyboardEvent } from "react";
import { storeSeed, type StoreProduct, type StoreReview } from "@/data/store-demo/seed";

type Cart = Record<string, number>;
type ReviewFilter = "all" | "photos" | "verified";
type CheckoutDetails = { name: string; email: string; address: string; city: string; region: string; postal: string };
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const paymentMethods = [
  { id: "card", label: "Card", detail: "Credit or debit", symbol: "VISA · MC" },
  { id: "apple-pay", label: "Apple Pay", detail: "Wallet preview", symbol: "Pay" },
  { id: "google-pay", label: "Google Pay", detail: "Wallet preview", symbol: "G Pay" },
  { id: "paypal", label: "PayPal", detail: "Provider preview", symbol: "PayPal" },
  { id: "bnpl", label: "Buy now, pay later", detail: "Affirm / Klarna preview", symbol: "A · K" },
];

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return <span aria-label={`${rating} out of 5 stars`} className="inline-flex items-center gap-0.5 text-[#b77d28]">{Array.from({ length: 5 }, (_, index) => <Star key={index} size={size} fill={index < rating ? "currentColor" : "none"} strokeWidth={1.6} />)}</span>;
}

function ReviewCard({ review }: { review: StoreReview }) {
  return <article className="rounded-2xl border border-[#e7e2d9] bg-white p-5">
    <div className="flex items-start justify-between gap-3"><span className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#eee8dc] text-xs font-semibold text-[#6d5f48]">{review.initials}</span><span><b className="block text-sm text-[#28261f]">{review.name}</b><small className="text-[11px] text-[#969083]">{review.date}</small></span></span><Stars rating={review.rating} size={12} /></div>
    <div className="mt-4"><h3 className="text-sm font-semibold text-[#28261f]">{review.title}</h3><p className="mt-2 text-sm leading-6 text-[#686458]">{review.body}</p></div>
    {review.image && <img src={review.image.src} alt={review.image.alt} loading="lazy" className="mt-4 h-32 w-full rounded-xl object-cover" />}
    <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#f7f5f0] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-[#746b5c]"><CheckCircle2 size={12} />{review.sampleVerifiedPurchase ? "Sample verified purchase layout" : "Sample review"}</span>
  </article>;
}

export default function StoreDemo() {
  const [cart, setCart] = useState<Cart>({});
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const [category, setCategory] = useState("All");
  const [reviewProduct, setReviewProduct] = useState("all");
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>("all");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [selectedColor, setSelectedColor] = useState("");
  const [selectedColors, setSelectedColors] = useState<Record<string, string>>({});
  const [checkoutError, setCheckoutError] = useState("");
  const [checkoutDetails, setCheckoutDetails] = useState<CheckoutDetails>({
    name: "", email: "", address: "", city: "", region: "", postal: "",
  });

  const categories = ["All", ...new Set(storeSeed.products.map((product) => product.category))];
  const visibleProducts = storeSeed.products.filter((product) => category === "All" || product.category === category);
  const cartItems = storeSeed.products.filter((product) => cart[product.id] > 0);
  const itemCount = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const subtotal = cartItems.reduce((sum, product) => sum + product.price * cart[product.id], 0);
  const shipping = subtotal === 0 || subtotal >= 75 ? 0 : 6;
  const total = subtotal + shipping;
  const reviewList = useMemo(() => storeSeed.reviews.filter((review) =>
    (reviewProduct === "all" || review.productId === reviewProduct) &&
    (reviewFilter === "all" || (reviewFilter === "photos" ? Boolean(review.image) : review.sampleVerifiedPurchase))),
  [reviewFilter, reviewProduct]);

  const addToCart = (product: StoreProduct) => {
    setCart((items) => ({ ...items, [product.id]: (items[product.id] ?? 0) + 1 }));
    setSelectedProduct(null);
    setCheckoutDone(false);
    setCartOpen(true);
  };

  const changeQuantity = (productId: string, delta: number) => {
    setCart((items) => {
      const quantity = (items[productId] ?? 0) + delta;
      if (quantity <= 0) {
        const { [productId]: _removed, ...rest } = items;
        return rest;
      }
      return { ...items, [productId]: quantity };
    });
  };

  const closeCart = () => {
    setCartOpen(false);
    setCheckoutDone(false);
    setCheckoutError("");
  };

  const handleCheckout = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCheckoutError("");
    if (!itemCount) {
      setCheckoutError("Your bag is empty. Add an item before checking out.");
      return;
    }
    setCheckoutDone(true);
  };

  const openProduct = (product: StoreProduct) => {
    setSelectedProduct(product);
    setActiveImage(0);
    setSelectedColor(selectedColors[product.id] ?? product.colors[0] ?? "");
  };

  const handleProductKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      setSelectedProduct(null);
      setZoomOpen(false);
    }
  };

  return <div className="min-h-screen bg-[#fbfaf7] text-[#29271f]">
    <div className="flex min-h-[30px] items-center justify-center bg-[#28392f] px-3 py-1.5 text-center text-[10px] font-medium tracking-wide text-[#eee9dd]"><span className="mr-2 h-1.5 w-1.5 rounded-full bg-[#d3bd8f]" />DEMO — Sample data for illustration · no orders or payments are processed</div>
    <div className="bg-[#f0ece3] px-4 py-2 text-center text-[10px] font-medium tracking-wide text-[#5d584d]">{storeSeed.announcement}</div>
    <header className="border-b border-[#e9e5dc] bg-[#fbfaf7]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-7">
        <Link href="/Showcasesites" className="hidden items-center gap-1 text-[11px] font-medium text-[#817b6e] no-underline hover:text-[#29271f] sm:inline-flex"><ArrowLeft size={13} /> Demos</Link>
        <a href="#" className="text-lg font-semibold tracking-[-.04em] text-[#28392f] no-underline sm:text-xl">fieldnote<span className="font-normal text-[#a58b5e]"> supply</span></a>
        <nav className="hidden items-center gap-6 text-[11px] font-medium text-[#686458] md:flex" aria-label="Store navigation"><a href="#shop" className="hover:text-[#28392f]">Shop</a><a href="#story" className="hover:text-[#28392f]">Our approach</a><a href="#reviews" className="hover:text-[#28392f]">Reviews</a></nav>
        <button type="button" onClick={() => { setCartOpen(true); setCheckoutDone(false); }} className="relative inline-flex items-center gap-2 rounded-full border border-[#dcd7cc] px-3.5 py-2 text-xs font-semibold text-[#39372e] hover:bg-white"><ShoppingBag size={15} />Bag{itemCount > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#28392f] px-1 text-[9px] text-white">{itemCount}</span>}</button>
      </div>
    </header>

    <main>
      <section className="relative overflow-hidden border-b border-[#e9e5dc] bg-[#eae5d9]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_30%,rgba(255,255,255,.88),transparent_44%),linear-gradient(120deg,rgba(244,239,229,.5),rgba(216,207,187,.4))]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-5 py-12 sm:px-8 sm:py-16 md:grid-cols-[.9fr_1.1fr] md:py-20">
          <div className="max-w-xl">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#89754d]">Made for everyday movement</p>
            <h1 className="mt-4 font-nacelle text-4xl font-semibold leading-[1.05] tracking-[-.05em] text-[#29382f] sm:text-6xl">Carry a little less.<br />Go a little further.</h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-[#656052] sm:text-base">Considered bags and daily essentials, designed to be useful today and ready for tomorrow.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3"><a href="#shop" className="inline-flex items-center gap-2 rounded-full bg-[#29382f] px-5 py-3 text-xs font-semibold text-white no-underline hover:bg-[#3b5143]">Shop the collection <ArrowRight size={14} /></a><span className="text-[10px] text-[#827c6f]">Free shipping at $75 · sample offer</span></div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-[#cfc7b7] pt-5 text-[10px] text-[#6f6a5d]"><span className="inline-flex items-center gap-1.5"><RotateCcw size={13} />30-day returns · sample policy</span><span className="inline-flex items-center gap-1.5"><LockKeyhole size={13} />Secure checkout preview</span></div>
          </div>
          <button type="button" onClick={() => openProduct(storeSeed.products[0])} className="group relative block min-h-[300px] overflow-hidden rounded-[1.5rem] bg-[#d8d1c3] text-left sm:min-h-[420px]">
            <img src={storeSeed.products[0].images[0].src} alt={storeSeed.products[0].images[0].alt} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-2 text-[10px] font-semibold text-[#34372f] shadow-sm">Explore the Commuter Pack <ArrowRight className="ml-1 inline" size={12} /></span>
            <span className="absolute right-4 top-4 rounded-full bg-[#fbfaf7]/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wide text-[#56604f]">Field-tested form · demo</span>
          </button>
        </div>
      </section>

      <section id="shop" className="mx-auto max-w-7xl px-4 py-12 sm:px-7 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#967d50]">The everyday collection</p><h2 className="mt-2 text-3xl font-semibold tracking-[-.04em] text-[#29382f]">Good things, made useful.</h2><p className="mt-2 text-xs text-[#827c6f]">Sample catalog and product photography for this storefront demo.</p></div>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-1" aria-label="Filter products by category">{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`shrink-0 rounded-full border px-3.5 py-2 text-[10px] font-semibold transition ${category === item ? "border-[#29382f] bg-[#29382f] text-white" : "border-[#ded9cf] bg-transparent text-[#696458] hover:bg-white"}`}>{item}</button>)}</div>
        </div>
        <div className="mt-7 grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => {
            const productReviews = storeSeed.reviews.filter((review) => review.productId === product.id);
            return <article key={product.id} className="group min-w-0">
              <button type="button" onClick={() => openProduct(product)} className="relative block w-full overflow-hidden rounded-2xl bg-[#eee9df] text-left">
                <img src={product.images[0].src} alt={product.images[0].alt} loading={product.featured ? "eager" : "lazy"} className="aspect-[.86] w-full object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                {product.compareAtPrice && <span className="absolute left-3 top-3 rounded-full bg-[#fbfaf7] px-2.5 py-1 text-[9px] font-semibold text-[#605a4e]">Sample offer</span>}
                <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-[#fbfaf7]/95 text-[#29382f] shadow-sm transition group-hover:scale-105"><ZoomIn size={15} /></span>
              </button>
              <div className="mt-3 flex items-start justify-between gap-2"><button type="button" onClick={() => openProduct(product)} className="text-left text-sm font-semibold text-[#303027] hover:underline">{product.name}</button><span className="whitespace-nowrap text-xs font-medium text-[#474438]">{currency.format(product.price)}</span></div>
              <div className="mt-1 flex items-center gap-1.5"><Stars rating={productReviews.length ? Math.round(productReviews.reduce((sum, review) => sum + review.rating, 0) / productReviews.length) : 5} size={10} /><span className="text-[9px] text-[#8b8578]">({productReviews.length} sample)</span></div>
              <p className="mt-2 line-clamp-2 min-h-8 text-[11px] leading-5 text-[#807a6e]">{product.description}</p>
              <button type="button" onClick={() => addToCart(product)} className="mt-3 w-full rounded-lg border border-[#d9d4c9] px-3 py-2.5 text-[10px] font-semibold text-[#37453a] transition hover:border-[#29382f] hover:bg-[#f1eee8]">Quick add · {currency.format(product.price)}</button>
            </article>;
          })}
        </div>
      </section>

      <section id="story" className="border-y border-[#e8e2d6] bg-[#f0ece3]">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 sm:px-7 sm:py-16 md:grid-cols-3">
          {[[Truck,"A little easier","Complimentary shipping at $75 in this sample shop."],[RotateCcw,"Room to decide","30-day returns shown as a sample policy; replace with your actual terms."],[ShieldCheck,"Checkout confidence","A clear, guest-first checkout layout ready for your real payment setup."]].map(([Icon,title,description]) => { const FeatureIcon = Icon as typeof Truck; return <div key={title as string} className="rounded-2xl border border-[#e0d9cb] bg-[#fbfaf7] p-5"><FeatureIcon size={18} className="text-[#8f774b]" /><h3 className="mt-4 text-sm font-semibold text-[#35352c]">{title as string}</h3><p className="mt-2 text-xs leading-5 text-[#787365]">{description as string}</p></div>; })}
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-7xl px-4 py-12 sm:px-7 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#967d50]">Notes from the field · sample reviews</p><h2 className="mt-2 text-3xl font-semibold tracking-[-.04em] text-[#29382f]">Made better by the details.</h2><p className="mt-2 max-w-xl text-xs leading-5 text-[#817b70]">Illustrative reviews and images only—not real customer feedback. Connect a verified review source before using these claims in a live store.</p></div>
          <div className="flex flex-wrap gap-2">
            <label className="sr-only" htmlFor="review-product">Filter reviews by product</label>
            <select id="review-product" value={reviewProduct} onChange={(event) => setReviewProduct(event.target.value)} className="rounded-full border border-[#ded9cf] bg-white px-3 py-2 text-[10px] text-[#5f5a4f]"><option value="all">All products</option>{storeSeed.products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}</select>
            {([{ id: "all", text: "All samples" }, { id: "photos", text: "With photos" }, { id: "verified", text: "Verified layout" }] as { id: ReviewFilter; text: string }[]).map((filter) => <button key={filter.id} type="button" onClick={() => setReviewFilter(filter.id)} className={`rounded-full border px-3 py-2 text-[10px] font-semibold ${reviewFilter === filter.id ? "border-[#29382f] bg-[#29382f] text-white" : "border-[#ded9cf] text-[#686458]"}`}>{filter.text}</button>)}
          </div>
        </div>
        {reviewList.length ? <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{reviewList.map((review) => <ReviewCard key={review.id} review={review} />)}</div> : <p className="mt-8 rounded-xl border border-dashed border-[#d7d0c3] p-8 text-center text-sm text-[#817b70]">No sample reviews match these filters.</p>}
      </section>
    </main>

    <footer className="border-t border-[#e9e5dc] bg-[#f4f1ea]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-[10px] text-[#817b70]"><span className="font-semibold tracking-wide text-[#4c554a]">fieldnote supply <span className="font-normal">· sample storefront</span></span><span>Sample policies, product content, reviews, and payment methods. No real orders.</span><Link href="/Showcasesites" className="text-[#58624f] no-underline hover:underline">Back to demos</Link></div>
    </footer>

    {selectedProduct && <div className="fixed inset-0 z-[70] flex items-end justify-center bg-[#161912]/55 p-0 backdrop-blur-[2px] sm:items-center sm:p-5" onKeyDown={handleProductKey}>
      <button type="button" className="absolute inset-0 cursor-default" aria-label="Close product details" onClick={() => setSelectedProduct(null)} />
      <section role="dialog" aria-modal="true" aria-labelledby="product-title" className="relative z-10 max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-2xl bg-[#fbfaf7] shadow-2xl sm:rounded-2xl">
        <button type="button" onClick={() => setSelectedProduct(null)} aria-label="Close product details" className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#34372f] shadow"><X size={17} /></button>
        <div className="grid md:grid-cols-[1.05fr_.95fr]">
          <div className="bg-[#eee9df] p-3 sm:p-5">
            <button type="button" onClick={() => setZoomOpen(true)} className="group relative block w-full overflow-hidden rounded-xl bg-[#ddd6c9]">
              <img src={selectedProduct.images[activeImage]?.src} alt={selectedProduct.images[activeImage]?.alt} className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-[1.015]" />
              <span className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-2 text-[9px] font-semibold text-[#36352e]"><ZoomIn size={13} />Tap to zoom</span>
            </button>
            <div className="mt-2 grid grid-cols-3 gap-2">{selectedProduct.images.map((image, index) => <button key={image.src} type="button" aria-label={`View product image ${index + 1}`} onClick={() => setActiveImage(index)} className={`overflow-hidden rounded-lg border-2 ${activeImage === index ? "border-[#65735f]" : "border-transparent"}`}><img src={image.src} alt={image.alt} loading="lazy" className="aspect-[1.4] w-full object-cover" /></button>)}</div>
          </div>
          <div className="p-5 sm:p-8">
            <p className="text-[9px] font-bold uppercase tracking-[.16em] text-[#96835e]">{selectedProduct.category} · FIELDNOTE SUPPLY</p>
            <h2 id="product-title" className="mt-2 text-2xl font-semibold tracking-[-.04em] text-[#29382f]">{selectedProduct.name}</h2>
            <div className="mt-3 flex items-center gap-2"><Stars rating={Math.round(storeSeed.reviews.filter((review) => review.productId === selectedProduct.id).reduce((sum, review) => sum + review.rating, 0) / Math.max(1, storeSeed.reviews.filter((review) => review.productId === selectedProduct.id).length))} /><span className="text-[10px] text-[#827c6f]">{storeSeed.reviews.filter((review) => review.productId === selectedProduct.id).length} sample reviews</span></div>
            <p className="mt-4 text-xl font-semibold text-[#30352d]">{currency.format(selectedProduct.price)}{selectedProduct.compareAtPrice && <del className="ml-2 text-sm font-normal text-[#9a9386]">{currency.format(selectedProduct.compareAtPrice)}</del>}</p>
            <p className="mt-4 text-sm leading-6 text-[#686458]">{selectedProduct.description}</p>
            <ul className="mt-4 space-y-2 text-xs text-[#686458]">{selectedProduct.details.map((detail) => <li key={detail} className="flex gap-2"><Check size={14} className="shrink-0 text-[#738063]" />{detail}</li>)}</ul>
            <div className="mt-5"><p className="mb-2 text-[9px] font-bold uppercase tracking-[.12em] text-[#817b70]">Color · {selectedColor}</p><div className="flex flex-wrap gap-2">{selectedProduct.colors.map((color, index) => <button key={color} type="button" onClick={() => { setSelectedColor(color); setSelectedColors((colors) => ({ ...colors, [selectedProduct.id]: color })); }} className={`rounded-full border px-3 py-1.5 text-[10px] ${selectedColor === color ? "border-[#53624f] bg-[#eef0e9] text-[#394536]" : "border-[#ded9cf] text-[#777164]"}`}><span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${index === 0 ? "bg-[#879279]" : index === 1 ? "bg-[#c6b89c]" : "bg-[#394038]"}`} />{color}</button>)}</div></div>
            <button type="button" onClick={() => addToCart(selectedProduct)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-[#29382f] px-4 py-3.5 text-xs font-semibold text-white hover:bg-[#3b5143]">Add to bag · {currency.format(selectedProduct.price)} <ShoppingBag size={14} /></button>
            <div className="mt-4 grid grid-cols-2 gap-2 text-[9px] text-[#777164]"><span className="flex items-center gap-1.5"><LockKeyhole size={12} />Secure checkout preview</span><span className="flex items-center gap-1.5"><RotateCcw size={12} />Sample 30-day returns</span></div>
            <p className="mt-4 rounded-lg bg-[#f0ece3] px-3 py-2 text-[9px] leading-4 text-[#797365]">Demo listing: product details, offer, and policies are examples and are not live terms.</p>
          </div>
        </div>
      </section>
    </div>}

    {zoomOpen && selectedProduct && <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-3 sm:p-8" role="dialog" aria-modal="true" aria-label="Zoomed product image">
      <button type="button" onClick={() => setZoomOpen(false)} aria-label="Close zoomed image" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><X size={20} /></button>
      <button type="button" aria-label="Previous image" onClick={() => setActiveImage((index) => (index + selectedProduct.images.length - 1) % selectedProduct.images.length)} className="absolute left-3 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronLeft size={22} /></button>
      <img src={selectedProduct.images[activeImage]?.src} alt={selectedProduct.images[activeImage]?.alt} className="max-h-full max-w-full rounded-lg object-contain" />
      <button type="button" aria-label="Next image" onClick={() => setActiveImage((index) => (index + 1) % selectedProduct.images.length)} className="absolute right-3 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"><ChevronRight size={22} /></button>
    </div>}

    {cartOpen && <div className="fixed inset-0 z-[80] flex justify-end bg-[#161912]/45 backdrop-blur-[2px]">
      <button type="button" aria-label="Close bag" className="absolute inset-0 cursor-default" onClick={closeCart} />
      <aside className="relative z-10 flex h-full w-full max-w-xl flex-col bg-[#fbfaf7] shadow-2xl" aria-label="Shopping bag and guest checkout">
        <div className="flex items-center justify-between border-b border-[#e9e5dc] px-5 py-4">
          <span><b className="block text-sm text-[#29382f]">{checkoutDone ? "Order preview" : "Your bag"}</b><small className="text-[10px] text-[#898273]">{checkoutDone ? "Demo confirmation" : `${itemCount} ${itemCount === 1 ? "item" : "items"} · guest checkout`}</small></span>
          <button type="button" onClick={closeCart} aria-label="Close bag" className="grid h-8 w-8 place-items-center rounded-full text-[#777164] hover:bg-[#efebe3]"><X size={16} /></button>
        </div>
        {checkoutDone ? <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#e9eee5] text-[#536c4d]"><CheckCircle2 size={25} /></span>
          <p className="mt-5 text-[9px] font-bold uppercase tracking-[.16em] text-[#8f7a52]">SAMPLE ORDER COMPLETE</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#29382f]">Thanks, {checkoutDetails.name.split(/\s+/)[0] || "friend"}.</h2>
          <p className="mt-2 text-sm leading-6 text-[#777164]">This is a local checkout demonstration. Nothing was charged, sent, or saved.</p>
          <div className="mt-6 rounded-xl border border-[#e5dfd3] bg-white p-4"><p className="text-[9px] font-bold uppercase tracking-wide text-[#898273]">ORDER SUMMARY · SAMPLE</p>{cartItems.map((product) => <div key={product.id} className="flex justify-between gap-3 py-2 text-xs"><span>{cart[product.id]} × {product.name}</span><b>{currency.format(product.price * cart[product.id])}</b></div>)}<div className="mt-2 flex justify-between border-t border-[#eee9df] pt-3 text-sm font-semibold"><span>Total preview</span><span>{currency.format(total)}</span></div></div>
          <div className="mt-4 rounded-lg bg-[#f0ece3] p-3 text-[10px] leading-5 text-[#736c5e]">Payment option selected: {paymentMethods.find((method) => method.id === paymentMethod)?.label}. The payment provider is not connected in this demo.</div>
          <button type="button" onClick={() => { setCart({}); closeCart(); }} className="mt-6 w-full rounded-lg bg-[#29382f] px-4 py-3 text-xs font-semibold text-white">Continue browsing</button>
        </div> : <form onSubmit={handleCheckout} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 overflow-y-auto px-5 py-4">
            {!itemCount ? <div className="py-12 text-center"><ShoppingBag size={24} className="mx-auto text-[#aaa395]" /><p className="mt-3 text-sm font-semibold text-[#4c4a41]">Your bag is taking a breather.</p><p className="mt-1 text-xs text-[#898273]">Add something useful to get started.</p></div> : <>
              <div className="space-y-4">{cartItems.map((product) => <div key={product.id} className="flex gap-3 border-b border-[#eee9df] pb-4">
                <img src={product.images[0].src} alt="" className="h-20 w-20 rounded-lg bg-[#eee9df] object-cover" />
              <div className="min-w-0 flex-1"><b className="block text-xs text-[#38372f]">{product.name}</b><small className="mt-1 block text-[10px] text-[#898273]">{selectedColors[product.id] ?? product.colors[0]}</small><div className="mt-3 flex items-center justify-between gap-3"><div className="flex items-center rounded-full border border-[#e2ddd2]"><button type="button" onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`} className="grid h-7 w-7 place-items-center text-[#716b5e]"><Minus size={12} /></button><span className="w-5 text-center text-[10px]">{cart[product.id]}</span><button type="button" onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`} className="grid h-7 w-7 place-items-center text-[#716b5e]"><Plus size={12} /></button></div><b className="text-xs text-[#39372e]">{currency.format(product.price * cart[product.id])}</b></div></div>
              </div>)}</div>

              <div className="mt-5 rounded-xl border border-[#e6e1d7] bg-white p-4">
                <div className="mb-3 flex items-center justify-between"><h2 className="text-xs font-semibold text-[#36352d]">Guest checkout</h2><span className="rounded-full bg-[#edf1ea] px-2 py-1 text-[8px] font-bold uppercase tracking-wide text-[#586650]">No account needed</span></div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[["name","Full name","text"],["email","Email address","email"],["address","Street address","text"],["city","City","text"],["region","State / region","text"],["postal","ZIP / postal code","text"]].map(([key,label,type]) => <label key={key} className={`block text-[9px] font-semibold uppercase tracking-wide text-[#817b70] ${key === "address" ? "sm:col-span-2" : ""}`}>{label}<input required type={type} autoComplete={key === "name" ? "name" : key === "email" ? "email" : key === "address" ? "street-address" : key === "city" ? "address-level2" : key === "region" ? "address-level1" : "postal-code"} value={checkoutDetails[key as keyof CheckoutDetails]} onChange={(event) => setCheckoutDetails((details) => ({ ...details, [key]: event.target.value }))} className="mt-1.5 w-full rounded-lg border border-[#e4dfd5] bg-[#fdfcf9] px-3 py-2.5 text-xs normal-case tracking-normal text-[#36352d] outline-none focus:border-[#77846d]" /></label>)}
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-[#e6e1d7] bg-white p-4">
                <div className="mb-3 flex items-start justify-between gap-2"><span><h2 className="text-xs font-semibold text-[#36352d]">Choose how to pay</h2><small className="mt-1 block text-[9px] text-[#969083]">Illustrative choices · none are connected</small></span><CreditCard size={16} className="text-[#837b6b]" /></div>
                <div className="grid gap-2 sm:grid-cols-2">{paymentMethods.map((method) => <button key={method.id} type="button" onClick={() => setPaymentMethod(method.id)} className={`flex items-center justify-between rounded-lg border px-3 py-2.5 text-left ${paymentMethod === method.id ? "border-[#78836d] bg-[#f2f4ee]" : "border-[#eee9df] hover:bg-[#fbfaf7]"}`}><span className="flex items-center gap-2.5"><span className="grid h-7 w-8 place-items-center rounded bg-white text-[8px] font-bold text-[#5a6456]">{method.symbol}</span><span><b className="block text-[10px] text-[#45433a]">{method.label}</b><small className="text-[8px] text-[#9a9488]">{method.detail}</small></span></span><span className={`grid h-4 w-4 place-items-center rounded-full border ${paymentMethod === method.id ? "border-[#64735d] bg-[#64735d] text-white" : "border-[#d7d1c5]"}`}>{paymentMethod === method.id && <Check size={10} />}</span></button>)}</div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[9px] text-[#7c7669]"><span className="inline-flex items-center gap-1.5"><LockKeyhole size={12} />Secure checkout preview</span><span className="inline-flex items-center gap-1.5"><RotateCcw size={12} />{storeSeed.returnPolicy}</span></div>
            </>}
          </div>
          {itemCount > 0 && <div className="border-t border-[#e9e5dc] bg-[#fbfaf7] px-5 py-4">
            <div className="mb-3 space-y-1.5 text-[11px] text-[#777164]"><div className="flex justify-between"><span>Subtotal</span><span>{currency.format(subtotal)}</span></div><div className="flex justify-between"><span>Shipping <span className="text-[9px]">(sample offer)</span></span><span>{shipping === 0 ? "Complimentary" : currency.format(shipping)}</span></div><div className="flex justify-between border-t border-[#e9e5dc] pt-2 text-sm font-semibold text-[#36352d]"><span>Total preview</span><span>{currency.format(total)}</span></div></div>
            {checkoutError && <p role="alert" className="mb-2 text-[10px] text-rose-700">{checkoutError}</p>}
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#29382f] px-4 py-3.5 text-xs font-semibold text-white hover:bg-[#3b5143]">Place sample order · {currency.format(total)} <ArrowRight size={14} /></button>
            <p className="mt-2 text-center text-[9px] text-[#989184]">Demo only — no payment is processed and no order is submitted.</p>
          </div>}
        </form>}
      </aside>
    </div>}
  </div>;
}
