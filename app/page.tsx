"use client";
import { useState, useEffect } from "react";

const categories = [
  "ALL",
  "PVC keychains",
  "PVC direct inject",
  "PVC zipper pullers",
  "PVC rubber logo",
  "PVC custom patches 2D/3D",
  "PVC labels/TPR",
];
const allProducts = [
  { id: 1, title: "PVC KEYCHAINS", cat: "PVC keychains", code: "MP-11-2006", desc: "PVC original design keychains.", img: "/k2.jpeg",
    related: [
    {img: "/k2.jpeg", code: "MP-11-2006-1"},
    {img: "/k1.jpeg", code: "MP-11-2006-2"},
    {img: "/k3.jpeg", code: "MP-11-2006-3"},
    {img: "/k4.jpeg", code: "MP-11-2006-4"},
    {img: "/k5.jpeg", code: "MP-11-2006-5"},
  ]},
  { id: 2, title: "PVC DIRECT INJECT", cat: "PVC direct inject", code: "MP-11-2007", desc: "Direct inject logos for gloves.", img: "/i4.jpeg", related: [
    {img: "/i1.jpeg", code: "MP-11-2007-A"},
    {img: "/i2.jpeg", code: "MP-11-2007-B"},
     {img: "/i3.jpeg", code: "MP-11-2007-C"},
      {img: "/i4.jpeg", code: "MP-11-2007-D"},
       {img: "/i5.jpeg", code: "MP-11-2007-E"},
        {img: "/i6.jpeg", code: "MP-11-2007-F"},
  ]},
  { id: 3, title: "PVC ZIPPER PULLERS", cat: "PVC zipper pullers", code: "MP-11-2008", desc: "Custom PVC zipper pullers for jackets & bags.", img: "/z4.jpeg", related: [
    {img: "/z1.jpeg", code: "MP-11-2008-A"},
    {img: "/z2.jpeg", code: "MP-11-2008-B"},
    {img: "/z3.jpeg", code: "MP-11-2008-C"},
    {img: "/z4.jpeg", code: "MP-11-2008-D"},
    {img: "/z5.jpeg", code: "MP-11-2008-E"},
    {img: "/z6.jpeg", code: "MP-11-2008-F"},
    {img: "/z7.jpeg", code: "MP-11-2008-G"},
    {img: "/z8.jpeg", code: "MP-11-2008-H"},
    {img: "/z9.jpeg", code: "MP-11-2008-I"},
  ]},
  { id: 4, title: "PVC RUBBER LOGO", cat: "PVC rubber logo", code: "MP-11-2009", desc: "High quality soft PVC rubber logo. We made for our customer.", img: "/r1.jpg", related: [
    {img: "/r1.jpg", code: "MP-11-2009-A"},
    {img: "/r2.jpg", code: "MP-11-2009-B"},
    {img: "/r3.jpg", code: "MP-11-2009-C"},
    {img:"/r4.jpg", code: "MP-11-2009-D"},
   {img: "/r5.jpg", code: "MP-11-2009-E"},
    {img: "/r6.jpg", code: "MP-11-2009-F"},
     {img: "/r7.jpg", code: "MP-11-2009-G"},
      {img: "/r9.jpg", code: "MP-11-2009-H"},
       {img: "/r10.jpg", code: "MP-11-2009-I"},
  ]},
  { id: 5, title: "PVC CUSTOM PATCHES 2D/3D", cat: "PVC custom patches 2D/3D", code: "MP-11-2010", desc: "We make perfect logos that never fade.", img: "/c1.jpeg", related: [
    {img: "/c2.jpg", code: "MP-11-2010-A"},
    {img: "/c3.jpg", code: "MP-11-2010-B"},
     {img: "/c4.jpg", code: "MP-11-2010-C"},
    {img: "/c5.jpg", code: "MP-11-2010-D"},
    {img: "/c6.jpg", code: "MP-11-2010-E"},
     {img: "/c7.jpg", code: "MP-11-2010-F"},
    {img: "/c8.jpg", code: "MP-11-2010-G"},
  ]},
   { id: 6, title: "PVC LABELS/TPR", cat: "PVC labels/TPR", code: "MP-11-2011",  desc: "Small label, big brand impact.", img: "/l1.jpg", related: [
    {img: "/l1.jpg", code: "MP-11-2011-A"},
    {img: "/l2.jpg", code: "MP-11-2011-B"},
     {img: "/t4.jpg", code: "MP-11-2012-C"},
  ]},
];

const featuredProducts = [
  { title: "PVC Patches 2D/3D", code: "MP-11-2001", img: "/a1.jpg" },
  { title: "PVC Keychain", code: "MP-11-2002", img: "/a2.jpg" },
  { title: "PVC Custom patches", code: "MP-11-2003", img: "/a3.jpg" },
  { title: "Rubber logo", code: "MP-11-2004", img: "/a4.jpg" },
  { title: "PVC Direct Inject", code: "MP-11-2005", img: "/a5.jpg" },
];

const WavesBg = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-[#FFF9EB] via-[#FDF6E3] to-[#F5E6CC]"></div>
    <div className="absolute -top-24 -right-24 w-[600px] h-[600px] rounded-full bg-[#E8D5B7] blur-[90px] opacity-70"></div>
    <div className="absolute -bottom-32 -left-20 w-[550px] h-[550px] rounded-full bg-[#C9A47A] blur-[100px] opacity-60"></div>
    <div className="absolute top-[30%] left-[35%] w-[450px] h-[450px] rounded-full bg-[#F5E6D3] blur-[80px] opacity-80"></div>
    <div className="absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-[#D4A373] opacity-60"></div>
    <div className="absolute top-[65%] right-[12%] w-2.5 h-2.5 rounded-full bg-[#A67C52] opacity-50"></div>
  </div>
);

