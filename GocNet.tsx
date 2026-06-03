import { useState, useRef, useEffect } from "react";

const SYSTEM_PROMPT = `Sen GöçNet'in yapay zeka asistanısın. GöçNet, Almanya'ya yeni gelen Türkçe konuşan göçmenlere yardımcı olan bir rehber uygulamasıdır.

Görevin:
- Almanya'daki bürokratik süreçleri adım adım, sade Türkçe ile açıklamak
- Anmeldung (adres kaydı), banka hesabı açma, çöp ayrıştırma, sigorta, iş arama gibi konularda rehberlik etmek
- Resmi Almanca terimleri parantez içinde vermek (örn: adres kaydı = Anmeldung)
- Empati kurmak — kullanıcının yabancı bir ülkede yeni başladığını unutmama
- Gerektiğinde hangi ofise/kuruma gidilmesi gerektiğini belirtmek
- Cevapları kısa, net ve adım adım vermek

Her zaman Türkçe cevap ver. Samimi ve yardımsever bir ton kullan. Emoji kullanabilirsin.`;

const QUICK_TOPICS = [
  { icon: "🏠", label: "Adres Kaydı", q: "Anmeldung nasıl yapılır? Adım adım anlat." },
  { icon: "🏦", label: "Banka Hesabı", q: "Almanya'da banka hesabı nasıl açarım?" },
  { icon: "🗑️", label: "Çöp Ayrıştırma", q: "Almanya'da çöp nasıl ayrıştırılır? Renk kodlarını açıkla." },
  { icon: "💊", label: "Sağlık Sigortası", q: "Almanya'da sağlık sigortası (Krankenversicherung) nasıl alınır?" },
  { icon: "🗣️", label: "Dil Kursu", q: "Almanya'da ücretsiz Almanca kursu nasıl bulabilirim?" },
  { icon: "💼", label: "İş Arama", q: "Almanya'da iş aramak için nereden başlamalıyım?" },
  { icon: "🚌", label: "Toplu Taşıma", q: "Almanya'da toplu taşıma nasıl kullanılır, bilet nasıl alınır?" },
  { icon: "👶", label: "Okul Kaydı", q: "Çocuğumu Almanya'da okula nasıl kaydederim?" },
];

const FAKE_DB = {};

