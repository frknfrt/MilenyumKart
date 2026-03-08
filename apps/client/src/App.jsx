import { useState,useEffect  } from "react"
import {useNavigate,Route,Routes} from "react-router-dom"
import HowItWorks from "./components/HowItWorks";
import Pricing from "./components/Pricing";
import PaymentModal from "./components/PaymentModal";
import PaymentPage from "./components/PaymentPage";
import "./App.css";

export default function App() {
const navigate = useNavigate();

  const [paymentOpen, setPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

         <Routes>
         <Route path="/" element={<App />} />
          <Route path="/payment" element={<PaymentPage planName={selectedPlan} onSuccess={(refId) => console.log(refId)} />} />
        </Routes>


  useEffect(() => {
    const video = document.getElementById("heroVideo");

    if (video) {
      video.muted = true;

      video.play().catch(() => {
        document.body.addEventListener(
          "click",
          () => {
            video.play();
          },
          { once: true }
        );
      });
    }
  }, []);


  const handleBuy = (plan) => {
  setSelectedPlan(plan);
  navigate('/payment')};

const HomePage = () => (
 <div className="app">
<nav class="nav">
  <div class="nav-logo">
    <svg viewBox="0 0 320 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Doğuş Avrasya Bilişim Hizmetleri">
      <polygon points="14,22 38,22 52,34 38,46 14,46 28,34" fill="#F5A623"/>
      <polygon points="18,12 32,12 62,46 48,46" fill="#4DD9E8"/>
      <polygon points="48,12 62,12 32,46 18,46" fill="#4DD9E8"/>
      <polygon points="86,22 62,22 48,34 62,46 86,46 72,34" fill="#7ED321"/>

      <text x="98" y="32" font-family="'Outfit','Arial',sans-serif" font-weight="800" font-size="18" fill="#f0ece4" letter-spacing="0.5">DOĞUŞ AVRASYA</text>
      <text x="98" y="50" font-family="'Outfit','Arial',sans-serif" font-weight="400" font-size="11" fill="#8a8590" letter-spacing="0.3">Bilişim Hizmetleri</text>
    </svg>
  </div>
  <div class="nav-gp-badge">
    <div class="nav-gp-badge-dot">
      <span style={{background:"#4285F4"}}></span><span style={{background:"#EA4335"}}></span><span style={{background:"#FBBC05"}}></span><span style={{background:"#34A853"}}></span>
    </div>
    Premier Google Partner
  </div>
  <button class="nav-cta"  onClick={() =>  document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>Hemen Sipariş Ver →</button>
</nav>


<section class="hero">
  <div class="hero-bg">
    <div class="blob blob-1"></div><div class="blob blob-2"></div><div class="blob blob-3"></div>
    <div class="grid-overlay"></div>
  </div>
  <div class="hero-inner">

    {/* LEFT: TEXT */}
    <div class="hero-text">
      <div class="hero-badge">NFC + QR · Tek Kartta İkİ Teknolojİ</div>
      <h1 class="hero-title">Her Müşteriyi<br/><span class="accent">5 Yıldıza</span><br/>Dönüştür</h1>
      <p class="hero-sub">Müşteriniz telefonu kartınıza yaklaştırır ya da QR kodu tarar — saniyeler içinde Google yorumunu bırakır. Uygulama yok.</p>
      <div class="trust-strip">
        <div class="trust-item">NFC ve QR aynı kartta — iki yöntem birden</div>
        <div class="trust-item">1 Yıllık ferdi sigorta hediye</div>
        <div class="trust-item">Google profilinize özel programlanır</div>
        <div class="trust-item">Türkiye geneli ücretsiz kargo</div>
           <div class="trust-item" style={{color:"var(--gold-light)"}}>Premier Google Partner Sertifikalı Satıcı</div>
      </div>
      <div class="hero-actions">
        <button class="btn-primary" onClick={() =>  document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}>Kartını Sipariş Et</button>
        <button class="btn-ghost" onClick={ () =>   document.getElementById('how').scrollIntoView({behavior:'smooth'})}>Nasıl Çalışır?</button>
      </div>
    </div>

   {/* RIGHT: CARD VISUAL */}
    <div class="hero-visual">
      <div class="card-scene">
        <div class="card-glow"></div>
        <div class="card-float">

          {/* Shadow / back card */}
          <div class="card-back"></div>

          {/* Main NFC Card */}
          <div class="nfc-card">

            {/* Corner dots */}
            <div class="c-dot c-tl"></div>
            <div class="c-dot c-tr"></div>
            <div class="c-dot c-bl"></div>
            <div class="c-dot c-br"></div>

            {/* Google logo */}
            <div class="card-top">
              <span class="g-letter g-B">G</span><span class="g-letter g-R1">o</span><span class="g-letter g-Y">o</span><span class="g-letter g-G2">g</span><span class="g-letter g-L">l</span><span class="g-letter g-E">e</span>
              <span class="g-apo">'</span><span class="g-da">da</span>
            </div>

            {/* Tagline */}
            <div class="card-tagline">bizi puanlayın!</div>

            {/* Stars */}
            <div class="card-stars-row">
              <span class="s">⭐</span><span class="s">⭐</span><span class="s">⭐</span><span class="s">⭐</span><span class="s">⭐</span>
            </div>

            {/* Body: NFC text + QR */}
            <div class="card-body">
              <div class="card-left">
                <div class="nfc-sym">
                  <div class="nfc-arc-wrap">
                    <span class="arc arc-s"></span><span class="arc arc-m"></span><span class="arc arc-l"></span>
                  </div>
                  <span class="nfc-label">NFC</span>
                </div>
                <div class="card-hint-text">
                  <strong>Telefonunuzu okutun</strong>
                  veya QR kodu okutun.
                </div>
              </div>

              {/* CSS QR */}
              <div class="qr-box"><div class="qr-grid-inner" id="qrDraw"></div></div>
            </div>

            {/* Google G icon */}
            <div class="card-g">G</div>
          </div>
        </div>
      </div>

      <div class="hero-video-wrap" id="videoWrap">
        <video class="hero-video" id="heroVideo"
          controls
          autoplay
          muted
          loop
          playsinline
          preload="metadata">
          <source src="/video/tanitim.mp4" type="video/mp4"/>
        </video>
      </div>

    </div>
  </div>
</section>
{/*PRODUCT FEATURES STRIP */}
<div class="product-strip">
  <div class="psi">
    <div class="pf"><div class="pf-icon">📡</div><div class="pf-title">NFC Teknolojisi</div><div class="pf-desc">Telefonu kartınıza yaklaştırın, yorum sayfasına anında gidin. Uygulama gerekmez.</div></div>
    <div class="pf"><div class="pf-icon">📷</div><div class="pf-title">QR Kod — Aynı Kart</div><div class="pf-desc">NFC desteklemeyen telefonlar için QR kod da aynı kartta yer alır, hiçbir müşteri dışarıda kalmaz.</div></div>
   <div class="pf"><div class="pf-icon">⚡</div><div class="pf-title">Anında Aktif</div><div class="pf-desc">Kartınız Google profilinize programlanmış olarak elinize ulaşır, ekstra kurulum yok.</div></div>
   <div class="pf"><div class="pf-icon">❤️‍🩹</div><div class="pf-title">Ferdi Sigorta Hediye</div><div class="pf-desc">Müşterilerimize 1 yıllık ferdi sigorta hediyemizdir.</div></div>

  </div>
</div>

      <HowItWorks />


      <section class="gp-section">
        <div class="gp-inner">


          <div class="gp-text">
            <div class="gp-eyebrow">Neden Bize Güvenin</div>
            <h2 class="gp-title">Türkiye'nin<br/><em style={{color:"var(--gold-light);font-style:italic"}}>Premier Google Partner</em>'ı</h2>
            <p class="gp-sub">
              Doğuş Avrasya Bilişim olarak Google tarafından <strong style={{color:"var(--text)"}}>Premier Google Partner</strong> statüsüyle sertifikalandırıldık. Bu unvan; Google AdWords uzmanlığımızı, müşteri portföyümüzü büyütme kapasitemizi ve reklam kampanyalarındaki kanıtlanmış başarımızı belgeler.
            </p>
            <p class="gp-sub" style={{marginTop:"-.5rem"}}>
              Milenyum Kartlarınız bu deneyim ve güvenilirliğin ürünüdür — Google ekosistemini en derin bilen ekip tarafından hazırlanır ve programlanır.
            </p>
            <p class="gp-sub">
            MilenyumKart sayesinde işletmeniz müşterilerinden güvenli, hızlı ve profesyonel şekilde değerlendirme toplayarak dijital itibarını güçlendirir
            </p>
            <div class="gp-pills">
              <div class="gp-pill"><span class="gp-pill-dot blue"></span>Google Sertifikalı</div>
              <div class="gp-pill"><span class="gp-pill-dot red"></span>Premier Statüsü</div>
              <div class="gp-pill"><span class="gp-pill-dot gold"></span>Şubat 2027 Geçerli</div>
            </div>
          </div>


          <div class="gp-cert-wrap">
            <div class="gp-cert-glow"></div>
            <div class="gp-cert">
{/*               <!-- Google Partners header --> */}
              <div class="gp-cert-header">
                <div class="gp-cert-logo">
                  <span class="gc-B">G</span><span class="gc-R">o</span><span class="gc-Y">o</span><span class="gc-G">g</span><span class="gc-L">l</span><span class="gc-E">e</span>
                </div>
                <div class="gp-cert-logo-suffix">Partners</div>
              </div>
{/*               <!-- Company name --> */}
              <div class="gp-cert-company">Doğuş Avrasya Bilişim</div>
{/*               <!-- Tagline --> */}
              <div class="gp-cert-tagline">Şubat 2026'da Premier Google Partner olmaya hak kazanmıştır.</div>
{/*               <!-- Body text --> */}
              <div class="gp-cert-body-text">
                Google AdWords sertifikaları aldığı, kayda değer bir AdWords yatırımını<br/>
                başarılı şekilde yönettiği, müşteri portföyünü koruyup büyüttüğü ve<br/>
                müşterileri adına İnternet'te reklam kampanyaları oluşturduğu için
              </div>
{/*               <!-- Bottom: seal + badge --> */}
              <div class="gp-cert-bottom">
                <div class="gp-cert-seal">
                  <div class="gp-cert-seal-g">G</div>
                  <div>GOOGLE</div>
                  <div>PARTNERS</div>
                  <div>PREMIER</div>
                  <div>AGENCY</div>
                </div>
                <div class="gp-badge-box">
                  <div class="gp-badge-premier">PREMIER</div>
                  <div class="gp-badge-text">
                    <div class="gp-badge-google">
                      <span style={{color:"#4285F4"}}>G</span><span style={{color:"#EA4335"}}>o</span><span style={{color:"#FBBC05"}}>o</span><span style={{color:"#4285F4"}}>g</span><span style={{color:"#34A853"}}>l</span><span style={{color:"#EA4335"}}>e</span>
                    </div>
                    <div class="gp-badge-partner">Partner</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      <Pricing onBuy={handleBuy} />

<footer>
  <p>© 2026 MilenyumKart · Güvenli ödemeler <a href="https://www.iyzico.com/">iyzico</a> tarafından · Türkiye'de ❤️ ile yapıldı</p>
</footer>




      {paymentOpen && (
        <PaymentModal plan={selectedPlan} onClose={() => setPaymentOpen(false)} />
      )}
    </div>

)

  return (
<Routes>
      {/* Ana sayfa yolu */}
      <Route path="/" element={<HomePage />} />

      {/* Ödeme sayfası yolu */}
      <Route path="/payment" element={
        <PaymentPage
          planName={selectedPlan}
          onSuccess={(refId) => console.log(refId)}
        />
      } />
    </Routes>
  );
}