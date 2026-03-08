import { useState, useCallback } from "react";
import "../Payment.css"

// ─── Plan definitions ────────────────────────────────────────────────────────
const PLANS = {

  Kampanya:     {
                name: "NFC Kart",
                price: "₺4999",
                unit: "",
                qty: "1 kart",
                featured: true,
                badge: "En Çok Tercih Edilen",
                features: [
                  "NFC + QR Kart",
                  "Google profilinize programlanmış",
                  "Müşterilerimize özel 1 yıllık ferdi sigorta hediyesi",
                  "Ücretsiz kargo",
                  "Öncelikli destek",
                ],
              }
};


// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmtCard = (v) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
const fmtExp  = (v) => { const d = v.replace(/\D/g, "").slice(0, 4); return d.length > 2 ? d.slice(0,2) + "/" + d.slice(2) : d; };

// ─── Small reusable pieces ────────────────────────────────────────────────────

/** Mini Google Partner certificate card — renders inside the order summary */
function GooglePartnerCert() {
  return (
    <div className="pp-gp-block">
      {/* Header */}
      <div className="pp-gp-header">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9 12l2 2 4-4" stroke="#c8a96e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="12" cy="12" r="10" stroke="#c8a96e" strokeWidth="2"/>
        </svg>
        <span className="pp-gp-header-label">Premier Google Partner</span>
      </div>

      {/* White certificate */}
      <div className="pp-gp-cert">
        {/* Google Partners logo row */}
        <div className="pp-gp-cert-top">
          <div className="pp-gp-gword">
            <span style={{color:"#4285F4"}}>G</span>
            <span style={{color:"#EA4335"}}>o</span>
            <span style={{color:"#FBBC05"}}>o</span>
            <span style={{color:"#4285F4"}}>g</span>
            <span style={{color:"#34A853"}}>l</span>
            <span style={{color:"#EA4335"}}>e</span>
          </div>
          <span className="pp-gp-partners">Partners</span>
        </div>

        {/* Company */}
        <div className="pp-gp-company">Doğuş Avrasya Bilişim</div>

        {/* Tagline */}
        <div className="pp-gp-tagline">
          Şubat 2026'da Premier Google Partner<br/>olmaya hak kazanmıştır.
        </div>

        {/* Bottom: seal + badge */}
        <div className="pp-gp-cert-bottom">
          {/* Circular seal */}
          <div className="pp-gp-seal">
            <div className="pp-gp-seal-g">G</div>
            <div>GOOGLE</div>
            <div>PARTNERS</div>
            <div>PREMIER</div>
          </div>

          {/* Premier Google Partner badge */}
          <div className="pp-gp-badge-box">
            <div className="pp-gp-badge-premier">PREMIER</div>
            <div className="pp-gp-badge-text">
              <div className="pp-gp-badge-google">
                <span style={{color:"#4285F4"}}>G</span>
                <span style={{color:"#EA4335"}}>o</span>
                <span style={{color:"#FBBC05"}}>o</span>
                <span style={{color:"#4285F4"}}>g</span>
                <span style={{color:"#34A853"}}>l</span>
                <span style={{color:"#EA4335"}}>e</span>
              </div>
              <div className="pp-gp-badge-partner">Partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified footer */}
      <div className="pp-gp-verified">
        <div className="pp-gp-verified-dot" />
        Google tarafından doğrulanmış · Şubat 2026
      </div>
    </div>
  );
}

/** Trust badges row — rendered below the pay button */
function TrustBadges() {
  const badges = [
    { icon: "🔒", label: "3D Secure" },
    { icon: "🏅", label: "Premier Google Partner" },
    { icon: "✅", label: "PCI DSS Uyumlu" },
    { icon: "🚚", label: "Ücretsiz Kargo" },
  ];
  return (
    <div className="pp-trust-row">
      {badges.map((b) => (
        <div key={b.label} className="pp-trust-badge">
          <span className="pp-trust-badge-icon">{b.icon}</span>
          {b.label}
        </div>
      ))}
    </div>
  );
}

function FormGroup({ label, full, children }) {
  return (
    <div className={`pp-form-group${full ? " pp-full" : ""}`}>
      <label className="pp-label">{label}</label>
      {children}
    </div>
  );
}

function FormSection({ step, title, children }) {
  return (
    <div className="pp-form-section">
      <div className="pp-section-title">
        <span className="pp-step-pill">{step}</span>
        {title}
      </div>
      {children}
    </div>
  );
}

function SummaryPanel({ planName, plan }) {
  return (
    <div className="pp-summary">
      <div className="pp-summary-tag">Sipariş Özeti</div>
      <div className="pp-summary-name">{planName}</div>
      <div className="pp-summary-desc">{plan.desc}</div>
      <ul className="pp-features">
        {plan.features.map((f) => (
          <li key={f} className="pp-feature">
            <span className="pp-feature-dot">✦</span>
            {f}
          </li>
        ))}
      </ul>
      <div className="pp-summary-divider" />
      <div className="pp-total-row">
        <div>
          <div className="pp-total-label">Toplam</div>
          <div className="pp-total-qty">{plan.qty}</div>
        </div>
        <div className="pp-total-price">{plan.price}</div>
      </div>

      {/* Google Partner cert — trust signal right next to the price */}
      <GooglePartnerCert />
    </div>
  );
}