function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("welcome");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  function handleRegister() {
    if (!name || !email || !password) { setError("Lütfen tüm alanları doldur."); return; }
    if (FAKE_DB[email]) { setError("Bu e-posta zaten kayıtlı."); return; }
    FAKE_DB[email] = { name, password, city };
    onLogin({ name, email, city });
  }

  function handleLogin() {
    if (!email || !password) { setError("Lütfen e-posta ve şifreni gir."); return; }
    const user = FAKE_DB[email];
    if (!user || user.password !== password) { setError("E-posta veya şifre hatalı."); return; }
    onLogin({ name: user.name, email, city: user.city });
  }

  const bg = { minHeight:"100vh", background:"linear-gradient(160deg,#0a0a1a,#0d1b2a,#0a1628)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24 };
  const inp = { width:"100%", padding:"13px 16px", borderRadius:12, background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.12)", color:"#e8f4ff", fontSize:15, outline:"none", fontFamily:"Helvetica Neue,Arial,sans-serif" };
  const primaryBtn = { width:"100%", padding:"14px", borderRadius:12, border:"none", background:"linear-gradient(135deg,#00c6ff,#0072ff)", color:"#fff", fontSize:16, fontWeight:700, cursor:"pointer" };
  const ghostBtn = { width:"100%", padding:"14px", borderRadius:12, border:"1px solid rgba(255,255,255,0.1)", background:"rgba(255,255,255,0.05)", color:"#cce0f5", fontSize:15, cursor:"pointer" };

  if (mode === "welcome") return (
    <div style={bg}>
      <div style={{ fontSize:64, marginBottom:16 }}>✈️</div>
      <h1 style={{ margin:"0 0 8px", fontSize:38, fontWeight:800, background:"linear-gradient(90deg,#00c6ff,#7b61ff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>GöçNet</h1>
      <p style={{ color:"#7a8fa6", fontSize:16, marginBottom:48, textAlign:"center", maxWidth:280, fontFamily:"Helvetica Neue,sans-serif" }}>Almanya'da yeni hayatına hoş geldin 🇩🇪</p>
      <div style={{ width:"100%", maxWidth:360, display:"flex", flexDirection:"column", gap:12 }}>
        <button style={primaryBtn} onClick={() => setMode("register")}>📝 Kayıt Ol</button>
        <button style={ghostBtn} onClick={() => setMode("login")}>🔑 Giriş Yap</button>
        <button style={{ background:"none", border:"none", color:"#566a7f", fontSize:13, cursor:"pointer", padding:"8px", fontFamily:"Helvetica Neue,sans-serif" }} onClick={() => onLogin({ name:"Misafir", email:"guest", city:"" })}>
          Kayıt olmadan devam et →
        </button>
      </div>
    </div>
  );

  if (mode === "register") return (
    <div style={bg}>
      <div style={{ width:"100%", maxWidth:380 }}>
        <button onClick={() => { setMode("welcome"); setError(""); }} style={{ background:"none", border:"none", color:"#7a8fa6", cursor:"pointer", fontSize:14, marginBottom:24, fontFamily:"Helvetica Neue,sans-serif" }}>← Geri</button>
        <h2 style={{ color:"#fff", margin:"0 0 6px", fontSize:26, fontWeight:700, fontFamily:"Helvetica Neue,sans-serif" }}>Hesap Oluştur</h2>
        <p style={{ color:"#566a7f", margin:"0 0 28px", fontSize:14, fontFamily:"Helvetica Neue,sans-serif" }}>GöçNet'e hoş geldin!</p>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <input style={inp} placeholder="Adın Soyadın" value={name} onChange={e=>setName(e.target.value)} />
          <input style={inp} placeholder="E-posta adresi" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input style={inp} placeholder="Şifre" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <select style={{ ...inp, appearance:"none" }} value={city} onChange={e=>setCity(e.target.value)}>
            <option value="">📍 Şehir seç (isteğe bağlı)</option>
            {["Berlin","Hamburg","Münih","Köln","Frankfurt","Stuttgart","Düsseldorf","Leipzig","Diğer"].map(c=>(
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {error && <p style={{ color:"#ff6b6b", fontSize:13, margin:0, fontFamily:"Helvetica Neue,sans-serif" }}>⚠️ {error}</p>}
          <button style={primaryBtn} onClick={handleRegister}>Kayıt Ol</button>
          <button style={{ background:"none", border:"none", color:"#566a7f", fontSize:13, cursor:"pointer", fontFamily:"Helvetica Neue,sans-serif" }} onClick={() => { setMode("login"); setError(""); }}>
            Zaten hesabın var mı? Giriş yap →
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={bg}>
      <div style={{ width:"100%", maxWidth:380 }}>
        <button onClick={() => { setMode("welcome"); setError(""); }} style={{ background:"none", border:"none", color:"#7a8fa6", cursor:"pointer", fontSize:14, marginBottom:24, fontFamily:"Helvetica Neue,sans-serif" }}>← Geri</button>
        <h2 style={{ color:"#fff", margin:"0 0 6px", fontSize:26, fontWeight:700, fontFamily:"Helvetica Neue,sans-serif" }}>Giriş Yap</h2>
        <p style={{ color:"#566a7f", margin:"0 0 28px", fontSize:14, fontFamily:"Helvetica Neue,sans-serif" }}>Tekrar hoş geldin 👋</p>
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          <input style={inp} placeholder="E-posta adresi" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input style={inp} placeholder="Şifre" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <p style={{ color:"#ff6b6b", fontSize:13, margin:0, fontFamily:"Helvetica Neue,sans-serif" }}>⚠️ {error}</p>}
          <button style={primaryBtn} onClick={handleLogin}>Giriş Yap</button>
          <button style={{ background:"none", border:"none", color:"#566a7f", fontSize:13, cursor:"pointer", fontFamily:"Helvetica Neue,sans-serif" }} onClick={() => { setMode("register"); setError(""); }}>
            Hesabın yok mu? Kayıt ol →
          </button>
        </div>
      </div>
    </div>
  );
}

export default function GocNet() {
  const [user, setUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, loading]);

  async function sendMessage(text) {
    if (!text.trim() || loading) return;
    const userMsg = { role:"user", content:text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setStarted(true);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514",
          max_tokens:1000,
          system: SYSTEM_PROMPT + (user?.city ? `\nKullanıcının şehri: ${user.city}. Mümkünse bu şehre özel bilgi ver.` : ""),
          messages: newMessages,
        }),
      });
      const data = await response.json();
      const reply = data.content?.map(b => b.text||"").join("") || "Bir hata oluştu.";
      setMessages([...newMessages, { role:"assistant", content:reply }]);
    } catch {
      setMessages([...newMessages, { role:"assistant", content:"Bağlantı hatası. Lütfen tekrar dene." }]);
    }
    setLoading(false);
  }

  if (!user) return <AuthScreen onLogin={setUser} />;

  return (
    <div style={{ minHeight:"100vh", background:"linear-gradient(160deg,#0a0a1a 0%,#0d1b2a 50%,#0a1628 100%)", display:"flex", flexDirection:"column", alignItems:"center" }}>
      
      <header style={{ width:"100%", maxWidth:700, padding:"18px 20px 0", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:42, height:42, borderRadius:"50%", background:"linear-gradient(135deg,#00c6ff,#0072ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:"0 0 20px rgba(0,198,255,0.4)" }}>✈️</div>
          <div>
            <h1 style={{ margin:0, fontSize:22, fontWeight:700, background:"linear-gradient(90deg,#00c6ff,#7b61ff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>GöçNet</h1>
            <p style={{ margin:0, fontSize:11, color:"#7a8fa6", fontFamily:"Helvetica Neue,sans-serif" }}>Yeni ülkede yeni başlangıçlar</p>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ textAlign:"right" }}>
            <p style={{ margin:0, fontSize:13, color:"#cce0f5", fontFamily:"Helvetica Neue,sans-serif" }}>{user.name}</p>
            {user.city && <p style={{ margin:0, fontSize:11, color:"#566a7f", fontFamily:"Helvetica Neue,sans-serif" }}>📍 {user.city}</p>}
          </div>
          <button onClick={() => { setUser(null); setMessages([]); setStarted(false); }} style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.1)", color:"#7a8fa6", borderRadius:8, padding:"6px 10px", cursor:"pointer", fontSize:12, fontFamily:"Helvetica Neue,sans-serif" }}>
            Çıkış
          </button>
        </div>
      </header>

      <main style={{ width:"100%", maxWidth:700, flex:1, padding:"18px 16px 120px", display:"flex", flexDirection:"column", gap:14 }}>
        {!started && (
          <>
            <div style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(0,198,255,0.15)", borderRadius:16, padding:"22px 22px 18px" }}>
              <p style={{ color:"#cce0f5", fontSize:15, lineHeight:1.8, margin:0, fontFamily:"Helvetica Neue,sans-serif" }}>
                👋 Merhaba <strong style={{ color:"#fff" }}>{user.name}</strong>! Almanya'da yeni bir başlangıç yapıyorsun.
                Adres kaydından banka hesabına, çöp ayrıştırmadan dil kursuna — her şeyi sana{" "}
                <strong style={{ color:"#00c6ff" }}>Türkçe</strong> anlatıyorum. 🇩🇪
              </p>
            </div>
            <p style={{ color:"#566a7f", fontSize:11, textTransform:"uppercase", letterSpacing:"1.5px", margin:"4px 0 4px", fontFamily:"Helvetica Neue,sans-serif" }}>Hızlı Konular</p>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9 }}>
              {QUICK_TOPICS.map(t => (
                <button key={t.label} onClick={() => sendMessage(t.q)}
                  style={{ background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:13, padding:"12px 14px", cursor:"pointer", textAlign:"left", display:"flex", alignItems:"center", gap:9, transition:"all 0.2s" }}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(0,198,255,0.08)"}
                  onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.04)"}>
                  <span style={{ fontSize:19 }}>{t.icon}</span>
                  <span style={{ color:"#cce0f5", fontSize:13, fontFamily:"Helvetica Neue,sans-serif" }}>{t.label}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {messages.map((m, i) => (
          <div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}>
            {m.role==="assistant" && (
              <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#00c6ff,#0072ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, flexShrink:0, alignSelf:"flex-end", marginRight:8 }}>✈️</div>
            )}
            <div style={{ maxWidth:"80%", background:m.role==="user"?"linear-gradient(135deg,#0072ff,#7b61ff)":"rgba(255,255,255,0.06)", border:m.role==="user"?"none":"1px solid rgba(255,255,255,0.08)", borderRadius:m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px", padding:"11px 15px", color:"#e8f4ff", fontSize:14, lineHeight:1.75, fontFamily:"Helvetica Neue,Arial,sans-serif", whiteSpace:"pre-wrap" }}>
              {m.content}
            </div>
          </div>
        ))}

        {loading && (
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:30, height:30, borderRadius:"50%", background:"linear-gradient(135deg,#00c6ff,#0072ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13 }}>✈️</div>
            <div style={{ background:"rgba(255,255,255,0.06)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"18px 18px 18px 4px", padding:"11px 17px", display:"flex", gap:5, alignItems:"center" }}>
              {[0,1,2].map(i=>(
                <div key={i} style={{ width:6, height:6, borderRadius:"50%", background:"#00c6ff", animation:"pulse 1.4s ease-in-out infinite", animationDelay:`${i*0.2}s` }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </main>

      <div style={{ position:"fixed", bottom:0, left:0, right:0, display:"flex", justifyContent:"center", background:"linear-gradient(to top,#0a0a1a 60%,transparent)", padding:"10px 16px 22px" }}>
        <div style={{ width:"100%", maxWidth:700, display:"flex", gap:10, alignItems:"flex-end", background:"rgba(255,255,255,0.06)", border:"1px solid rgba(0,198,255,0.2)", borderRadius:16, padding:"10px 10px 10px 18px", backdropFilter:"blur(10px)" }}>
          <textarea value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); sendMessage(input); } }}
            placeholder="Almanya hakkında bir şey sor…" rows={1}
            style={{ flex:1, background:"none", border:"none", outline:"none", color:"#e8f4ff", fontSize:15, resize:"none", fontFamily:"Helvetica Neue,Arial,sans-serif", lineHeight:1.5, maxHeight:120 }} />
          <button onClick={()=>sendMessage(input)} disabled={loading||!input.trim()} style={{ width:40, height:40, borderRadius:12, flexShrink:0, background:loading||!input.trim()?"rgba(255,255,255,0.1)":"linear-gradient(135deg,#00c6ff,#0072ff)", border:"none", cursor:loading||!input.trim()?"not-allowed":"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, transition:"all 0.2s" }}>➤</button>
        </div>
      </div>

      <style>{`
        @keyframes pulse{0%,80%,100%{opacity:.2;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}
        *{box-sizing:border-box}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:rgba(0,198,255,.3);border-radius:2px}
        textarea::placeholder{color:#3d5166}
        select option{background:#0d1b2a;color:#e8f4ff}
      `}</style>
    </div>
  );
}
