export default function Pricing({ onBuy }) {
  const plans = [
    {
      name: "NFC Kart",
      price: "₺4999",
      oldprice:"₺6999",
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
  ];

  return (
  <section class="pricing-section" id="pricing">
    <div class="section">
      <div class="section-tag">— Fiyatlandırma</div>
      <h2 class="section-title">Sade, şeffaf<br/><em style={{ color: "var(--gold-light)", fontStyle: "italic" }}>tek seferlik fiyatlar</em></h2>

      <div class="pricing-grid">
  {plans.map((plan) => (
            <div className={`plan${plan.featured ? " featured" : ""}`} key={plan.name}>
              {plan.badge && <div className="plan-badge">{plan.badge}</div>}
              <div className="plan-name">{plan.name}</div>
              <div className="plan-price">
              <span style={{textDecoration: "line-through",  color: "gray", fontSize:"20px", fontWeight:"bold"}}>{plan.oldprice}</span>
              <span style={{marginLeft:"8px", fontSize:"20px"}}>{plan.price} <span>/ {plan.qty}</span></span>

              </div>
              <div className="plan-unit">{plan.unit}</div>
              <ul className="plan-features">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <button
                className={`plan-btn ${plan.featured ? "primary" : "secondary"}`}
                onClick={() => onBuy(plan)}
              >
                {plan.name} Sipariş Et →
              </button>
            </div>
          ))}

      </div>
    </div>
  </section>
  );
}