export default function Home() {
 const [selected, setSelected] = useState<any>(null);
  const [zoomImg, setZoomImg] = useState<string | null>(null);
  const [activeDetail, setActiveDetail] = useState<any>(null); 
  const [activeTab, setActiveTab] = useState("HOME");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [showWelcome, setShowWelcome] = useState(false);
  const [clickedId, setClickedId] = useState<number | null>(null);
  const [detailTab, setDetailTab] = useState<"detail" | "delivery">("detail");
  // --- CART + WEBSITE CHECKOUT ---
  const [cart, setCart] = useState<any[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [addedMsg, setAddedMsg] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", quantityNote: "" });
// --- ADMIN GALLERY ---
const [adminGallery, setAdminGallery] = useState<any[]>([]);
useEffect(() => {
  fetch("http://localhost/shard_api/get_gallery.php")
    .then(r => r.json())
    .then(d => {
      if(d.success) setAdminGallery(d.gallery);
    });
}, []);
const getGallery = (p: any) => {
  const adminPics = adminGallery.filter((g: any) => Number(g.product_id) === Number(p.id));
  return [...adminPics, ...(p.related || [])];
};
  const [user, setUser] = useState<any>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [authForm, setAuthForm] = useState({ name: "", email: "", password: "" });

useEffect(() => {
  try {
    const saved = localStorage.getItem("shard_user");
    if (saved && saved !== "undefined" && saved !== "null") {
      setUser(JSON.parse(saved));
    } else {
      localStorage.removeItem("shard_user");
    }
  } catch (e) {
    localStorage.removeItem("shard_user");
  }
}, []);useEffect(() => {
  try {
    const saved = localStorage.getItem("shard_user");
    if (saved && saved !== "undefined" && saved !== "null") {
      setUser(JSON.parse(saved));
    } else {
      localStorage.removeItem("shard_user");
    }
  } catch (e) {
    localStorage.removeItem("shard_user");
  }
}, []);

  const handleAuth = async () => {
  if (!authForm.email || !authForm.password || (!isLogin && !authForm.name)) {
    alert("Please fill all fields");
    return;
  }

  const url = isLogin
    ? "http://localhost/shard_api/login.php"
    : "http://localhost/shard_api/signup.php";

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(authForm),
    });
    const data = await res.json();

    if (!data.success) {
      alert(data.message);
      return;
    }

    setUser(data.user);
    localStorage.setItem("shard_user", JSON.stringify(data.user));
    setAuthOpen(false);
    setAuthForm({ name: "", email: "", password: "" });
    alert(data.message);
  } catch (e) {
    alert("Server se connect nahi ho raha. XAMPP on hai?");
  }
};

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("shard_user");
    setCart([]);
  };

  const addToCart = (item:any) => {
    if (!user) {
      alert("Please Login first to Add to Cart");
      setAuthOpen(true);
      setIsLogin(true);
      return;
    }
    setCart((prev) => {
      const found = prev.find((c) => c.code === item.code);
      if (found) return prev.map((c) => c.code === item.code ? {...c, qty: c.qty + 1} : c);
      return [...prev, {...item, qty: 1}];
    });
    setAddedMsg(true);
    setTimeout(()=> setAddedMsg(false), 2000);
  };
  const removeFromCart = (code:string) => setCart((prev) => prev.filter((c) => c.code !== code));
  const orderOnWhatsApp = (item:any) => {
    const msg = `Assalam-o-Alaikum! mujy yeh product order kerna hai:\n\nProduct: ${item.title}\nCode: ${item.code}\n\nPlease confirm price aur availability.`;
    window.open(`https://wa.me/923430039543?text=${encodeURIComponent(msg)}`, "_blank");
  };
  const updateQty = (code:string, change:number) => {
    setCart((prev) => prev.map((c) => c.code === code ? {...c, qty: Math.max(1, c.qty + change)} : c));
  };
  const cartCount = cart.reduce((sum, c) => sum + c.qty, 0);

