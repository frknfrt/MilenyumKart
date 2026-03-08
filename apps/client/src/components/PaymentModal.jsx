import { useState } from "react";

export default function PaymentModal({ plan, onClose }) {
  const [form, setForm] = useState({
    name: "", identityNumber:"", email: "", phone: "",
    cardHolder: "", cardNumber: "", expiry: "", cvv: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const formatCard = (val) =>
    val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();

  const formatExpiry = (val) => {
    const d = val.replace(/\D/g, "").slice(0, 4);
    return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      // POST to Java Spring Boot backend /api/payment/initiate
      const res = await fetch("/api/payment/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan: plan.name,
          amount: plan.price.replace(/[^\d]/g, ""),
          currency: "TRY",
          buyer: {
            name: form.name,
            email: form.email,
            phone: form.phone,
            address: form.address,
            identityNumber:form.identityNumber
          },
          card: {
            holderName: form.cardHolder,
            number: form.cardNumber.replace(/\s/g, ""),
            expireMonth: form.expiry.split("/")[0],
            expireYear: "20" + form.expiry.split("/")[1],
            cvv: form.cvv,
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Ödeme başarısız oldu");
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Bir sorun oluştu. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <button className="modal-close" onClick={onClose}>✕</button>

        {success ? (
          <div className="success-state">
            <div className="success-icon">✅</div>
            <div className="success-title">Siparişiniz Alındı!</div>
            <p className="success-sub">
              Ödemenizi aldık. ReviewCard'ınızı 2–3 iş günü içinde kargoya veriyoruz.
              Onay e-postası <strong>{form.email}</strong> adresine yolda.
            </p>
          </div>
        ) : (
          <>
            <div className="modal-title">Siparişinizi Tamamlayın</div>
            <div className="modal-sub">iyzico ile güvenli ödeme</div>

            <div className="modal-summary">
              <div className="modal-plan-name">{plan.name} — {plan.qty}</div>
              <div className="modal-plan-price">{plan.price}</div>
            </div>

            {error && (
              <div style={{
                background: "rgba(220,50,50,0.1)", border: "1px solid rgba(220,50,50,0.3)",
                borderRadius: "10px", padding: "0.75rem 1rem", marginBottom: "1rem",
                color: "#ff6b6b", fontSize: "0.85rem"
              }}>{error}</div>
            )}

            <form className="form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Ad Soyad</label>
                  <input className="form-input" placeholder="Ahmet Yılmaz" value={form.name} onChange={set("name")} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Telefon</label>
                  <input className="form-input" placeholder="+90 555 000 0000" value={form.phone} onChange={set("phone")} required />
                </div>
              </div>
            <div className="form-group">
                <label className="form-label">E-posta</label>
                <input className="form-input" type="identityNumber" placeholder="11111111111" value={form.identityNumber} onChange={set("identityNumber")} required />
              </div>
              <div className="form-group">
                <label className="form-label">E-posta</label>
                <input className="form-input" type="email" placeholder="siz@ornek.com" value={form.email} onChange={set("email")} required />
              </div>

              <div className="form-group">
                <label className="form-label">Fatura Adresi</label>
                <input className="form-input" placeholder="Mahalle, İlçe, İl" value={form.address} onChange={set("address")} required />
              </div>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "1rem", marginTop: "0.25rem" }}>
                <div className="form-label" style={{ marginBottom: "0.75rem" }}>Kart Bilgileri</div>
                <div className="form-group">
                  <label className="form-label">Kart Sahibinin Adı</label>
                  <input className="form-input" placeholder="Kartta göründüğü gibi" value={form.cardHolder} onChange={set("cardHolder")} required />
                </div>
                <div className="form-group" style={{ marginTop: "0.75rem" }}>
                  <label className="form-label">Kart Numarası</label>
                  <input
                    className="form-input" placeholder="0000 0000 0000 0000"
                    value={form.cardNumber}
                    onChange={(e) => setForm((f) => ({ ...f, cardNumber: formatCard(e.target.value) }))}
                    required
                  />
                </div>
                <div className="form-row" style={{ marginTop: "0.75rem" }}>
                  <div className="form-group">
                    <label className="form-label">Son Kullanma</label>
                    <input
                      className="form-input" placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) => setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input
                      className="form-input" placeholder="•••" type="password" maxLength={4}
                      value={form.cvv} onChange={set("cvv")} required
                    />
                  </div>
                </div>
              </div>

              <button className="pay-btn" type="submit" disabled={loading}>
                {loading ? "İşleniyor..." : `iyzico ile ${plan.price} Öde`}
              </button>
              <div className="iyzico-badge">iyzico 3D Secure ile Korunur · PCI DSS Uyumlu</div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
