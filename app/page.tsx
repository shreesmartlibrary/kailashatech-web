import EnquiryForm from '../components/EnquiryForm';

export default function HomePage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '14px 24px' }}>
        <div style={{ maxWidth: '1040px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <img src="/icon-192.png" alt="KailashaTech" style={{ width: '40px', height: '40px', borderRadius: '10px', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: '18px', color: '#0f172a' }}>KailashaTech</div>
              <div style={{ fontSize: '12px', color: '#64748b' }}>Practical SaaS &amp; Community Platforms</div>
            </div>
          </div>
          <a
            href="https://library.kailashatech.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: '#4f46e5', color: '#ffffff', textDecoration: 'none', fontSize: '13px', fontWeight: 600, padding: '9px 16px', borderRadius: '10px' }}
          >
            Launch Library App &rarr;
          </a>
        </div>
      </header>

      {/* Hero */}
      <main style={{ flex: 1, maxWidth: '1040px', width: '100%', margin: '0 auto', padding: '48px 24px', boxSizing: 'border-box' }}>
        <section style={{ background: 'linear-gradient(135deg, #312e81 0%, #4f46e5 100%)', color: '#ffffff', borderRadius: '24px', padding: '44px 32px', marginBottom: '40px' }}>
          <span style={{ display: 'inline-block', background: 'rgba(255,255,255,0.16)', fontSize: '12px', fontWeight: 600, padding: '5px 12px', borderRadius: '999px', marginBottom: '14px' }}>
            Built in India &bull; Cloud SaaS &amp; Mobile PWAs
          </span>
          <h1 style={{ fontSize: '34px', lineHeight: 1.2, margin: '0 0 14px 0', fontWeight: 800 }}>
            Digital Infrastructure for Indian Study Libraries &amp; Communities
          </h1>
          <p style={{ fontSize: '16px', lineHeight: 1.6, color: '#e0e7ff', maxWidth: '680px', margin: '0 0 24px 0' }}>
            KailashaTech builds lightweight, mobile-first software solutions with automated seat management, GPS geo-fenced attendance, Book Bank tracking, UPI fee management, and community portals.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            <a
              href="https://library.kailashatech.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ background: '#ffffff', color: '#312e81', textDecoration: 'none', fontWeight: 700, fontSize: '14px', padding: '12px 20px', borderRadius: '12px' }}
            >
              Open KailashaTech Library &rarr;
            </a>
            <a
              href="#contact"
              style={{ background: 'rgba(255,255,255,0.14)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.35)', textDecoration: 'none', fontWeight: 600, fontSize: '14px', padding: '12px 20px', borderRadius: '12px' }}
            >
              Send Enquiry
            </a>
          </div>
        </section>

        {/* Products */}
        <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Our Software Solutions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '40px' }}>
          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#4f46e5', textTransform: 'uppercase', marginBottom: '6px' }}>Flagship SaaS &bull; Live</div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 8px 0' }}>KailashaTech Library (KailashaLib)</h3>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.55, margin: '0 0 16px 0' }}>
              Multi-tenant study hall &amp; reading room platform with shift-wise seat maps, lockers, Book Bank, 30–40m geo-fenced check-ins, Aadhaar KYC, UPI verification, and student mobile PWA.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
              <a
                href="https://library.kailashatech.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ background: '#4f46e5', color: '#ffffff', textDecoration: 'none', fontWeight: 600, fontSize: '13px', padding: '8px 14px', borderRadius: '8px' }}
              >
                Open Web App &rarr;
              </a>
              <span style={{ fontSize: '12px', color: '#059669', fontWeight: 600 }}>
                Android App (KailashaLib) &bull; Play Store Testing
              </span>
            </div>
          </div>

          <div style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#059669', textTransform: 'uppercase', marginBottom: '6px' }}>Community Suite</div>
            <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 8px 0' }}>AgraSetu Community App</h3>
            <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.55, margin: '0 0 16px 0' }}>
              Dedicated community directory, family tree, matrimony, events, and member verification PWA built for regional samaj organizations.
            </p>
            <span style={{ color: '#64748b', fontSize: '13px', fontWeight: 600 }}>Private Community Deployment</span>
          </div>
        </div>

        {/* Contact & Enquiry */}
        <section id="contact" style={{ background: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '18px', padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 8px 0' }}>Contact &amp; Enquiry</h2>
          <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.6, margin: '0 0 12px 0' }}>
            <strong>Address:</strong> Plot no 548, Nitikhand 1, Indirapuram, Ghaziabad, UP 201301
            <br />
            <strong>Mobile:</strong> 7838811120 &bull; <strong>Email:</strong> kailashatech01@gmail.com
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px', marginBottom: '8px' }}>
            <a href="https://library.kailashatech.com/privacy" style={{ color: '#4f46e5', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="https://library.kailashatech.com/terms" style={{ color: '#4f46e5', textDecoration: 'none' }}>Terms &amp; Conditions</a>
            <a href="https://library.kailashatech.com/refund" style={{ color: '#4f46e5', textDecoration: 'none' }}>Refund Policy</a>
          </div>
          <EnquiryForm />
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '20px', fontSize: '12px', color: '#64748b', borderTop: '1px solid #e2e8f0', background: '#ffffff' }}>
        &copy; 2026 KailashaTech. All rights reserved.
      </footer>
    </div>
  );
}