const placeOrder = async () => {
  if (!user) {
    alert("Please Login first to place your order");
    setCartOpen(false);
    setAuthOpen(true);
    setIsLogin(true);
    return;
  }
  if (!form.name || !form.phone || !form.address) {
    alert("Please enter your Name, Phone and Address");
    return;
  }

  try {
    const res = await fetch("http://localhost/shard_api/save_order.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: form.name,
        name: form.name,
        phone: form.phone,
        city: form.city,
        address: form.address,
        quantityNote: form.quantityNote,
        user_id: user.id,
        user_email: user.email,
        total: 0,
        items: cart.map((c: any) => ({
          product_title: c.title,
          title: c.title,
          code: c.code,
          img: c.img,
          qty: c.qty,
          price: 0
        }))
      }),
    });
    const data = await res.json();
    if (!data.success) {
      alert("Order not saved: " + (data.message || "Try again"));
      return;
    }
    setOrderPlaced(true);
    setCart([]);
  } catch (e) {
    alert("Cannot connect to server. Is XAMPP running?");
  }
};

  const scrollTo = (id: string, tab: string) => {
    setActiveTab(tab);
    if (id === "top") window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const filteredProducts = activeCategory === "ALL"? allProducts : allProducts.filter((p) => p.cat === activeCategory);

  useEffect(() => {
    document.body.style.overflow = selected || zoomImg? "hidden" : "auto";
  }, [selected, zoomImg]);

  useEffect(()=>{ if(selected) setActiveDetail(null); },[selected]);

  useEffect(() => {
    const timer = setTimeout(() => { setShowWelcome(true); }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleProductClick = (p:any) => {
    setClickedId(p.id);
    setSelected(p);
    setTimeout(()=> setClickedId(null), 300);
  }

  return (
    <main className="bg-[#FFF9EB] text-black min-h-screen w-full overflow-x-hidden m-0 p-0">
      <style>{`@keyframes autoScroll{0%{transform:translateX(0)}100%{transform:translateX(-50%)}} .auto-scroll{animation:autoScroll 25s linear infinite} .auto-scroll:hover{animation-play-state:paused}`}</style>

      <section className="relative bg-[#FFF9EB] text-black overflow-hidden min-h-[760px] flex flex-col w-full m-0 p-0 border-b border-[#A67C52]/20">
        <div className="w-screen bg-[#8B5E34] py-4 px-4 md:px-8 flex items-center justify-between z-50 m-0">
          <div className="flex gap-5 md:gap-8 text-[10px] md:text-[12px] font-black tracking-[0.2em] flex-wrap">
            <span onClick={() => scrollTo("top", "HOME")} className={`cursor-pointer pb-1 transition-all ${activeTab === "HOME"? "text-[#FFF9EB] border-b-2 border-[#FFF9EB]" : "text-[#FFF9EB]/70 hover:text-[#FFF9EB]"}`}>HOME</span>
            <span onClick={() => scrollTo("products", "PRODUCTS")} className={`cursor-pointer pb-1 transition-all ${activeTab === "PRODUCTS"? "text-[#FFF9EB] border-b-2 border-[#FFF9EB]" : "text-[#FFF9EB]/70 hover:text-[#FFF9EB]"}`}>PRODUCTS</span>
            <span onClick={() => scrollTo("features", "FEATURED PRODUCTS")} className={`cursor-pointer pb-1 transition-all ${activeTab === "FEATURED PRODUCTS"? "text-[#FFF9EB] border-b-2 border-[#FFF9EB]" : "text-[#FFF9EB]/70 hover:text-[#FFF9EB]"}`}>FEATURED PRODUCTS</span>
            <span onClick={() => scrollTo("contact", "CONTACT US")} className={`cursor-pointer pb-1 transition-all ${activeTab === "CONTACT US"? "text-[#FFF9EB] border-b-2 border-[#FFF9EB]" : "text-[#FFF9EB]/70 hover:text-[#FFF9EB]"}`}>CONTACT US</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {user ? (
              <>
                <span className="bg-white text-[#8B5E34] px-3 py-2 rounded-full text-[11px] font-black">Hi, {user.name.split(" ")[0]} 👋</span>
                <button onClick={handleLogout} className="bg-black text-white px-3 py-2 rounded-full text-[11px] font-black">LOGOUT</button>
              </>
            ) : (
              <>
                <button onClick={()=> {setAuthOpen(true); setIsLogin(true);}} className="bg-white text-[#8B5E34] px-4 py-2 rounded-full text-[12px] font-black">LOGIN</button>
                <button onClick={()=> {setAuthOpen(true); setIsLogin(false);}} className="bg-black text-white px-4 py-2 rounded-full text-[12px] font-black">SIGN UP</button>
              </>
            )}
            {/* ✅ CART BUTTON WAPIS - UNHIDE KAR DIYA */}
            <button onClick={()=> {setCartOpen(true); setShowCheckout(false); setOrderPlaced(false);}} className="relative bg-white text-[#8B5E34] px-4 py-2 rounded-full text-[12px] font-black tracking-widest flex items-center gap-2">
              🛒 CART
              {cartCount > 0 && <span className="bg-[#8B5E34] text-white text-[11px] w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
            </button>
          </div>
        </div>

        <div className="relative flex-1 w-full" style={{ background: "radial-gradient(ellipse at 20% 20%, #FFF6E5 0%, #F5E6CC 30%, #E8D5B7 55%, #D4A373 75%, #C9A47A 100%), linear-gradient(135deg, #FFF9EB 0%, #FDF0D5 40%, #E8D5B7 70%, #D4A373 100%)" }}>
          <div className="absolute inset-0">
          </div>
          <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center px-4 md:px-8 py-12">
            <div>
              <h1 className="text-[44px] md:text-[60px] font-black leading-[0.9]"><span className="block text-[#8B5E34]">THE SHARD INDUSTRY</span><span className="block text-black">Private limited</span></h1>
              <div className="mt-6">
                <h3 className="text-[#8B5E34] font-black tracking-wide text-[16px]">OUR SERVICES</h3>
                <ul className="mt-3 space-y-2">
                  <li className="flex gap-3 items-center text-[12px] font-bold tracking-widest text-black"><span className="w-5 h-5 rounded-full border border-[#A67C52] flex items-center justify-center text-[#A67C52] text-[10px]">✓</span>CUSTOM PVC PATCHES</li>
                  <li className="flex gap-3 items-center text-[12px] font-bold tracking-widest text-black"><span className="w-5 h-5 rounded-full border border-[#A67C52] flex items-center justify-center text-[#A67C52] text-[10px]">✓</span>HEAT TRANSFER & PVC PATCHES</li>
                  <li className="flex gap-3 items-center text-[12px] font-bold tracking-widest text-black"><span className="w-5 h-5 rounded-full border border-[#A67C52] flex items-center justify-center text-[#A67C52] text-[10px]">✓</span> PVC DIRECT INJECT</li>
                  <li className="flex gap-3 items-center text-[12px] font-bold tracking-widest text-black"><span className="w-5 h-5 rounded-full border border-[#A67C52] flex items-center justify-center text-[#A67C52] text-[10px]">✓</span>VINYL BADGES| TPR | PVC KEYCHAINS ETC</li>
                </ul>
                <div className="mt-6 bg-white border border-[#E6D5B8] rounded-xl p-4 shadow-sm">
                  <p className="text-[11px] leading-[1.6] text-black">We craft <span className="text-[#8B5E34] font-bold">Premium Vinyl Badges, TPR Armor, PVC Keychains</span> with <span className="text-black font-bold">FlexTough™ Technology.</span> Trusted by <span className="text-black font-black">Security Forces, BMW Motorsport & Global Brands</span>.</p>
                </div>
              </div>
              <button onClick={() => scrollTo("products", "PRODUCTS")} className="mt-6 bg-[#8B5E34] text-white font-black px-8 py-3 rounded-[12px] text-[12px] tracking-widest hover:bg-[#6B4423] transition-all">START YOUR CUSTOM DESIGN</button>
            </div>
            <div className="flex justify-center md:justify-end"><div className="relative w-full max-w-[520px] aspect-video md:h-[380px] bg-white rounded-[24px] border-[2px] border-[#E6D5B8] overflow-hidden"><img src="/logo.jpeg" alt="Factory" className="w-full h-full object-cover" /></div></div>
          </div>
        </div>
      </section>

      <section id="products" className="relative px-4 md:px-8 py-10 bg-[#FFF9EB] w-full border-2 border-[#E6D5B8]">
        <WavesBg />
        <div className="relative z-10 w-full max-w-[1400px] mx-auto">
        <h2 className="text-center text-4xl md:text-5xl font-black tracking-widest text-black" style={{ fontFamily: 'serif', fontStyle: 'italic' }}>OUR <span className="text-[#8B5E34]">PRODUCTS</span></h2>
        <div className="w-full mt-12 flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-[320px] shrink-0">
            <div className="bg-white border border-[#E6D5B8] rounded-2xl p-5 shadow-[0_4px_20px_rgba(139,94,52,0.08)]">
              <h3 className="text-[14px] font-black tracking-[0.25em] text-[#8B5E34] mb-4 border-b border-black/10 pb-3">CATEGORIES</h3>
              <ul className="space-y-3">
                {categories.map((cat) => (
                  <li key={cat} onClick={() => setActiveCategory(cat)} 
                    className={`px-4 py-2.5 rounded-xl cursor-pointer font-black text-[11px] tracking-widest transition-all border-2
                    ${activeCategory === cat
                      ? "bg-[#8B5E34] text-white border-[#8B5E34] shadow-[0_0_20px_rgba(139,94,52,0.7),0_0_40px_rgba(212,163,115,0.4)]" 
                      : "bg-[#F5E6CC] text-black border-black/5 hover:border-[#8B5E34] hover:shadow-[0_0_20px_rgba(139,94,52,0.5)] hover:bg-white"}`}>
                    {cat.toUpperCase()}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
              {filteredProducts.map((p) => (
                <div key={p.id} onClick={() => handleProductClick(p)} 
                  className={`cursor-pointer bg-white rounded-xl overflow-hidden border-2 transition-all group
                  ${clickedId === p.id 
                    ? "border-[#8B5E34] shadow-[0_0_25px_rgba(139,94,52,0.9),0_0_50px_rgba(212,163,115,0.6)] scale-105" 
                    : "border-[#E6D5B8] hover:border-[#A67C52] hover:shadow-[0_0_25px_rgba(139,94,52,0.4)] hover:-translate-y-1"}`}>
                  <div className="aspect-square overflow-hidden relative bg-white">
                    <img src={p.img} className="w-full h-full object-cover group-hover:scale-110 duration-500" alt={p.title} />
                  </div>
                  <div className="p-2 bg-white"><h3 className="text-[14px] font-black tracking-widest text-[#8B5E34]">{p.title}</h3><p className="text-[12px] mt-1.5 font-black text-black">{p.code}</p><p className="text-[11px] mt-2.5 text-black/70">{p.desc}</p><p className="text-[10px] mt-3 text-[#A67C52] font-bold">VIEW GALLERY →</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>

        {selected && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-0 md:p-4" onClick={() => { setSelected(null); setActiveDetail(null); }}>
            <div className="bg-white w-full h-full md:h-auto md:max-w-4xl md:max-h-[95vh] overflow-y-auto md:rounded-[20px] flex flex-col shadow-[0_0_60px_rgba(139,94,52,0.4)] border-2 border-[#E6D5B8]" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center bg-white p-4 border-b sticky top-0 z-20"><h3 className="font-black text-black text-sm">{selected.title} - {selected.code}</h3><button onClick={() => { setSelected(null); setActiveDetail(null); setDetailTab("detail"); }} className="bg-black text-white w-8 h-8 rounded-full">✕</button></div>
              
              {!activeDetail ? (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3 p-4 bg-[#F5E6CC] flex-1">
                  {getGallery(selected).map((item: any, i: number) => {
                    const imgSrc = item.img || item;
                    const codeText = item.code || `${selected.code}-${i+1}`;
                    return (<div key={i} className="bg-white rounded-xl overflow-hidden border border-[#E6D5B8] hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all group"><div onClick={()=> setZoomImg(imgSrc)} className="h-36 bg-white flex items-center justify-center cursor-zoom-in overflow-hidden"><img src={imgSrc} className="w-full h-full object-contain p-2 group-hover:scale-110 duration-300" /></div><div className="p-2 text-center bg-black"><p className="text-[10px] text-[#E6D5B8] font-bold">CODE: <span className="text-white">{codeText}</span></p><button onClick={()=> { setActiveDetail({img: imgSrc, code: codeText}); setDetailTab("detail"); }} className="mt-2 bg-white text-black text-[10px] px-4 py-1 rounded-full font-bold hover:bg-[#8B5E34] hover:text-white">🔍 Detail</button></div></div>)
                  })}
                </div>
              ) : (
                <div className="bg-[#EDEDED] flex-1 relative overflow-y-auto">
                  <img src={activeDetail.img} className="w-full h-[380px] md:h-[450px] object-contain bg-white cursor-zoom-in" onClick={()=> setZoomImg(activeDetail.img)} />
                  <div className="bg-[#EDEDED] p-5 md:p-6">
                    <h1 className="text-[28px] md:text-[32px] font-black tracking-wide text-black uppercase">{selected.title}</h1>
                    <div className="mt-6 space-y-5 text-black">
                      <div><p className="text-[18px] font-black">Code:</p><p className="text-[16px] mt-1">{activeDetail.code}</p></div>
                      <div><p className="text-[18px] font-black">Color:</p><p className="text-[16px] mt-1 uppercase">ALL COLOR AVAILABLE</p></div>
                      <div><p className="text-[18px] font-black">Size:</p><p className="text-[16px] mt-1 uppercase">ALL SIZE AVAILABLE</p></div>
                      <div><p className="text-[18px] font-black">Price:</p><p className="text-[16px] mt-1">On Contact</p></div>
                      <div><p className="text-[18px] font-black">Weight:</p><p className="text-[16px] mt-1">Depends on Design</p></div>
                      <div><p className="text-[18px] font-black">Delivery Time:</p><p className="text-[16px] mt-1">15 - 20 Days</p></div>
                    </div>
                  </div>
                  <div className="bg-[#EDEDED] pt-6 pb-8 px-4 border-t-2 border-white">
                    <h2 className="text-center text-[22px] font-black tracking-widest text-black">RELATED PRODUCTS</h2>
                    <div className="flex justify-center items-center gap-0 mt-3 mb-6">
                      <div className="w-[100px] h-[2px] bg-[#FFC107]"></div>
                      <div className="w-[10px] h-[2px] bg-[#FFC107] rotate-[60deg] ml-1"></div>
                      <div className="w-[10px] h-[2px] bg-[#FFC107] rotate-[60deg] -ml-1"></div>
                      <div className="w-[100px] h-[2px] bg-[#FFC107]"></div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {selected.related.slice(0,8).map((item:any, i:number)=>(
                        <div key={i} className="bg-white rounded-lg overflow-hidden p-2 cursor-pointer border-2 border-transparent hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all group" onClick={()=>setActiveDetail({img: item.img, code: item.code})}>
                          <div className="overflow-hidden"><img src={item.img} className="w-full h-[120px] object-contain group-hover:scale-110 duration-300" /></div>
                          <p className="text-[11px] text-center mt-2 font-bold text-black">{item.code}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  {/* ✅ ADD TO CART + WHATSAPP - DONO WAPIS */}
                  <div className="bg-white p-4 flex flex-col sm:flex-row gap-2 border-t sticky bottom-0">
                    <button onClick={()=>setActiveDetail(null)} className="bg-black text-white px-4 py-3 rounded-full text-xs font-bold whitespace-nowrap">← Back</button>
                    <button onClick={()=> addToCart({img: activeDetail.img, code: activeDetail.code, title: selected.title})} className="bg-[#8B5E34] text-white px-4 py-3 rounded-full text-xs font-black flex-1 text-center shadow-[0_0_15px_rgba(139,94,52,0.4)]">
                      {addedMsg ? "✓ ADDED TO CART!" : "🛒 ADD TO CART"}
                    </button>
                    <a href={`https://wa.me/923430039543?text=Hi, I want ${selected.title} - Code: ${activeDetail.code}`} target="_blank" className="bg-[#25D366] text-white px-4 py-3 rounded-full text-xs font-black flex-1 text-center">
                      ORDER ON WHATSAPP
                    </a>
                  </div>
                </div>
              )}
              {!activeDetail && (<a href={`https://wa.me/923430039543?text=Hi, I want ${selected.title} ${selected.code}`} target="_blank" className="block m-4 bg-[#8B5E34] text-white py-4 rounded-full text-sm font-black text-center shadow-[0_0_15px_rgba(139,94,52,0.5)]">ORDER ON WHATSAPP</a>)}
            </div>
          </div>
        )}
        {zoomImg && (<div className="fixed inset-0 bg-black/70 z-[60] flex items-center justify-center p-4 cursor-zoom-out" onClick={() => setZoomImg(null)}><img src={zoomImg} className="max-w-4xl max-h-[90vh] object-contain rounded-2xl border-4 border-[#E6D5B8]" alt="" /></div>)}
      </section>

      <section id="features" className="relative overflow-hidden py-16 bg-[#FFF9EB] w-full px-4 md:px-8 border-2 border-[#E6D5B8]"><WavesBg /><div className="relative z-10 w-full max-w-[1400px] mx-auto"><div className="text-center"><h2 className="text-3xl md:text-5xl font-black tracking-widest text-black" style={{ fontFamily: 'serif', fontStyle: 'italic' }}>FEATURED <span className="text-[#8B5E34]">PRODUCTS</span></h2><div className="w-20 h-[2px] bg-[#8B5E34] mx-auto mt-4 mb-10"></div></div><div className="relative w-full overflow-hidden"><div className="flex gap-6 auto-scroll w-max">{[...featuredProducts,...featuredProducts].map((item, idx) => (<div key={idx} className="min-w-[110px] bg-white rounded-xl overflow-hidden border border-[#E6D5B8] hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all group cursor-pointer"><div className="h-[200px] bg-[#F5E6CC] p-2 overflow-hidden"><img src={item.img} className="w-full h-full object-cover rounded-lg group-hover:scale-110 duration-500" alt={item.title} /></div><div className="p-3"><h3 className="text-[12px] font-bold tracking-widest text-black">{item.title}</h3><p className="text-[12px] font-black mt-1 text-[#8B5E34]">{item.code}</p></div></div>))}</div></div></div></section>

      <section id="contact" className="relative overflow-hidden px-4 md:px-8 py-16 bg-[#FFFBEB] w-full border-2 border-[#E6D5B8]">
        <WavesBg />
        <div className="relative z-10 w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div className="text-left">
            <h2 className="text-4xl font-black tracking-[0.2em] text-black" style={{ fontFamily: 'serif', fontStyle: 'italic' }}>ABOUT <span className="text-[#8B5E34]">US</span></h2>
            <div className="w-20 h-[3px] bg-[#8B5E34] mt-3 mb-6 rounded-full"></div>
            <h3 className="text-[13px] font-black tracking-[0.2em] text-[#8B5E34]">WE ARE MASTER CRAFTSMEN - 6+ YEARS OF EXPERIENCE</h3>
            <p className="mt-4 text-[13px] leading-7 text-black">We specialize in making and selling high-quality PVC patches and related products. Our PVC patches are known for being <span className="text-[#8B5E34] font-bold">strong, versatile, and attractive.</span> Trusted by <span className="font-bold">2000+ clients worldwide</span> with export quality and fast delivery. We provide services like <span className="text-[#8B5E34] font-bold">PVC direct inject, PVC rubber patches, embossing, silicone logo patches, soft rubber for uniforms, PVC labels, TPR, vinyl badges & leather embossing.</span> We are proud to be a leading manufacturer and supplier based in <span className="text-black font-black tracking-widest">Sialkot, Punjab, Pakistan</span> and we strive to offer top-notch quality products to our valued customers.</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="bg-white border-2 border-[#E6D5B8] rounded-xl p-3 text-center hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.4)] transition-all"><p className="text-[#8B5E34] font-black text-lg">2000+</p><p className="text-[10px] tracking-widest text-black font-bold">CLIENTS WORLDWIDE</p></div>
              <div className="bg-white border-2 border-[#E6D5B8] rounded-xl p-3 text-center hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.4)] transition-all"><p className="text-[#8B5E34] font-black text-lg">6+ YEARS</p><p className="text-[10px] tracking-widest text-black font-bold">EXPERIENCE</p></div>
            </div>
          </div>
          <div className="bg-white border-2 border-[#E6D5B8] rounded-[28px] p-8 shadow-[0_4px_20px_rgba(139,94,52,0.08)]">
            <h2 className="text-4xl font-black tracking-[0.2em] text-right text-black" style={{ fontFamily: 'serif', fontStyle: 'italic' }}>CONTACT <span className="text-[#8B5E34]">US</span></h2>
            <div className="mt-6 bg-[#FFF9EB] border-2 border-[#E6D5B8] rounded-2xl p-5 text-left hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all"><p className="text-[10px] tracking-[0.3em] text-[#8B5E34] font-black">EMAIL US DIRECT</p><p className="text-[14px] font-black text-black mt-1">mn.patchesindustry@gmail.com</p><p className="text-[11px] text-black/60 mt-1">SIALKOT, PUNJAB, PAKISTAN</p></div>
            <div className="flex flex-col gap-4 mt-8">
              <a href="mailto:mn.patchesindustry@gmail.com" className="bg-[#FFF9EB] border-2 border-[#E6D5B8] text-black px-10 py-4 rounded-full text-xs font-black tracking-[0.2em] text-center hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all">✉️ SEND EMAIL</a>
              <a href="https://wa.me/923430039543" target="_blank" className="bg-[#8B5E34] text-white px-10 py-4 rounded-full text-xs font-black tracking-[0.2em] text-center shadow-[0_0_15px_rgba(139,94,52,0.4)] hover:shadow-[0_0_25px_rgba(139,94,52,0.6)] transition-all">WHATSAPP NOW</a>
              <a href="https://www.instagram.com/the_shard_pvt.ltd" target="_blank" className="bg-[#FFF9EB] border-2 border-[#E6D5B8] text-black px-10 py-4 rounded-full text-xs font-black tracking-[0.2em] text-center hover:border-[#8B5E34] hover:shadow-[0_0_15px_rgba(139,94,52,0.3)] transition-all">📸 INSTAGRAM</a>
            </div>
          </div>
        </div>
      </section>
      <footer className="w-full bg-[#8B5E34] text-white px-4 md:px-8 pt-12 pb-6">
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-[22px] font-black tracking-widest">THE SHARD INDUSTRY</h2>
            <p className="text-[12px] font-bold tracking-[0.3em] text-[#F5E6CC] mt-1">PRIVATE LIMITED</p>
            <p className="text-[13px] leading-6 text-white/80 mt-4">We make Premium PVC Patches, Keychains, Rubber Logos, Direct Inject & Labels. Trusted by 2000+ clients worldwide with export quality.</p>
            <p className="text-[12px] font-black tracking-widest mt-4 text-[#F5E6CC]">6+ YEARS • 2000+ CLIENTS • WORLDWIDE DELIVERY</p>
          </div>
          <div>
            <h3 className="text-[14px] font-black tracking-[0.25em] border-b border-white/20 pb-3">QUICK LINKS</h3>
            <ul className="mt-4 space-y-3 text-[13px] font-bold">
              <li onClick={() => scrollTo("top", "HOME")} className="cursor-pointer hover:text-[#F5E6CC]">→ HOME</li>
              <li onClick={() => scrollTo("products", "PRODUCTS")} className="cursor-pointer hover:text-[#F5E6CC]">→ OUR PRODUCTS</li>
              <li onClick={() => scrollTo("features", "FEATURED PRODUCTS")} className="cursor-pointer hover:text-[#F5E6CC]">→ FEATURED PRODUCTS</li>
              <li onClick={() => scrollTo("contact", "CONTACT US")} className="cursor-pointer hover:text-[#F5E6CC]">→ CONTACT US</li>
              {/* ✅ VIEW CART WAPIS - FOOTER ME */}
              <li onClick={()=> {setCartOpen(true); setShowCheckout(false); setOrderPlaced(false);}} className="cursor-pointer hover:text-[#F5E6CC]">→ 🛒 VIEW CART</li>
            </ul>
          </div>
          <div>
            <h3 className="text-[14px] font-black tracking-[0.25em] border-b border-white/20 pb-3">CONTACT US</h3>
            <div className="mt-4 space-y-3 text-[13px]">
              <p>📍 <span className="font-bold">Sialkot, Punjab, Pakistan</span></p>
              <p>📞 <a href="tel:+923430039543" className="hover:text-[#F5E6CC] font-bold">+92343-0039543</a></p>
              <p>💬 <a href="https://wa.me/923430039543" target="_blank" className="hover:text-[#F5E6CC] font-bold">WhatsApp: +92343-0039543</a></p>
              <p>✉️ <a href="mailto:theshard49@gmail.com" className="hover:text-[#F5E6CC] font-bold break-all">theshard49@gmail.com</a></p>
              <p>📸 <a href="https://www.instagram.com/the_shard_pvt.ltd" target="_blank" className="hover:text-[#F5E6CC] font-bold">@the_shard_pvt.ltd - Instagram</a></p>
            </div>
            <div className="flex gap-3 mt-5">
              <a href="https://wa.me/923430039543" target="_blank" className="bg-[#25D366] text-white px-4 py-2 rounded-full text-[11px] font-black">WHATSAPP</a>
              <a href="https://www.instagram.com/the_shard_pvt.ltd" target="_blank" className="bg-white text-[#8B5E34] px-4 py-2 rounded-full text-[11px] font-black">INSTAGRAM</a>
              <a href="mailto:theshard49@gmail.com" className="bg-black text-white px-4 py-2 rounded-full text-[11px] font-black">EMAIL</a>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[1400px] mx-auto border-t border-white/20 mt-10 pt-4 flex flex-col md:flex-row justify-between gap-2 text-[11px] text-white/70 tracking-widest">
          <p>© 2026 THE SHARD INDUSTRY PRIVATE LIMITED. ALL RIGHTS RESERVED.</p>
          <p>MADE IN SIALKOT, PAKISTAN 🇵🇰</p>
        </div>
      </footer>
      {cartOpen && (
        <div className="fixed inset-0 bg-black/50 z-[9999] flex justify-end" onClick={()=> setCartOpen(false)}>
          <div className="bg-white w-full max-w-[430px] h-full p-5 overflow-y-auto" onClick={(e)=> e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">YOUR CART ({cartCount})</h2>
              <button onClick={()=> setCartOpen(false)} className="bg-black text-white w-8 h-8 rounded-full">✕</button>
            </div>
            {orderPlaced ? (
              <div className="mt-10 text-center">
                <p className="text-[50px]">✅</p>
                <h3 className="text-xl font-black mt-2">Order Placed!</h3>
                <p className="text-sm text-black/70 mt-2">Thank you {form.name}! We will contact you on {form.phone}. Your order will be delivered in 15-20 days.</p>
                <button onClick={()=> {setCartOpen(false); setOrderPlaced(false); setShowCheckout(false); setForm({name:"",phone:"",address:"",city:"",quantityNote:""});}} className="mt-6 bg-[#8B5E34] text-white px-6 py-3 rounded-full text-xs font-black">CONTINUE SHOPPING</button>
              </div>
            ) : cart.length === 0 ? (
              <p className="mt-10 text-center text-black/60 text-sm">Your cart is empty.</p>
            ) : !showCheckout ? (
              <div className="mt-5 space-y-4">
                {cart.map((c:any)=>(
                  <div key={c.code} className="flex gap-3 border border-[#E6D5B8] rounded-xl p-3">
                    <img src={c.img} className="w-16 h-16 object-contain bg-[#FFF9EB] rounded-lg" />
                    <div className="flex-1">
                      <p className="text-[12px] font-black">{c.title}</p>
                      <p className="text-[11px] text-black/60">Code: {c.code}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button onClick={()=> updateQty(c.code, -1)} className="w-6 h-6 bg-black text-white rounded-full text-xs">-</button>
                        <span className="text-[12px] font-bold">Qty: {c.qty}</span>
                        <button onClick={()=> updateQty(c.code, 1)} className="w-6 h-6 bg-[#8B5E34] text-white rounded-full text-xs">+</button>
                      </div>
                    </div>
                    <button onClick={()=> removeFromCart(c.code)} className="text-red-500 text-xs font-bold">Remove</button>
                  </div>
                ))}
                <button onClick={()=> setShowCheckout(true)} className="w-full bg-[#8B5E34] text-white py-4 rounded-full text-sm font-black text-center">PROCEED TO CHECKOUT →</button>
                <p className="text-center text-[11px] text-black/50">If you want to order on WhatsApp, you can contact us from Contact Us.</p>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <h3 className="font-black text-[14px] tracking-widest">DELIVERY DETAILS</h3>
                <input value={form.name} onChange={(e)=> setForm({...form, name: e.target.value})} placeholder="Full Name *" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8B5E34]" />
                <input value={form.phone} onChange={(e)=> setForm({...form, phone: e.target.value})} placeholder="Phone / WhatsApp Number *" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8B5E34]" />
                <input value={form.city} onChange={(e)=> setForm({...form, city: e.target.value})} placeholder="City" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8B5E34]" />
                <textarea value={form.address} onChange={(e)=> setForm({...form, address: e.target.value})} placeholder="Full Address *" rows={3} className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8B5E34]" />
                <textarea value={form.quantityNote} onChange={(e)=> setForm({...form, quantityNote: e.target.value})} placeholder="Quantity / Color / Size - Write here (e.g. 500 pcs, Red, 3 inch)" rows={2} className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm outline-none focus:border-[#8B5E34]" />
                <div className="bg-[#FFF9EB] border border-[#E6D5B8] rounded-xl p-3 text-[12px]">
                  <p className="font-black">ORDER SUMMARY:</p>
                  {cart.map((c:any)=> <p key={c.code} className="mt-1">• {c.title} ({c.code}) x {c.qty}</p>)}
                  <p className="mt-2 font-bold">Price: On Contact - We will call you to confirm</p>
                </div>
                <button onClick={placeOrder} className="w-full bg-[#8B5E34] text-white py-4 rounded-full text-sm font-black">PLACE ORDER ON WEBSITE</button>
                <button onClick={()=> setShowCheckout(false)} className="w-full bg-black text-white py-3 rounded-full text-xs font-bold">← BACK TO CART</button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* LOGIN / SIGNUP MODAL */}
      {authOpen && (
        <div className="fixed inset-0 bg-black/50 z-[10000] flex items-center justify-center p-4" onClick={()=> setAuthOpen(false)}>
          <div className="bg-white w-full max-w-[400px] rounded-[20px] p-6" onClick={(e)=> e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-black">{isLogin ? "LOGIN" : "SIGN UP"}</h2>
              <button onClick={()=> setAuthOpen(false)} className="bg-black text-white w-8 h-8 rounded-full">✕</button>
            </div>
            <p className="text-[12px] text-black/60 mt-1">THE SHARD INDUSTRY - Welcome!</p>
            {!isLogin && (
              <input value={authForm.name} onChange={(e)=> setAuthForm({...authForm, name: e.target.value})} placeholder="Full Name *" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm mt-4 outline-none focus:border-[#8B5E34]" />
            )}
            <input value={authForm.email} onChange={(e)=> setAuthForm({...authForm, email: e.target.value})} placeholder="Email *" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm mt-3 outline-none focus:border-[#8B5E34]" />
            <input type="password" value={authForm.password} onChange={(e)=> setAuthForm({...authForm, password: e.target.value})} placeholder="Password *" className="w-full border-2 border-[#E6D5B8] rounded-xl px-4 py-3 text-sm mt-3 outline-none focus:border-[#8B5E34]" />
            <button onClick={handleAuth} className="w-full bg-[#8B5E34] text-white py-4 rounded-full text-sm font-black mt-4">{isLogin ? "LOGIN" : "CREATE ACCOUNT"}</button>
            <p className="text-center text-[12px] mt-3">
              {isLogin ? "Need a new account? " : "Already have an account? "}
              <span onClick={()=> setIsLogin(!isLogin)} className="text-[#8B5E34] font-black cursor-pointer">{isLogin ? "Sign Up" : "Login"}</span>
            </p>
          </div>
        </div>
      )}

      {showWelcome && (
        <div className="fixed inset-0 z-[99999] pointer-events-none flex flex-col justify-end">
          <div className="relative max-w-[500px] w-full ml-auto mr-4 mb-[130px] pointer-events-auto"><div className="relative bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.25)] p-5 mx-2 border-2 border-[#E6D5B8]"><button onClick={()=>setShowWelcome(false)} className="absolute -top-10 right-2 bg-white w-8 h-8 rounded-full flex items-center justify-center shadow text-black font-bold">✕</button><p className="text-black text-[15px]">Welcome to The Shard Industry! If you need help with custom patches, just reply to this message. We are online and ready to help you.</p></div></div>
          <div className="fixed bottom-6 left-0 right-0 px-4 flex justify-between items-end pointer-events-none"><a href="https://wa.me/923430039543" target="_blank" className="pointer-events-auto bg-[#25D366] w-[64px] h-[64px] rounded-full flex items-center justify-center border-2 border-white"><svg viewBox="0 0 24 24" className="w-8 h-8 fill-white"><path d="M19.05 4.91A9.91 9.91 0 0012 0a9.9 9.9 0 00-8.51 14.88L0 24l9.39-3.11A9.91 9.91 0 0024 12a9.9 9.9 0 00-4.95-7.09zM12 21.5a9.5 9.5 0 01-4.85-1.32l-.35-.2-5.58 1.84 1.82-5.44-.23-.37A8.5 8.5 0 1112 21.5zm7.2-5.93c-.4-.2-2.35-1.16-2.72-1.29-.36-.14-.63-.2-.89.2-.27.4-1.03 1.29-1.26 1.56-.23.26-.46.3-.86.1-.4-.2-1.69-.62-3.22-1.99-1.19-1.06-2-2.37-2.23-2.77-.23-.4-.02-.62.18-.82.18-.18.4-.46.6-.7.2-.23.26-.4.4-.66.13-.27.07-.5-.04-.7-.1-.2-.89-2.15-1.22-2.94-.32-.77-.65-.67-.89-.68h-.76c-.27 0-.7.1-1.07.5-.36.4-1.4 1.36-1.4 3.32s1.43 3.85 1.63 4.12c.2.26 2.82 4.3 6.83 6.04.95.41 1.7.66 2.28.84.96.31 1.83.27 2.52.16.77-.12 2.35-.96 2.68-1.9.33-.93.33-1.73.23-1.9-.1-.16-.37-.26-.77-.46z"/></svg></a><div className="pointer-events-auto"><div className="relative"><div className="bg-[#8B5E34] w-[64px] h-[64px] rounded-full flex items-center justify-center border-2 border-white"><div className="bg-white w-7 h-7 rounded flex items-center justify-center">💬</div></div><span className="absolute -top-1 -right-1 bg-[#D4A373] text-black text-[12px] w-6 h-6 rounded-full flex items-center justify-center font-bold border-2 border-white">1</span></div></div></div>
        </div>
      )}
      {!showWelcome && (<div className="fixed bottom-6 left-4 z-[99999]"><a href="https://wa.me/923430039543" target="_blank" className="bg-[#25D366] w-[64px] h-[64px] rounded-full flex items-center justify-center border-2 border-white"><svg viewBox="0 0 24 24" className="w-8 h-8 fill-white"><path d="M19.05 4.91A9.91 9.91 0 0012 0a9.9 9.9 0 00-8.51 14.88L0 24l9.39-3.11A9.91 9.91 0 0024 12a9.9 9.9 0 00-4.95-7.09zM12 21.5a9.5 9.5 0 01-4.85-1.32l-.35-.2-5.58 1.84 1.82-5.44-.23-.37A8.5 8.5 0 1112 21.5zm7.2-5.93c-.4-.2-2.35-1.16-2.72-1.29-.36-.14-.63-.2-.89.2-.27.4-1.03 1.29-1.26 1.56-.23.26-.46.3-.86.1-.4-.2-1.69-.62-3.22-1.99-1.19-1.06-2-2.37-2.23-2.77-.23-.4-.02-.62.18-.82.18-.18.4-.46.6-.7.2-.23.26-.4.4-.66.13-.27.07-.5-.04-.7-.1-.2-.89-2.15-1.22-2.94-.32-.77-.65-.67-.89-.68h-.76c-.27 0-.7.1-1.07.5-.36.4-1.4 1.36-1.4 3.32s1.43 3.85 1.63 4.12c.2.26 2.82 4.3 6.83 6.04.95.41 1.7.66 2.28.84.96.31 1.83.27 2.52.16.77-.12 2.35-.96 2.68-1.9.33-.93.33-1.73.23-1.9-.1-.16-.37-.26-.77-.46z"/></svg></a></div>)}
    </main>
  );
}
