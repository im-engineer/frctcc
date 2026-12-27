import {
  Check,
  CreditCard,
  Download,
  FileText,
  HandHeart,
  IdCard,
  Lock,
  MessageCircle,
  QrCode,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { type T } from './data'
import { type HelpMockupType } from './helpData'

export function HelpMockup({
  type,
  t,
  screenshotUrl,
}: {
  type: HelpMockupType
  t: T
  screenshotUrl?: string
}) {
  if (screenshotUrl) {
    return (
      <figure className="help-mockup-frame">
        <img src={screenshotUrl} alt={t('ऐप स्क्रीनशॉट उदाहरण', 'Application screenshot')} className="help-screenshot-img" />
        <figcaption>{t('एडमिन द्वारा जोड़ा गया स्क्रीनशॉट', 'Screenshot added by Admin')}</figcaption>
      </figure>
    )
  }

  return (
    <div className="help-mockup-frame" role="img" aria-label={t('स्क्रीन उदाहरण', 'Screen illustration')}>
      <div className="help-mockup-bar">
        <span />
        <span />
        <span />
        <small>FRCT · {t('स्क्रीन झलक', 'Interface preview')}</small>
      </div>

      {type === 'registration' && (
        <div className="help-mockup-body">
          <div className="hm-steps">
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <span key={n} className={n <= 5 ? 'done' : ''}>
                {n < 5 ? <Check size={12} /> : n}
              </span>
            ))}
          </div>
          <div className="hm-row">
            <div className="hm-box">
              <strong>{t('पहचान दस्तावेज़ चुनें', 'Identity document')}</strong>
              <small>Voter ID / Driving licence</small>
            </div>
            <div className="hm-box">
              <strong>{t('योजना चुनें', 'Select plan')}</strong>
              <small>{t('वार्षिक ₹350 • आजीवन ₹3,100', 'Annual ₹350 • Lifetime ₹3,100')}</small>
            </div>
          </div>
          <div className="hm-cta-row">
            <span className="hm-pill">{t('आगे बढ़ें →', 'Continue →')}</span>
          </div>
        </div>
      )}

      {type === 'login' && (
        <div className="help-mockup-body">
          <div className="hm-box">
            <Lock size={15} />
            <strong>{t('रजिस्टर्ड मोबाइल नंबर', 'Registered mobile number')}</strong>
            <small>98••••••••</small>
          </div>
          <div className="hm-row">
            <span className="hm-chip">{t('OTP से लॉगिन (000000)', 'Use OTP (000000)')}</span>
            <span className="hm-pill">{t('डेमो खोलें →', 'Open demo →')}</span>
          </div>
        </div>
      )}

      {type === 'profile' && (
        <div className="help-mockup-body">
          <div className="hm-profile">
            <span className="hm-avatar">
              <UserRound size={18} />
            </span>
            <div>
              <strong>Anjali Verma · FRCT-1042</strong>
              <small>{t('रामपुर, प्रयागराज, सोराँव', 'Rampur, Prayagraj, Soraon')}</small>
            </div>
          </div>
          <div className="hm-cta-row">
            <span className="hm-pill">{t('प्रोफ़ाइल बदलें', 'Edit profile')}</span>
            <span className="hm-chip">{t('सहेजें', 'Save')}</span>
          </div>
        </div>
      )}

      {type === 'card' && (
        <div className="help-mockup-body">
          <div className="hm-id-card">
            <div>
              <small>Fast Relief Charitable Trust</small>
              <strong>Anjali Verma</strong>
              <span>FRCT-1042 · {t('सक्रिय', 'Active')}</span>
            </div>
            <QrCode size={36} />
          </div>
          <div className="hm-cta-row">
            <span className="hm-pill">
              <IdCard size={14} /> {t('कार्ड डाउनलोड करें', 'Download card')}
            </span>
          </div>
        </div>
      )}

      {(type === 'payment' || type === 'donation') && (
        <div className="help-mockup-body">
          <div className="hm-box">
            <CreditCard size={15} />
            <strong>{type === 'donation' ? '₹500' : '₹350'}</strong>
            <small>{t('कुल डेमो भुगतान', 'Total demo payment')}</small>
          </div>
          <div className="hm-chips">
            {['UPI', 'Google Pay', 'PhonePe', 'Card'].map((m, i) => (
              <span key={m} className={i === 0 ? 'hm-chip active' : 'hm-chip'}>
                {m}
              </span>
            ))}
          </div>
          <div className="hm-cta-row">
            <span className="hm-pill green">{t('डेमो भुगतान करें', 'Simulate payment')}</span>
          </div>
        </div>
      )}

      {(type === 'receipt' || type === 'history') && (
        <div className="help-mockup-body">
          <div className="hm-table-row">
            <span>TX-26081</span>
            <span>₹350</span>
            <span className="hm-badge">{t('सफल', 'Successful')}</span>
            <span className="hm-link">
              <Download size={13} /> {t('रसीद', 'Receipt')}
            </span>
          </div>
          <div className="hm-table-row">
            <span>TX-26082</span>
            <span>₹1,200</span>
            <span className="hm-badge">{t('सफल', 'Successful')}</span>
            <span className="hm-link">
              <Download size={13} /> {t('रसीद', 'Receipt')}
            </span>
          </div>
        </div>
      )}

      {(type === 'marriage' || type === 'death' || type === 'apply') && (
        <div className="help-mockup-body">
          <div className="hm-box">
            <HandHeart size={15} />
            <strong>
              {type === 'marriage'
                ? t('विवाह सहायता (अधिकतम ₹25,000)', 'Marriage assistance (max ₹25,000)')
                : type === 'death'
                  ? t('मृत्यु सहायता (अधिकतम ₹25,000)', 'Bereavement assistance (max ₹25,000)')
                  : t('सहायता आवेदन (#apply)', 'Assistance Application (#apply)')}
            </strong>
            <small>{t('राशि + सहायक दस्तावेज़ (5 MB तक)', 'Amount + Supporting document (max 5 MB)')}</small>
          </div>
          <div className="hm-cta-row">
            <span className="hm-chip">{t('मसौदा सहेजें', 'Save as draft')}</span>
            <span className="hm-pill green">{t('आवेदन जमा करें', 'Submit application')}</span>
          </div>
        </div>
      )}

      {type === 'applications' && (
        <div className="help-mockup-body">
          <div className="hm-timeline">
            {[
              t('आवेदन जमा', 'Submitted'),
              t('दस्तावेज़ जाँच', 'Doc check'),
              t('समिति समीक्षा', 'Review'),
              t('मंज़ूर / भुगतान', 'Approved / Paid'),
            ].map((s, i) => (
              <span key={s} className={i < 3 ? 'done' : ''}>
                {i < 3 ? '✓ ' : ''}
                {s}
              </span>
            ))}
          </div>
          <div className="hm-cta-row">
            <span className="hm-link">
              <FileText size={13} /> {t('विवरण देखें (SA-081)', 'View details (SA-081)')}
            </span>
          </div>
        </div>
      )}

      {type === 'rules' && (
        <div className="help-mockup-body">
          <div className="hm-row">
            <div className="hm-box">
              <ShieldCheck size={15} />
              <strong>{t('सदस्यता नियम', 'Membership rules')}</strong>
              <small>#membership</small>
            </div>
            <div className="hm-box">
              <FileText size={15} />
              <strong>{t('योजना पात्रता', 'Scheme eligibility')}</strong>
              <small>#schemes · #terms</small>
            </div>
          </div>
        </div>
      )}

      {type === 'support' && (
        <div className="help-mockup-body">
          <div className="hm-table-row">
            <span>TKT-101</span>
            <span className="hm-badge">{t('हल हुआ', 'Resolved')}</span>
            <span className="hm-link">
              <MessageCircle size={13} /> WhatsApp
            </span>
          </div>
          <div className="hm-box">
            <strong>{t('एडमिन जवाब:', 'Admin reply:')}</strong>
            <small>{t('मेरी सदस्यता (#member/membership) से कार्ड डाउनलोड करें।', 'Download card from #member/membership.')}</small>
          </div>
        </div>
      )}

      {type === 'admin' && (
        <div className="help-mockup-body">
          <div className="hm-row">
            <span className="hm-pill green">{t('मंज़ूर करें', 'Approve')}</span>
            <span className="hm-chip">{t('CSV एक्सपोर्ट', 'Export CSV')}</span>
            <span className="hm-chip">{t('प्रिंट / PDF', 'Print / PDF')}</span>
          </div>
        </div>
      )}
    </div>
  )
}
