import { useEffect, useState } from 'react';
import { ABOUT_CONFIG } from '../data/aboutConfig';

type AboutView = 'about' | 'support' | 'contact';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  if (!isOpen) return null;
  return <AboutModalInner onClose={onClose} />;
}

function AboutModalInner({ onClose }: { onClose: () => void }) {
  const [view, setView] = useState<AboutView>('about');
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const handleCopyUpi = () => {
    void navigator.clipboard?.writeText(ABOUT_CONFIG.upiId).then(() => {
      setCopiedUpi(true);
      window.setTimeout(() => setCopiedUpi(false), 2000);
    });
  };

  return (
    <div
      id="about-modal-backdrop"
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        id="about-modal"
        className="modal-sheet about-modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="about-modal-title"
      >
        <div className="modal-grabber" aria-hidden="true" />

        <div className="modal-header">
          <div className="about-header-left">
            {view !== 'about' && (
              <button
                id="about-back-btn"
                type="button"
                className="about-back-btn"
                onClick={() => setView('about')}
                aria-label="Back to About"
              >
                ←
              </button>
            )}
            <h2 id="about-modal-title" className="modal-title">
              {view === 'about' && `About ${ABOUT_CONFIG.appName}`}
              {view === 'support' && 'Support My Work'}
              {view === 'contact' && 'Contact Me'}
            </h2>
          </div>
          <button
            id="about-close-btn"
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close about dialog"
          >
            ×
          </button>
        </div>

        <div className="about-body">
          {view === 'about' && (
            <>
              <div className="about-intro-card">
                <p className="about-brand-line">
                  Crafted by <strong>{ABOUT_CONFIG.brandName}</strong>
                </p>
                <p className="about-description">{ABOUT_CONFIG.tagline}</p>
              </div>

              <div className="about-action-row">
                <a
                  id="about-visit-website"
                  className="about-btn secondary-btn"
                  href={ABOUT_CONFIG.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span aria-hidden="true">🌐</span> Visit Website
                </a>
                <button
                  id="about-support-btn"
                  type="button"
                  className="about-btn primary-btn"
                  onClick={() => setView('support')}
                >
                  <span aria-hidden="true">💛</span> Support My Work
                </button>
              </div>

              <button
                id="about-contact-btn"
                type="button"
                className="about-btn wide-btn"
                onClick={() => setView('contact')}
              >
                <span aria-hidden="true">✉️</span> Contact Me
              </button>

              <div className="about-policies">
                <section className="policy-card">
                  <h3 className="policy-title">Privacy Policy</h3>
                  <p className="policy-text">
                    No personal data is tracked, collected, or sold. There are no user
                    accounts, no analytics, no third-party ad trackers, and all calculations
                    run right on your device.
                  </p>
                </section>

                <section className="policy-card">
                  <h3 className="policy-title">Terms of Use</h3>
                  <p className="policy-text">
                    This app is provided &ldquo;as is&rdquo; without warranties of any kind.
                    All preferences, recent conversions, and streak data are stored locally
                    in your browser&rsquo;s storage. Reference currency rates are offline
                    approximations only.
                  </p>
                </section>

                <section className="policy-card">
                  <h3 className="policy-title">Refund Policy</h3>
                  <p className="policy-text">
                    This app is free — tips are purely voluntary gifts to support
                    independent work, and no product or paid service is sold. If an
                    accidental incorrect amount was sent, please reach out ASAP and we
                    will gladly sort it out, so don&rsquo;t worry.
                  </p>
                </section>
              </div>
            </>
          )}

          {view === 'support' && (
            <div className="support-view">
              <div className="about-intro-card">
                <p className="about-description">
                  Most people won&rsquo;t even open this section — so truly, thank you for
                  using <strong>{ABOUT_CONFIG.appName}</strong>! Keeping these apps free,
                  ad-free, and private takes time and care. Any tip, big or small, is a
                  massive help and keeps new tools coming.
                </p>
              </div>

              <div className="upi-card">
                {ABOUT_CONFIG.upiQrImageUrl ? (
                  <img
                    src={ABOUT_CONFIG.upiQrImageUrl}
                    alt="UPI QR Code"
                    className="upi-qr-img"
                  />
                ) : (
                  <div className="upi-qr-placeholder" aria-label="UPI QR Code placeholder">
                    <span className="qr-placeholder-icon" aria-hidden="true">
                      ▣
                    </span>
                    <span className="qr-placeholder-label">UPI QR Code</span>
                    <span className="qr-placeholder-sub">Placeholder — coming soon</span>
                  </div>
                )}

                <div className="upi-id-row">
                  <span className="upi-id-text">{ABOUT_CONFIG.upiId}</span>
                  <button
                    id="copy-upi-btn"
                    type="button"
                    className="mini-pill"
                    onClick={handleCopyUpi}
                  >
                    {copiedUpi ? 'Copied ✓' : 'Copy'}
                  </button>
                </div>
              </div>

              <a
                id="bmac-btn"
                className="about-btn wide-btn primary-btn"
                href={ABOUT_CONFIG.buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span aria-hidden="true">☕</span> Buy Me a Coffee
              </a>
            </div>
          )}

          {view === 'contact' && (
            <div className="contact-view">
              <div className="about-intro-card">
                <p className="about-description">
                  Have a suggestion, review, or bug report — or just want to say hello?
                  Feel free to reach out anytime using any of the options below.
                </p>
              </div>

              <div className="contact-card-list">
                <a className="contact-item" href={`mailto:${ABOUT_CONFIG.email}`}>
                  <span className="contact-item-emoji" aria-hidden="true">
                    ✉️
                  </span>
                  <div className="contact-item-text">
                    <span className="contact-item-label">Email</span>
                    <span className="contact-item-value">{ABOUT_CONFIG.email}</span>
                  </div>
                </a>

                <a
                  className="contact-item"
                  href={`tel:${ABOUT_CONFIG.phone.replace(/\s+/g, '')}`}
                >
                  <span className="contact-item-emoji" aria-hidden="true">
                    📱
                  </span>
                  <div className="contact-item-text">
                    <span className="contact-item-label">Mobile</span>
                    <span className="contact-item-value">{ABOUT_CONFIG.phone}</span>
                  </div>
                </a>
              </div>

              <div className="social-section">
                <h3 className="policy-title">Find me on</h3>
                <div className="social-grid">
                  {ABOUT_CONFIG.socials.map((social) => (
                    <a
                      key={social.id}
                      id={`social-${social.id}`}
                      className="social-pill"
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span aria-hidden="true">{social.emoji}</span>
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