function SuccessScreen({ refId, email, onHome, onAddMore }) {
  return (
    <div className="pp-success-wrap">
      <div className="pp-success-card">
        <div className="pp-success-icon">✅</div>
        <h1 className="pp-success-title">Siparişiniz Alındı!</h1>
        <p className="pp-success-sub">
          Ödemenizi aldık. ReviewCard'ınızı Google profilinize programlayıp
          2–3 iş günü içinde kargoya veriyoruz.
        </p>
        <div className="pp-success-ref">Sipariş No: {refId}</div>
        <p className="pp-success-email">
          Onay e-postası <strong>{email}</strong> adresine gönderildi.
        </p>
        <div className="pp-success-actions">
          <button className="pp-btn-gold" onClick={onHome}>Ana Sayfaya Dön</button>
          <button className="pp-btn-outline" onClick={onAddMore}>Başka Kart Ekle</button>
        </div>
      </div>
    </div>
  );
}

export default function PaymentPage({onBack, onSuccess }) {

  // Form state ----------------------------------------------------------------
 const planKey = "Kampanya";
  const plan = PLANS[planKey];

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    district: "",
    city: "",
    holder: "",
    cardnum: "",
    exp: "",
    cvv: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  // Controlled input handler --------------------------------------------------
  const set = useCallback((field) => (e) => {
    let val = e.target.value;
    if (field === "cardnum") val = fmtCard(val);
    if (field === "exp")     val = fmtExp(val);
    setForm((prev) => ({ ...prev, [field]: val }));
  }, []);

  // Navigation helpers --------------------------------------------------------
  const handleBack    = () => onBack ? onBack() : window.history.back();
  const handleHome    = () => onBack ? onBack() : (window.location.href = "/");
  const handleAddMore = () => (window.location.href = "/#pricing");

  // Submit --------------------------------------------------------------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const required = ["name","phone","email","address","district","city","holder","cardnum","exp","cvv"];
    for (const f of required) {
      if (!form[f].trim()) {
        setError("Lütfen tüm alanları doldurun.");
        return;
      }
    }
    const expParts = form.exp.split("/");
    if (expParts.length !== 2 || expParts[0].length !== 2 || expParts[1].length !== 2) {
      setError("Son kullanma tarihi AA/YY formatında girilmelidir.");
      return;
    }

    setLoading(true);
    const payload = {
      plan: plan.name,
      amount:  parseFloat(plan.price.replace(/[^\d]/g,'')),
      currency: "TRY",
      buyer: {
        name: form.name, identityNumber : "555222194620" , email: form.email, phone: form.phone,
        address: `${form.address}, ${form.district}, ${form.city}`,
      },
      card: {
        holderName: form.holder,
        number: form.cardnum.replace(/\s/g, ""),
        expireMonth: expParts[0],
        expireYear: "20" + expParts[1],
        cvv: form.cvv,
      },
    };

    try {
      const res  = await fetch("http://localhost:8080/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.message || "Ödeme başarısız oldu.");
      const refId = data.paymentId || "RC-" + Date.now();
      if (onSuccess) onSuccess(refId);
      setSuccess({ refId, email: form.email });
    } catch (err) {
      setError(err.message || "Bir sorun oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  // Render --------------------------------------------------------------------
  return (
    <>

      <div className="pp-root">
        {/* Decorative background */}
        <div className="pp-bg">
          <div className="pp-blob pp-blob-1" />
          <div className="pp-blob pp-blob-2" />
          <div className="pp-grid" />
        </div>

        {/* Nav */}
        <nav className="pp-nav">
          <button className="pp-logo" onClick={handleHome}>
            <svg viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" aria-label="Doğuş Avrasya Bilişim Hizmetleri">
              <polygon points="14,22 38,22 52,34 38,46 14,46 28,34" fill="#F5A623"/>
              <polygon points="18,12 32,12 62,46 48,46" fill="#4DD9E8"/>
              <polygon points="48,12 62,12 32,46 18,46" fill="#4DD9E8"/>
              <polygon points="86,22 62,22 48,34 62,46 86,46 72,34" fill="#7ED321"/>
              <text x="98" y="32" fontFamily="'Outfit','Arial',sans-serif" fontWeight="800" fontSize="18" fill="#f0ece4" letterSpacing="0.5">DOĞUŞ AVRASYA</text>
              <text x="98" y="50" fontFamily="'Outfit','Arial',sans-serif" fontWeight="400" fontSize="11" fill="#8a8590" letterSpacing="0.3">Bilişim Hizmetleri</text>
            </svg>
          </button>
          <div className="pp-nav-gp">
            <div className="pp-nav-gp-dots">
              <span style={{background:"#4285F4"}}/>
              <span style={{background:"#EA4335"}}/>
              <span style={{background:"#FBBC05"}}/>
              <span style={{background:"#34A853"}}/>
            </div>
            Premier Google Partner
          </div>
          <button className="pp-back" onClick={handleBack}>← Geri Dön</button>
        </nav>

        {/* Success or form */}
        {success ? (
          <SuccessScreen
            refId={success.refId}
            email={success.email}
            onHome={handleHome}
            onAddMore={handleAddMore}
          />
        ) : (
          <main className="pp-main">
            <div className="pp-layout">

              {/* ── LEFT: Form ── */}
              <div className="pp-form-panel">
                {/* Breadcrumb */}
                <nav className="pp-breadcrumb" aria-label="Breadcrumb">
                  <button className="pp-bc-link" onClick={handleHome}>Ana Sayfa</button>
                  <span className="pp-bc-sep" aria-hidden>›</span>
                  <button className="pp-bc-link" onClick={handleAddMore}>Fiyatlandırma</button>
                  <span className="pp-bc-sep" aria-hidden>›</span>
                  <span className="pp-bc-current" aria-current="page">Ödeme</span>
                </nav>

                {error && <div className="pp-error" role="alert">{error}</div>}

                <form onSubmit={handleSubmit} noValidate>
                  {/* 01 — Contact */}
                  <FormSection step="01" title="İletişim Bilgileri">
                    <div className="pp-form-grid">
                      <FormGroup label="Ad Soyad">
                        <input className="pp-input" placeholder="Ahmet Yılmaz"
                          autoComplete="name" value={form.name} onChange={set("name")} required />
                      </FormGroup>
                      <FormGroup label="Telefon">
                        <input className="pp-input" placeholder="+90 555 000 0000"
                          autoComplete="tel" value={form.phone} onChange={set("phone")} required />
                      </FormGroup>
                      <FormGroup label="E-posta" full>
                        <input className="pp-input" type="email" placeholder="siz@ornek.com"
                          autoComplete="email" value={form.email} onChange={set("email")} required />
                      </FormGroup>
                    </div>
                  </FormSection>

                  {/* 02 — Billing address */}
                  <FormSection step="02" title="Fatura Adresi">
                    <div className="pp-form-grid">
                      <FormGroup label="Adres" full>
                        <input className="pp-input" placeholder="Cadde / Sokak / No"
                          autoComplete="street-address" value={form.address} onChange={set("address")} required />
                      </FormGroup>
                      <FormGroup label="İlçe">
                        <input className="pp-input" placeholder="Kadıköy"
                          autoComplete="address-level2" value={form.district} onChange={set("district")} required />
                      </FormGroup>
                      <FormGroup label="İl">
                        <input className="pp-input" placeholder="İstanbul"
                          autoComplete="address-level1" value={form.city} onChange={set("city")} required />
                      </FormGroup>
                    </div>
                  </FormSection>

                  {/* 03 — Card details */}
                  <FormSection step="03" title="Kart Bilgileri">
                    <div className="pp-form-grid">
                      <FormGroup label="Kart Sahibinin Adı" full>
                        <input className="pp-input" placeholder="Kartta göründüğü gibi"
                          autoComplete="cc-name" value={form.holder} onChange={set("holder")} required />
                      </FormGroup>
                      <FormGroup label="Kart Numarası" full>
                        <div className="pp-card-wrap">
                          <input className="pp-input" placeholder="0000 0000 0000 0000"
                            maxLength={19} autoComplete="cc-number"
                            value={form.cardnum} onChange={set("cardnum")} required />
                          <span className="pp-card-icon" aria-hidden>💳</span>
                        </div>
                      </FormGroup>
                      <FormGroup label="Son Kullanma Tarihi">
                        <input className="pp-input" placeholder="AA/YY" maxLength={5}
                          autoComplete="cc-exp" value={form.exp} onChange={set("exp")} required />
                      </FormGroup>
                      <FormGroup label="CVV / CVC">
                        <input className="pp-input" type="password" placeholder="•••"
                          maxLength={4} autoComplete="cc-csc"
                          value={form.cvv} onChange={set("cvv")} required />
                      </FormGroup>
                    </div>
                    <div className="pp-security">
                      <div className="pp-security-dot" />
                      iyzico 3D Secure ile şifrelenmiş · PCI DSS Uyumlu
                    </div>
                  </FormSection>

                  <button className="pp-pay-btn" type="submit" disabled={loading}>
                    <span aria-hidden>🔒</span>
                    <span>{loading ? "İşleniyor..." : `${plan.price} Güvenli Ödeme Yap`}</span>
                  </button>
                  <TrustBadges />
                </form>
              </div>

              {/* ── RIGHT: Order summary ── */}
              <SummaryPanel planName={plan.name} plan={plan} />
            </div>
          </main>
        )}

        <footer className="pp-footer">
          © 2025 Doğuş Avrasya Bilişim Hizmetleri · Güvenli ödemeler{" "}
          <a href="https://iyzico.com" target="_blank" rel="noreferrer">iyzico</a>{" "}
          tarafından · Türkiye'de ❤️ ile yapıldı
        </footer>
      </div>
    </>
  );
}