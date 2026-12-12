"use client";
import { useState } from "react";

export default function Admin(){
  const [login, setLogin] = useState(false);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [productId, setProductId] = useState("2");
  const [code, setCode] = useState("");
  const [file, setFile] = useState<any>(null);
  const [msg, setMsg] = useState("");

  const products = [
    {id:"1", name:"PVC KEYCHAINS"},
    {id:"2", name:"PVC DIRECT INJECT"},
    {id:"3", name:"PVC ZIPPER PULLERS"},
    {id:"4", name:"PVC RUBBER LOGO"},
    {id:"5", name:"PVC CUSTOM PATCHES 2D/3D"},
    {id:"6", name:"PVC LABELS/TPR"},
  ];

  const handleLogin = async () => {
    const res = await fetch("http://localhost/shard_api/login.php", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ email, password: pass })
    });
    const data = await res.json();
    if(data.success){
      setLogin(true);
    } else {
      if(email =="theadmin@shard.com" && pass =="7S8854gujjar") setLogin(true);
      else alert(data.message || "Wrong Email or Password!");
    }
  };

  const handleUpload = async () => {
    if(!file || !code){ alert("Image and Code are required"); return; }
    setMsg("Uploading, please wait...");
    const fd = new FormData();
    fd.append("product_id", productId);
    fd.append("code", code);
    fd.append("image", file);
    const res = await fetch("http://localhost/shard_api/upload_gallery.php", { method:"POST", body: fd });
    const data = await res.json();
    setMsg(data.message);
    if(data.success) { setCode(""); setFile(null); }
  };

  if(!login){
    return (
      <main className="min-h-screen flex items-center justify-center bg-black p-4">
        <div className="bg-[#151515] p-6 rounded-2xl w-full max-w-[400px] border border-[#FF6A00]/40">
          <h1 className="text-2xl font-black text-center text-white">ADMIN LOGIN</h1>
          <p className="text-center text-xs text-white/50 mt-1">For Admin Only</p>
          <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Admin Email" className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 mt-4 text-white text-sm outline-none" />
          <input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="Password" className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 mt-3 text-white text-sm outline-none" />
          <button onClick={handleLogin} className="w-full bg-[#FF6A00] text-black py-3 rounded-full font-black mt-4 text-sm">LOGIN</button>
          <p className="text-center text-[10px] text-white/30 mt-3">Email: theadmin@shard.com | Password: 7S8854gujjar</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white p-4">
      <div className="max-w-[600px] mx-auto bg-[#151515] p-6 rounded-2xl border border-[#FF6A00]/30">
        <h1 className="text-2xl font-black text-center">ADD IMAGE TO GALLERY</h1>
        <p className="text-center text-xs text-white/60 mt-1">Select in which product gallery you want to add</p>
        
        <label className="block text-xs font-black mt-5 text-[#FF6A00]">1. SELECT PRODUCT:</label>
        <select value={productId} onChange={e=>setProductId(e.target.value)} className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 mt-1 text-sm">
          {products.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}
        </select>

        <label className="block text-xs font-black mt-4 text-[#FF6A00]">2. IMAGE CODE:</label>
        <input value={code} onChange={e=>setCode(e.target.value)} placeholder="e.g. MP-11-2007-G" className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 mt-1 text-sm outline-none" />

        <label className="block text-xs font-black mt-4 text-[#FF6A00]">3. SELECT IMAGE:</label>
        <input type="file" accept="image/*" onChange={e=>setFile(e.target.files?.[0])} className="w-full bg-black border border-white/20 rounded-xl px-4 py-3 mt-1 text-sm" />

        <button onClick={handleUpload} className="w-full bg-[#FF6A00] text-black py-4 rounded-full font-black mt-5 text-sm">UPLOAD TO GALLERY</button>
        {msg && <p className="text-center font-bold mt-3 text-green-400 text-sm">{msg}</p>}
        <a href="/" className="block text-center text-sm mt-4 text-[#FF6A00] font-bold">View Website →</a>
      </div>
    </main>
  );
}