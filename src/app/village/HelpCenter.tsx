import { useState, type FormEvent } from 'react'
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronRight,
  CircleCheck,
  CircleHelp,
  ClipboardList,
  CreditCard,
  Download,
  Edit3,
  Flower2,
  Headphones,
  HeartHandshake,
  IdCard,
  LogIn,
  Mail,
  MessageCircle,
  Phone,
  PlayCircle,
  Plus,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserPlus,
  UserRound,
  Video,
  Wallet,
} from 'lucide-react'
import { dateLabel, day, type Go, type T } from './data'
import {
  adminModuleGuides,
  faqCategories,
  getContextualHelp,
  initialHelpTutorials,
  textOf,
  type HelpFaq,
  type HelpGuide,
  type HelpMockupType,
  type HelpTutorial,
  type SupportTicket,
} from './helpData'
import { HelpMockup } from './HelpMockups'
import { Empty, Field, Heading, Modal } from './ui'

const iconMap: Record<string, typeof UserPlus> = {
  UserPlus,
  LogIn,
  UserRound,
  IdCard,
  CreditCard,
  Download,
  HeartHandshake,
  Flower2,
  CalendarDays,
  ClipboardList,
  Activity,
  ShieldCheck,
  Wallet,
  Headphones,
}

type HelpCenterProps = {
  go: Go
  t: T
  lang: string
  subRoute?: string
  inPortal?: boolean
  guides: HelpGuide[]
  faqs: HelpFaq[]
  notices: { title: string; text: string; date: string }[]
  tickets: SupportTicket[]
  onAddTicket: (ticket: Omit<SupportTicket, 'id' | 'date' | 'status'>) => SupportTicket
  onOpenWhatsApp: () => void
}

export function HelpCenter({
  go,
  t,
  lang,
  subRoute = '',
  inPortal = false,
  guides,
  faqs,
  notices,
  tickets,
  onAddTicket,
  onOpenWhatsApp,
}: HelpCenterProps) {
  const [query, setQuery] = useState('')
  const [faqCat, setFaqCat] = useState('')
  const [activeTutorialId, setActiveTutorialId] = useState(initialHelpTutorials[0].id)
  const [tutorialSteps, setTutorialSteps] = useState<Record<string, number>>({})
  const [completedTutorials, setCompletedTutorials] = useState<Record<string, boolean>>({})
  const [createdTicket, setCreatedTicket] = useState<SupportTicket | null>(null)
  const [ticketFilter, setTicketFilter] = useState('')

  const baseHash = inPortal ? 'member/help' : 'help'
  const goHelp = (sub = '') => go(sub ? `${baseHash}/${sub}` : baseHash)

  const parts = subRoute.split('/').filter(Boolean)
  const mode = parts[0] || 'home'
  const detailId = parts[1] || ''

  const publishedGuides = [...guides]
    .filter((g) => g.published)
    .sort((a, b) => a.order - b.order)
  const publishedFaqs = [...faqs]
    .filter((f) => f.published)
    .sort((a, b) => a.order - b.order)

  const q = query.trim().toLowerCase()
  const filteredGuides = publishedGuides.filter(
    (g) =>
      !q ||
      g.title.hi.toLowerCase().includes(q) ||
      g.title.en.toLowerCase().includes(q) ||
      g.summary.hi.toLowerCase().includes(q) ||
      g.summary.en.toLowerCase().includes(q) ||
      g.steps.some(
        (s) =>
          s.title.hi.toLowerCase().includes(q) ||
          s.title.en.toLowerCase().includes(q) ||
          s.detail.hi.toLowerCase().includes(q) ||
          s.detail.en.toLowerCase().includes(q),
      ),
  )

  const filteredFaqs = publishedFaqs.filter(
    (f) =>
      (!faqCat || f.category === faqCat) &&
      (!q ||
        f.question.hi.toLowerCase().includes(q) ||
        f.question.en.toLowerCase().includes(q) ||
        f.answer.hi.toLowerCase().includes(q) ||
        f.answer.en.toLowerCase().includes(q)),
  )

  const activeGuide = mode === 'guide' ? publishedGuides.find((g) => g.id === detailId) || publishedGuides[0] : null
  const activeTutorial: HelpTutorial =
    initialHelpTutorials.find((x) => x.id === activeTutorialId) || initialHelpTutorials[0]
  const tutStepIdx = tutorialSteps[activeTutorial.id] ?? 0
  const tutStep = activeTutorial.steps[tutStepIdx] || activeTutorial.steps[0]

  function setStepFor(tutId: string, idx: number, total: number) {
    const clamped = Math.max(0, Math.min(total - 1, idx))
    setTutorialSteps((prev) => ({ ...prev, [tutId]: clamped }))
  }

  function submitTicket(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const created = onAddTicket({
      name: String(fd.get('name') || ''),
      mobile: String(fd.get('mobile') || ''),
      subject: String(fd.get('subject') || ''),
      message: String(fd.get('message') || ''),
    })
    setCreatedTicket(created)
    e.currentTarget.reset()
  }

  const breadcrumbs = (currentTitle?: string) => (
    <nav className="breadcrumbs" aria-label={t('ब्रेडक्रंब नेविगेशन', 'Breadcrumbs')}>
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault()
          go(inPortal ? 'member/overview' : 'home')
        }}
      >
        {inPortal ? t('डैशबोर्ड', 'Dashboard') : t('होम', 'Home')}
      </a>
      <ChevronRight size={15} />
      <a
        href={`#${baseHash}`}
        onClick={(e) => {
          e.preventDefault()
          goHelp('')
        }}
      >
        {t('सहायता केंद्र एवं उपयोगकर्ता गाइड', 'Help Center & User Guide')}
      </a>
      {currentTitle && (
        <>
          <ChevronRight size={15} />
          <span>{currentTitle}</span>
        </>
      )}
    </nav>
  )

  const subNav = (
    <div className="help-subnav" role="navigation" aria-label={t('सहायता केंद्र अनुभाग', 'Help Center sections')}>
      <button type="button" className={`vbtn ${mode === 'home' ? 'primary' : 'light'}`} onClick={() => goHelp('')}>
        <BookOpen size={17} />
        {t('सहायता होम', 'Help Home')}
      </button>
      <button type="button" className={`vbtn ${mode === 'tutorials' ? 'primary' : 'light'}`} onClick={() => goHelp('tutorials')}>
        <PlayCircle size={17} />
        {t('इंटरैक्टिव ट्यूटोरियल', 'Interactive Tutorials')}
      </button>
      <button type="button" className={`vbtn ${mode === 'faqs' ? 'primary' : 'light'}`} onClick={() => goHelp('faqs')}>
        <CircleHelp size={17} />
        {t('अक्सर पूछे जाने वाले सवाल (FAQ)', 'FAQs')}
      </button>
      <button type="button" className={`vbtn ${mode === 'support' ? 'primary' : 'light'}`} onClick={() => goHelp('support')}>
        <Headphones size={17} />
        {t('संपर्क और सहायता टिकट', 'Support & Tickets')}
      </button>
      <button type="button" className="vbtn light" onClick={() => go('admin/help')}>
        <ShieldCheck size={17} />
        {t('एडमिन गाइड', 'Admin Guide')}
      </button>
    </div>
  )

  if (mode === 'guide' && activeGuide) {
    const idx = publishedGuides.findIndex((g) => g.id === activeGuide.id)
    const prevGuide = idx > 0 ? publishedGuides[idx - 1] : null
    const nextGuide = idx >= 0 && idx < publishedGuides.length - 1 ? publishedGuides[idx + 1] : null
    const GuideIcon = iconMap[activeGuide.iconKey] || BookOpen
    const relatedFaqs = publishedFaqs.filter(
      (f) => f.relatedRoute === activeGuide.route || f.question.hi.includes(activeGuide.title.hi.slice(3, 8)),
    )

    return (
      <div className={inPortal ? 'help-portal-wrap' : ''}>
        {!inPortal && (
          <div className="page-lead">
            <div className="wrap">
              {breadcrumbs(textOf(activeGuide.title, t))}
              <div className="eyebrow mt-2">{t('चरण-दर-चरण मार्गदर्शिका', 'STEP-BY-STEP USER GUIDE')}</div>
              <h1>{textOf(activeGuide.title, t)}</h1>
              <p>{textOf(activeGuide.summary, t)}</p>
            </div>
          </div>
        )}

        <section className={inPortal ? '' : 'wrap public-section'}>
          {inPortal && <div className="mb-4">{breadcrumbs(textOf(activeGuide.title, t))}</div>}
          {subNav}

          <div className="help-detail-grid mt-6">
            <article className="surface help-guide-article">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="tile-icon">
                    <GuideIcon size={22} />
                  </span>
                  <div>
                    <div className="eyebrow">{t('सरल निर्देश', 'EASY INSTRUCTIONS')}</div>
                    <h2>{textOf(activeGuide.title, t)}</h2>
                  </div>
                </div>
                <button type="button" className="vbtn green" onClick={() => go(activeGuide.route)}>
                  {textOf(activeGuide.routeLabel, t)}
                  <ArrowRight size={17} />
                </button>
              </div>

              <p className="help-lead-copy">{textOf(activeGuide.summary, t)}</p>

              {activeGuide.note && (
                <div className="demo-note mt-4">
                  <ShieldCheck size={18} />
                  <span>{textOf(activeGuide.note, t)}</span>
                </div>
              )}

              <ol className="help-step-list mt-6">
                {activeGuide.steps.map((step, i) => (
                  <li key={i} className="help-step-item">
                    <span className="help-step-num">{i + 1}</span>
                    <div>
                      <h3>{textOf(step.title, t)}</h3>
                      <p>{textOf(step.detail, t)}</p>
                      {step.tip && (
                        <div className="help-tip">
                          <Sparkles size={15} />
                          <span>{textOf(step.tip, t)}</span>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              {activeGuide.videoUrl && (
                <div className="review-block mt-6">
                  <strong className="flex items-center gap-2">
                    <Video size={18} />
                    {t('वीडियो ट्यूटोरियल', 'Video Tutorial')}
                  </strong>
                  <p className="mt-2">
                    <a href={activeGuide.videoUrl} target="_blank" rel="noreferrer" className="vbtn text">
                      {t('वीडियो देखें', 'Watch tutorial video')}
                      <ArrowRight size={16} />
                    </a>
                  </p>
                </div>
              )}

              <div className="flex flex-wrap justify-between gap-3 mt-6 pt-4 border-t border-[#dfe6e5]">
                {prevGuide ? (
                  <button type="button" className="vbtn light" onClick={() => goHelp(`guide/${prevGuide.id}`)}>
                    <ArrowLeft size={16} />
                    {textOf(prevGuide.title, t)}
                  </button>
                ) : (
                  <button type="button" className="vbtn light" onClick={() => goHelp('')}>
                    <ArrowLeft size={16} />
                    {t('सभी गाइड देखें', 'All Guides')}
                  </button>
                )}
                {nextGuide && (
                  <button type="button" className="vbtn primary" onClick={() => goHelp(`guide/${nextGuide.id}`)}>
                    {textOf(nextGuide.title, t)}
                    <ArrowRight size={16} />
                  </button>
                )}
              </div>
            </article>

            <aside className="help-side-col">
              <div className="surface">
                <h3>{t('स्क्रीन उदाहरण (ऐसा दिखेगा)', 'Visual Interface Preview')}</h3>
                <p className="mb-3">{t('वेबसाइट पर यह स्क्रीन और बटन इस तरह दिखाई देते हैं:', 'How this screen and buttons appear in the portal:')}</p>
                <HelpMockup type={activeGuide.mockupType} t={t} screenshotUrl={activeGuide.screenshotUrl} />
                <button type="button" className="vbtn primary w-full mt-4" onClick={() => go(activeGuide.route)}>
                  {textOf(activeGuide.routeLabel, t)}
                  <ArrowRight size={16} />
                </button>
              </div>

              {relatedFaqs.length > 0 && (
                <div className="surface">
                  <h3>{t('संबंधित सवाल', 'Related Questions')}</h3>
                  {relatedFaqs.map((f) => (
                    <details key={f.id}>
                      <summary>{textOf(f.question, t)}</summary>
                      <p>{textOf(f.answer, t)}</p>
                    </details>
                  ))}
                </div>
              )}

              <div className="surface help-support-box">
                <h3>{t('अभी भी मदद चाहिए?', 'Still need help?')}</h3>
                <p>{t('हमारी सहायता टीम से WhatsApp या टिकट द्वारा जुड़ें।', 'Reach our team on WhatsApp or raise a support ticket.')}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <button type="button" className="vbtn green" onClick={onOpenWhatsApp}>
                    <MessageCircle size={17} />
                    WhatsApp
                  </button>
                  <button type="button" className="vbtn light" onClick={() => goHelp('support')}>
                    <Headphones size={17} />
                    {t('सहायता टिकट', 'Support Ticket')}
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className={inPortal ? 'help-portal-wrap' : ''}>
      {!inPortal && (
        <div className="page-lead help-hero-band">
          <div className="wrap">
            {breadcrumbs()}
            <div className="eyebrow mt-2">{t('सरल ग्राम सहायता पोर्टल', 'VILLAGE HELP CENTER & USER GUIDE')}</div>
            <h1>{t('सहायता केंद्र एवं उपयोगकर्ता गाइड', 'Help Center & User Guide')}</h1>
            <p className="help-welcome-lead">
              {t(
                'नमस्ते! यह गाइड हर गाँव निवासी के लिए सरल भाषा में बनाई गई है ताकि आप बिना किसी की मदद के रजिस्ट्रेशन, भुगतान, रसीद डाउनलोड, सहायता आवेदन और डैशबोर्ड का उपयोग कर सकें।',
                'Welcome! Written in simple language so every village resident can register, make payments, download receipts, submit assistance applications, and track status independently.',
              )}
            </p>
            <div className="help-search-wrap mt-5">
              <Search size={20} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t('सहायता खोजें', 'Search help center')}
                placeholder={t('आप क्या जानना चाहते हैं? (जैसे: रजिस्ट्रेशन, रसीद, मृत्यु सहायता, पासवर्ड...)', 'What would you like to know? (e.g., registration, receipt, login...)')}
              />
            </div>
          </div>
        </div>
      )}

      <section className={inPortal ? '' : 'wrap public-section'}>
        {inPortal && (
          <div className="surface mb-5">
            {breadcrumbs()}
            <h2 className="mt-2">{t('सहायता केंद्र एवं उपयोगकर्ता गाइड', 'Help Center & User Guide')}</h2>
            <p className="mt-1">
              {t(
                'सरल हिंदी और अंग्रेज़ी में पोर्टल की हर सुविधा की चरण-दर-चरण जानकारी।',
                'Step-by-step instructions for every feature in simple Hindi and English.',
              )}
            </p>
            <div className="help-search-wrap mt-4">
              <Search size={20} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={t('सहायता खोजें', 'Search help center')}
                placeholder={t('आप क्या जानना चाहते हैं?', 'What would you like to know?')}
              />
            </div>
          </div>
        )}

        {subNav}

        {/* Interactive Tutorials Section */}
        {(mode === 'tutorials' || mode === 'home') && (
          <section className="surface mt-6" aria-labelledby="tutorials-heading">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <div className="eyebrow">{t('करके सीखें', 'INTERACTIVE WALKTHROUGHS')}</div>
                <h2 id="tutorials-heading">{t('इंटरैक्टिव चरण-दर-चरण ट्यूटोरियल', 'Interactive Step-by-Step Tutorials')}</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {initialHelpTutorials.map((tut) => {
                  const done = completedTutorials[tut.id]
                  return (
                    <button
                      key={tut.id}
                      type="button"
                      className={`vbtn ${activeTutorial.id === tut.id ? 'primary' : 'light'}`}
                      onClick={() => setActiveTutorialId(tut.id)}
                    >
                      {done ? <CircleCheck size={16} /> : <PlayCircle size={16} />}
                      {textOf(tut.title, t)}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="help-tutorial-box">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div>
                  <h3>{textOf(activeTutorial.title, t)}</h3>
                  <p>{textOf(activeTutorial.description, t)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="pill">{textOf(activeTutorial.duration, t)}</span>
                  {completedTutorials[activeTutorial.id] && (
                    <span className="pill good">
                      <Check size={14} /> {t('पूर्ण हुआ', 'Completed')}
                    </span>
                  )}
                </div>
              </div>

              <div className="help-progress-bar" aria-label={t('ट्यूटोरियल प्रगति', 'Tutorial progress')}>
                <div
                  style={{
                    width: `${((tutStepIdx + 1) / activeTutorial.steps.length) * 100}%`,
                  }}
                />
              </div>
              <p className="mt-2 mb-4">
                <strong>
                  {t(`चरण ${tutStepIdx + 1} / ${activeTutorial.steps.length}`, `Step ${tutStepIdx + 1} of ${activeTutorial.steps.length}`)}
                </strong>
              </p>

              <div className="help-tut-grid">
                <div className="review-block">
                  <h3>{textOf(tutStep.title, t)}</h3>
                  <p className="mt-2 help-lead-copy">{textOf(tutStep.instruction, t)}</p>
                  <div className="help-tip mt-3">
                    <Sparkles size={15} />
                    <span>{textOf(tutStep.hint, t)}</span>
                  </div>
                  {tutStep.actionRoute && tutStep.actionLabel && (
                    <button
                      type="button"
                      className="vbtn green mt-4"
                      onClick={() => go(tutStep.actionRoute!)}
                    >
                      {textOf(tutStep.actionLabel, t)}
                      <ArrowRight size={16} />
                    </button>
                  )}
                </div>
                <div>
                  <HelpMockup type={tutStep.mockupType} t={t} />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-[#dfe6e5]">
                <button
                  type="button"
                  className="vbtn light"
                  disabled={tutStepIdx === 0}
                  onClick={() => setStepFor(activeTutorial.id, tutStepIdx - 1, activeTutorial.steps.length)}
                >
                  <ArrowLeft size={16} />
                  {t('पिछला चरण', 'Previous')}
                </button>
                <div className="flex flex-wrap gap-2">
                  {activeTutorial.steps.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={t(`चरण ${i + 1}`, `Step ${i + 1}`)}
                      className={`help-dot ${i === tutStepIdx ? 'active' : i < tutStepIdx ? 'done' : ''}`}
                      onClick={() => setStepFor(activeTutorial.id, i, activeTutorial.steps.length)}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
                {tutStepIdx < activeTutorial.steps.length - 1 ? (
                  <button
                    type="button"
                    className="vbtn primary"
                    onClick={() => setStepFor(activeTutorial.id, tutStepIdx + 1, activeTutorial.steps.length)}
                  >
                    {t('अगला चरण', 'Next')}
                    <ArrowRight size={16} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="vbtn green"
                    onClick={() => setCompletedTutorials((prev) => ({ ...prev, [activeTutorial.id]: true }))}
                  >
                    <CircleCheck size={16} />
                    {t('ट्यूटोरियल पूरा चिह्नित करें', 'Mark Tutorial Complete')}
                  </button>
                )}
              </div>
            </div>
          </section>
        )}

        {/* 14 Category Cards (Home view) */}
        {mode === 'home' && (
          <>
            <div className="mt-8">
              <Heading
                eyebrow={t('सभी उपयोगकर्ता गाइड', 'STEP-BY-STEP GUIDES')}
                title={t('विषय चुनें और आसान निर्देश पढ़ें', 'Choose a Topic for Step-by-Step Instructions')}
                description={t(
                  'नीचे दिए गए किसी भी कार्ड पर क्लिक करके पूरी प्रक्रिया हिंदी और अंग्रेज़ी में पढ़ें।',
                  'Click any card below to open its full illustrated guide and direct portal link.',
                )}
              />
              {filteredGuides.length ? (
                <div className="public-grid three">
                  {filteredGuides.map((guide) => {
                    const I = iconMap[guide.iconKey] || BookOpen
                    return (
                      <article className="surface help-cat-card" key={guide.id}>
                        <span className="tile-icon">
                          <I size={22} />
                        </span>
                        <h3>{textOf(guide.title, t)}</h3>
                        <p>{textOf(guide.summary, t)}</p>
                        <div className="help-card-actions">
                          <button
                            type="button"
                            className="vbtn text"
                            onClick={() => goHelp(`guide/${guide.id}`)}
                          >
                            {t('गाइड पढ़ें', 'Read Guide')}
                            <ArrowRight size={16} />
                          </button>
                          <button
                            type="button"
                            className="vbtn light"
                            onClick={() => go(guide.route)}
                          >
                            {t('पेज खोलें', 'Open Page')}
                          </button>
                        </div>
                      </article>
                    )
                  })}
                </div>
              ) : (
                <Empty t={t} search />
              )}
            </div>

            {/* Important Announcements */}
            <div className="mt-8">
              <Heading
                eyebrow={t('महत्वपूर्ण सूचनाएँ', 'IMPORTANT ANNOUNCEMENTS')}
                title={t('ताज़ा घोषणाएँ और निर्देश', 'Latest Notices & Updates')}
              />
              <div className="public-grid three">
                {notices.map((n, i) => (
                  <article className="surface" key={i}>
                    <span className="tile-icon gold">
                      <Bell size={20} />
                    </span>
                    <p className="mt-2">{dateLabel(n.date, lang)}</p>
                    <h3>{n.title.split(' / ')[lang === 'hi' ? 0 : 1] || n.title}</h3>
                    <p>{n.text.split(' / ')[lang === 'hi' ? 0 : 1] || n.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Searchable FAQs Section */}
        {(mode === 'home' || mode === 'faqs') && (
          <section className="surface mt-8" aria-labelledby="faq-heading">
            <Heading
              eyebrow={t('अक्सर पूछे जाने वाले सवाल', 'FREQUENTLY ASKED QUESTIONS')}
              title={t('आपके सवाल और आसान जवाब', 'Searchable FAQs')}
              description={t(
                'सवाल पर क्लिक करें और उत्तर व संबंधित पेज का लिंक देखें।',
                'Click any question to expand the answer and open the relevant page.',
              )}
            />
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                type="button"
                className={`vbtn ${faqCat === '' ? 'primary' : 'light'}`}
                onClick={() => setFaqCat('')}
              >
                {t('सभी सवाल', 'All Topics')}
              </button>
              {faqCategories.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`vbtn ${faqCat === c.id ? 'primary' : 'light'}`}
                  onClick={() => setFaqCat(c.id)}
                >
                  {textOf(c.label, t)}
                </button>
              ))}
            </div>
            {filteredFaqs.length ? (
              <div className="help-faq-list">
                {filteredFaqs.map((f) => (
                  <details key={f.id}>
                    <summary>{textOf(f.question, t)}</summary>
                    <div className="help-faq-answer">
                      <p>{textOf(f.answer, t)}</p>
                      {f.relatedRoute && f.relatedLabel && (
                        <button
                          type="button"
                          className="vbtn text mt-2"
                          onClick={() => go(f.relatedRoute!)}
                        >
                          {textOf(f.relatedLabel, t)}
                          <ArrowRight size={15} />
                        </button>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <Empty t={t} search />
            )}
          </section>
        )}

        {/* Support & Contact + Ticket Tracker */}
        {(mode === 'home' || mode === 'support') && (
          <section className="mt-8" aria-labelledby="support-heading">
            <Heading
              eyebrow={t('सहायता एवं संपर्क', 'SUPPORT & CONTACT')}
              title={t('मदद चाहिए? हमसे संपर्क करें या टिकट दर्ज करें', 'Contact Support & Track Your Ticket')}
            />
            <div className="public-grid two">
              <article className="surface">
                <h3>{t('त्वरित सहायता चैनल', 'Direct Support Channels')}</h3>
                <ul className="contact-list">
                  <li>
                    <Phone /> +91 00000 00000 ({t('सोम–शनि, सुबह 10 से शाम 5 बजे', 'Mon–Sat, 10 am–5 pm')})
                  </li>
                  <li>
                    <Mail /> help@example.invalid
                  </li>
                  <li>
                    <MessageCircle /> {t('WhatsApp हेल्प डेस्क', 'WhatsApp Help Desk')}
                  </li>
                </ul>
                <div className="flex flex-wrap gap-3 mt-4">
                  <button type="button" className="vbtn green" onClick={onOpenWhatsApp}>
                    <MessageCircle size={18} />
                    {t('WhatsApp सहायता', 'WhatsApp Help')}
                  </button>
                  <button type="button" className="vbtn light" onClick={() => go('contact')}>
                    {t('कार्यालय पता देखें', 'Office Contact Page')}
                  </button>
                </div>
              </article>

              <form className="surface vform" onSubmit={submitTicket}>
                <h3>{t('सहायता प्रश्न (Support Ticket) भेजें', 'Submit a Support Query')}</h3>
                <div className="field-grid">
                  <Field label={t('आपका नाम', 'Your Name')}>
                    <input name="name" required placeholder={t('पूरा नाम लिखें', 'Full name')} />
                  </Field>
                  <Field label={t('मोबाइल नंबर', 'Mobile Number')}>
                    <input
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      required
                      placeholder={t('10 अंकों का नंबर', '10-digit number')}
                    />
                  </Field>
                </div>
                <Field label={t('विषय', 'Subject')}>
                  <input
                    name="subject"
                    required
                    placeholder={t('जैसे: रसीद डाउनलोड या सदस्यता मंज़ूरी', 'e.g. Receipt download or approval')}
                  />
                </Field>
                <Field label={t('अपनी समस्या लिखें', 'Describe Your Question')}>
                  <textarea name="message" rows={3} required />
                </Field>
                <button type="submit" className="vbtn primary">
                  <Send size={17} />
                  {t('टिकट दर्ज करें', 'Submit Support Ticket')}
                </button>
                {createdTicket && (
                  <div className="feedback" role="status">
                    <CircleCheck size={18} />
                    <span>
                      {t(
                        `आपका सहायता टिकट दर्ज हो गया! टिकट नंबर: ${createdTicket.id}`,
                        `Support ticket submitted! Ticket ID: ${createdTicket.id}`,
                      )}
                    </span>
                  </div>
                )}
              </form>
            </div>

            <div className="surface mt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <h3>{t('सहायता टिकट की स्थिति ट्रैक करें', 'Track Support Tickets')}</h3>
                <div className="search-input">
                  <Search size={17} />
                  <input
                    value={ticketFilter}
                    onChange={(e) => setTicketFilter(e.target.value)}
                    placeholder={t('टिकट नंबर या नाम खोजें (जैसे TKT-101)', 'Search ticket ID or name')}
                  />
                </div>
              </div>
              <div className="help-ticket-list">
                {tickets
                  .filter(
                    (tk) =>
                      !ticketFilter.trim() ||
                      `${tk.id} ${tk.name} ${tk.subject}`.toLowerCase().includes(ticketFilter.toLowerCase()),
                  )
                  .map((tk) => (
                    <div key={tk.id} className="review-block">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <strong>
                          {tk.id} · {tk.subject}
                        </strong>
                        <span
                          className={`pill ${
                            tk.status === 'Resolved' ? 'good' : tk.status === 'In Progress' ? '' : 'bad'
                          }`}
                        >
                          {tk.status === 'Resolved'
                            ? t('हल हुआ', 'Resolved')
                            : tk.status === 'In Progress'
                              ? t('जाँच जारी', 'In Progress')
                              : t('खुला है', 'Open')}
                        </span>
                      </div>
                      <p className="mt-1">
                        {tk.name} · {dateLabel(tk.date, lang)} — {tk.message}
                      </p>
                      {tk.adminReply && (
                        <div className="feedback mt-2">
                          <strong>{t('एडमिन जवाब:', 'Admin Reply:')}</strong> {tk.adminReply}
                        </div>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          </section>
        )}
      </section>
    </div>
  )
}

export function ContextualHelpButton({
  pageKey,
  admin = false,
  section = 'overview',
  go,
  t,
  compact = false,
}: {
  pageKey: string
  admin?: boolean
  section?: string
  go: Go
  t: T
  compact?: boolean
}) {
  const [open, setOpen] = useState(false)
  const entry = getContextualHelp(pageKey, admin, section)

  return (
    <>
      <button
        type="button"
        className={`vbtn light help-context-btn ${compact ? 'square' : ''}`}
        aria-label={t('इस पेज की सहायता देखें', 'Page help')}
        title={t('इस पेज की सहायता देखें', 'Page help')}
        onClick={() => setOpen(true)}
      >
        <CircleHelp size={18} />
        {!compact && <span>{t('मदद (?)', 'Help (?)')}</span>}
      </button>

      {open && (
        <Modal title={textOf(entry.title, t)} close={() => setOpen(false)} t={t}>
          <p className="mt-2">{textOf(entry.summary, t)}</p>
          <ol className="help-step-list mt-4">
            {entry.quickSteps.map((st, i) => (
              <li key={i} className="help-step-item compact">
                <span className="help-step-num">{i + 1}</span>
                <p>{textOf(st, t)}</p>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap gap-3 mt-5">
            <button
              type="button"
              className="vbtn primary"
              onClick={() => {
                setOpen(false)
                if (admin) {
                  go('admin/help')
                } else {
                  go(entry.guideId ? `help/guide/${entry.guideId}` : 'help')
                }
              }}
            >
              <BookOpen size={17} />
              {t('पूरी गाइड खोलें', 'Open Full Guide')}
              <ArrowRight size={16} />
            </button>
            <button type="button" className="vbtn light" onClick={() => setOpen(false)}>
              {t('बंद करें', 'Close')}
            </button>
          </div>
        </Modal>
      )}
    </>
  )
}

export function AdminHelpDocs({ go, t }: { go: Go; t: T }) {
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState(adminModuleGuides[0].id)

  const filtered = adminModuleGuides.filter(
    (m) =>
      !search.trim() ||
      m.title.hi.toLowerCase().includes(search.toLowerCase()) ||
      m.title.en.toLowerCase().includes(search.toLowerCase()) ||
      m.infoAvailable.hi.toLowerCase().includes(search.toLowerCase()) ||
      m.infoAvailable.en.toLowerCase().includes(search.toLowerCase()),
  )
  const active = filtered.find((m) => m.id === selectedId) || filtered[0] || adminModuleGuides[0]

  const rows: [string, string][] = [
    [t('1. यह टैब कहाँ मिलेगा?', '1. Where to find the tab'), textOf(active.whereToFind, t)],
    [t('2. कौन-सी जानकारी उपलब्ध है?', '2. Information available'), textOf(active.infoAvailable, t)],
    [t('3. नया रिकॉर्ड कैसे जोड़ें?', '3. How to add a new record'), textOf(active.howToAdd, t)],
    [t('4. मौजूदा रिकॉर्ड कैसे देखें?', '4. How to view existing records'), textOf(active.howToView, t)],
    [t('5. जानकारी कैसे संपादित करें?', '5. How to edit information'), textOf(active.howToEdit, t)],
    [t('6. रिकॉर्ड कैसे हटाएँ / निष्क्रिय करें?', '6. Delete / deactivate records'), textOf(active.howToDelete, t)],
    [t('7. खोज और फ़िल्टर कैसे करें?', '7. Search and filter'), textOf(active.searchAndFilter, t)],
    [t('8. रिपोर्ट कैसे एक्सपोर्ट करें?', '8. Export reports'), textOf(active.exportReports, t)],
    [t('9. विशेष अनुमति (Permissions)', '9. Required permissions'), textOf(active.permissions, t)],
  ]

  return (
    <div className="vform">
      <div className="surface dash-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2>{t('एडमिन उपयोगकर्ता गाइड (सभी 17 मॉड्यूल)', 'Admin Documentation (All 17 Modules)')}</h2>
            <p>
              {t(
                'प्रत्येक एडमिन टैब के उपयोग, रिकॉर्ड प्रबंधन, फ़िल्टर, एक्सपोर्ट और अनुमतियों का पूरा विवरण।',
                'Complete instructions for every Admin tab: navigation, CRUD actions, filters, exports, and permissions.',
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="vbtn light" onClick={() => go('admin/help-manage')}>
              <Edit3 size={16} />
              {t('सहायता केंद्र प्रबंधित करें', 'Manage Help Center')}
            </button>
            <button type="button" className="vbtn primary" onClick={() => go('help')}>
              {t('सदस्य सहायता केंद्र देखें', 'View Public Help Center')}
            </button>
          </div>
        </div>
        <div className="help-search-wrap mt-4">
          <Search size={18} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('एडमिन मॉड्यूल खोजें (जैसे सदस्य, भुगतान, रिपोर्ट, भूमिकाएँ...)', 'Search admin module...')}
          />
        </div>
      </div>

      <div className="help-admin-layout">
        <aside className="surface help-admin-list">
          <h3>{t('मॉड्यूल सूची', 'Admin Modules')}</h3>
          <div className="help-admin-nav">
            {filtered.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`help-admin-btn ${active.id === m.id ? 'active' : ''}`}
                onClick={() => setSelectedId(m.id)}
              >
                {textOf(m.title, t)}
              </button>
            ))}
          </div>
        </aside>

        <section className="surface dash-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2>{textOf(active.title, t)}</h2>
            <button type="button" className="vbtn green" onClick={() => go(active.tabRoute)}>
              {t('यह मॉड्यूल खोलें', 'Open Module')}
              <ArrowRight size={16} />
            </button>
          </div>
          <div className="help-admin-blocks">
            {rows.map(([label, val]) => (
              <div key={label} className="review-block">
                <strong>{label}</strong>
                <p className="mt-1">{val}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

export function AdminHelpCMS({
  t,
  guides,
  setGuides,
  faqs,
  setFaqs,
  tickets,
  setTickets,
}: {
  t: T
  guides: HelpGuide[]
  setGuides: (g: HelpGuide[]) => void
  faqs: HelpFaq[]
  setFaqs: (f: HelpFaq[]) => void
  tickets: SupportTicket[]
  setTickets: (tk: SupportTicket[]) => void
}) {
  const [tab, setTab] = useState<'guides' | 'faqs' | 'tickets'>('guides')
  const [editingGuide, setEditingGuide] = useState<HelpGuide | null>(null)
  const [editingFaq, setEditingFaq] = useState<HelpFaq | null>(null)
  const [toast, setToast] = useState('')
  const [filter, setFilter] = useState('')

  function saveGuideForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editingGuide) return
    const fd = new FormData(e.currentTarget)
    const updated: HelpGuide = {
      ...editingGuide,
      order: Number(fd.get('order')) || 1,
      published: fd.get('published') === 'on',
      category: String(fd.get('category')) as HelpGuide['category'],
      route: String(fd.get('route')) || 'home',
      screenshotUrl: String(fd.get('screenshotUrl') || '').trim() || undefined,
      videoUrl: String(fd.get('videoUrl') || '').trim() || undefined,
      title: { hi: String(fd.get('titleHi')), en: String(fd.get('titleEn')) },
      summary: { hi: String(fd.get('summaryHi')), en: String(fd.get('summaryEn')) },
      steps: [
        {
          title: { hi: String(fd.get('step1Hi') || editingGuide.steps[0]?.title.hi || 'चरण 1'), en: String(fd.get('step1En') || editingGuide.steps[0]?.title.en || 'Step 1') },
          detail: { hi: String(fd.get('detail1Hi') || editingGuide.steps[0]?.detail.hi || ''), en: String(fd.get('detail1En') || editingGuide.steps[0]?.detail.en || '') },
        },
        ...editingGuide.steps.slice(1),
      ],
    }
    const exists = guides.some((g) => g.id === updated.id)
    setGuides(exists ? guides.map((g) => (g.id === updated.id ? updated : g)) : [updated, ...guides])
    setEditingGuide(null)
    setToast(t('गाइड सहेजा गया और सहायता केंद्र में अपडेट हो गया।', 'Guide saved and updated in Help Center.'))
  }

  function saveFaqForm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!editingFaq) return
    const fd = new FormData(e.currentTarget)
    const updated: HelpFaq = {
      ...editingFaq,
      order: Number(fd.get('order')) || 1,
      published: fd.get('published') === 'on',
      category: String(fd.get('category')),
      question: { hi: String(fd.get('qHi')), en: String(fd.get('qEn')) },
      answer: { hi: String(fd.get('aHi')), en: String(fd.get('aEn')) },
      relatedRoute: String(fd.get('relatedRoute') || '').trim() || undefined,
    }
    const exists = faqs.some((f) => f.id === updated.id)
    setFaqs(exists ? faqs.map((f) => (f.id === updated.id ? updated : f)) : [updated, ...faqs])
    setEditingFaq(null)
    setToast(t('FAQ सहेजा गया।', 'FAQ saved.'))
  }

  function newGuideTemplate(): HelpGuide {
    return {
      id: `guide-${Date.now().toString(36)}`,
      order: guides.length + 1,
      published: true,
      category: 'sahyog',
      iconKey: 'BookOpen',
      title: { hi: '', en: '' },
      summary: { hi: '', en: '' },
      route: 'home',
      routeLabel: { hi: 'पेज खोलें', en: 'Open Page' },
      mockupType: 'admin' as HelpMockupType,
      steps: [{ title: { hi: 'चरण 1', en: 'Step 1' }, detail: { hi: '', en: '' } }],
    }
  }

  function newFaqTemplate(): HelpFaq {
    return {
      id: `faq-${Date.now().toString(36)}`,
      order: faqs.length + 1,
      published: true,
      category: 'general',
      question: { hi: '', en: '' },
      answer: { hi: '', en: '' },
      relatedRoute: 'help',
      relatedLabel: { hi: 'सहायता केंद्र', en: 'Help Center' },
    }
  }

  return (
    <div className="vform">
      {toast && (
        <div className="feedback" role="status">
          {toast}
        </div>
      )}
      <div className="surface dash-panel">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2>{t('सहायता केंद्र सामग्री प्रबंधन (Admin CMS)', 'Help Center Content Management')}</h2>
            <p>
              {t(
                'यहाँ से नए गाइड, स्क्रीनशॉट, ट्यूटोरियल वीडियो लिंक, FAQ और सहायता टिकट प्रबंधित करें।',
                'Create/edit guides, screenshots, tutorial video URLs, FAQs, and reply to support tickets.',
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={`vbtn ${tab === 'guides' ? 'primary' : 'light'}`} onClick={() => setTab('guides')}>
              {t(`गाइड (${guides.length})`, `Guides (${guides.length})`)}
            </button>
            <button type="button" className={`vbtn ${tab === 'faqs' ? 'primary' : 'light'}`} onClick={() => setTab('faqs')}>
              {t(`FAQs (${faqs.length})`, `FAQs (${faqs.length})`)}
            </button>
            <button type="button" className={`vbtn ${tab === 'tickets' ? 'primary' : 'light'}`} onClick={() => setTab('tickets')}>
              {t(`सहायता टिकट (${tickets.length})`, `Support Tickets (${tickets.length})`)}
            </button>
          </div>
        </div>
      </div>

      {tab === 'guides' && (
        <section className="surface dash-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="search-input">
              <Search size={17} />
              <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('गाइड खोजें...', 'Search guides...')} />
            </div>
            <button type="button" className="vbtn green" onClick={() => setEditingGuide(newGuideTemplate())}>
              <Plus size={17} />
              {t('नया गाइड जोड़ें', 'Add New Guide')}
            </button>
          </div>

          <div className="help-cms-list">
            {[...guides]
              .sort((a, b) => a.order - b.order)
              .filter((g) => !filter.trim() || `${g.title.hi} ${g.title.en}`.toLowerCase().includes(filter.toLowerCase()))
              .map((g) => (
                <div key={g.id} className="review-block flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="pill">{t(`क्रम ${g.order}`, `Order ${g.order}`)}</span>
                      <span className={`pill ${g.published ? 'good' : 'bad'}`}>
                        {g.published ? t('प्रकाशित', 'Published') : t('अप्रकाशित', 'Unpublished')}
                      </span>
                    </div>
                    <h3 className="mt-2">{textOf(g.title, t)}</h3>
                    <p>{textOf(g.summary, t)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="vbtn light"
                      onClick={() =>
                        setGuides(guides.map((x) => (x.id === g.id ? { ...x, published: !x.published } : x)))
                      }
                    >
                      {g.published ? t('अप्रकाशित करें', 'Unpublish') : t('प्रकाशित करें', 'Publish')}
                    </button>
                    <button type="button" className="vbtn light" onClick={() => setEditingGuide(g)}>
                      <Edit3 size={15} />
                      {t('संपादित करें', 'Edit')}
                    </button>
                    <button
                      type="button"
                      className="vbtn light danger"
                      onClick={() => {
                        setGuides(guides.filter((x) => x.id !== g.id))
                        setToast(t('गाइड हटाया गया।', 'Guide deleted.'))
                      }}
                    >
                      <Trash2 size={15} />
                      {t('हटाएँ', 'Delete')}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {tab === 'faqs' && (
        <section className="surface dash-panel">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div className="search-input">
              <Search size={17} />
              <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={t('FAQ खोजें...', 'Search FAQs...')} />
            </div>
            <button type="button" className="vbtn green" onClick={() => setEditingFaq(newFaqTemplate())}>
              <Plus size={17} />
              {t('नया FAQ जोड़ें', 'Add New FAQ')}
            </button>
          </div>
          <div className="help-cms-list">
            {[...faqs]
              .sort((a, b) => a.order - b.order)
              .filter((f) => !filter.trim() || `${f.question.hi} ${f.question.en}`.toLowerCase().includes(filter.toLowerCase()))
              .map((f) => (
                <div key={f.id} className="review-block flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className={`pill ${f.published ? 'good' : 'bad'}`}>
                      {f.published ? t('प्रकाशित', 'Published') : t('अप्रकाशित', 'Unpublished')}
                    </span>
                    <h3 className="mt-2">{textOf(f.question, t)}</h3>
                    <p>{textOf(f.answer, t)}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="vbtn light"
                      onClick={() =>
                        setFaqs(faqs.map((x) => (x.id === f.id ? { ...x, published: !x.published } : x)))
                      }
                    >
                      {f.published ? t('अप्रकाशित करें', 'Unpublish') : t('प्रकाशित करें', 'Publish')}
                    </button>
                    <button type="button" className="vbtn light" onClick={() => setEditingFaq(f)}>
                      <Edit3 size={15} />
                      {t('संपादित करें', 'Edit')}
                    </button>
                    <button
                      type="button"
                      className="vbtn light danger"
                      onClick={() => {
                        setFaqs(faqs.filter((x) => x.id !== f.id))
                        setToast(t('FAQ हटाया गया।', 'FAQ deleted.'))
                      }}
                    >
                      <Trash2 size={15} />
                      {t('हटाएँ', 'Delete')}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {tab === 'tickets' && (
        <section className="surface dash-panel">
          <div className="help-cms-list">
            {tickets.map((tk) => (
              <form
                key={tk.id}
                className="review-block vform"
                onSubmit={(e) => {
                  e.preventDefault()
                  const fd = new FormData(e.currentTarget)
                  setTickets(
                    tickets.map((item) =>
                      item.id === tk.id
                        ? {
                            ...item,
                            status: String(fd.get('status')) as SupportTicket['status'],
                            adminReply: String(fd.get('adminReply')),
                          }
                        : item,
                    ),
                  )
                  setToast(t(`टिकट ${tk.id} अपडेट किया गया।`, `Ticket ${tk.id} updated.`))
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>
                    {tk.id} · {tk.name} ({tk.mobile})
                  </strong>
                  <span className="pill">{tk.date || day()}</span>
                </div>
                <p>
                  <strong>{tk.subject}</strong> — {tk.message}
                </p>
                <div className="field-grid">
                  <Field label={t('टिकट स्थिति', 'Ticket Status')}>
                    <select name="status" defaultValue={tk.status}>
                      <option value="Open">{t('खुला है (Open)', 'Open')}</option>
                      <option value="In Progress">{t('जाँच जारी (In Progress)', 'In Progress')}</option>
                      <option value="Resolved">{t('हल हुआ (Resolved)', 'Resolved')}</option>
                    </select>
                  </Field>
                  <Field label={t('एडमिन जवाब', 'Admin Reply')}>
                    <input name="adminReply" defaultValue={tk.adminReply || ''} placeholder={t('सदस्य के लिए जवाब लिखें...', 'Write reply for user...')} />
                  </Field>
                </div>
                <button type="submit" className="vbtn primary w-fit">
                  {t('जवाब और स्थिति सहेजें', 'Save Reply & Status')}
                </button>
              </form>
            ))}
          </div>
        </section>
      )}

      {editingGuide && (
        <Modal title={t('गाइड संपादित करें / जोड़ें', 'Add / Edit Guide')} close={() => setEditingGuide(null)} t={t}>
          <form className="vform mt-4" onSubmit={saveGuideForm}>
            <div className="field-grid">
              <Field label={t('हिंदी शीर्षक', 'Hindi Title')}>
                <input name="titleHi" defaultValue={editingGuide.title.hi} required />
              </Field>
              <Field label={t('अंग्रेज़ी शीर्षक', 'English Title')}>
                <input name="titleEn" defaultValue={editingGuide.title.en} required />
              </Field>
              <Field label={t('हिंदी सारांश', 'Hindi Summary')}>
                <textarea name="summaryHi" rows={2} defaultValue={editingGuide.summary.hi} required />
              </Field>
              <Field label={t('अंग्रेज़ी सारांश', 'English Summary')}>
                <textarea name="summaryEn" rows={2} defaultValue={editingGuide.summary.en} required />
              </Field>
              <Field label={t('ऐप रूट (जैसे register, member/payments)', 'App Route (e.g. register)')}>
                <input name="route" defaultValue={editingGuide.route} required />
              </Field>
              <Field label={t('प्रदर्शन क्रम (Order)', 'Display Order')}>
                <input name="order" type="number" min={1} defaultValue={editingGuide.order} required />
              </Field>
              <Field label={t('श्रेणी', 'Category')}>
                <select name="category" defaultValue={editingGuide.category}>
                  <option value="registration">Registration</option>
                  <option value="account">Login & Profile</option>
                  <option value="payments">Payments & Receipts</option>
                  <option value="sahyog">Sahyog & Applications</option>
                  <option value="rules">Rules & Terms</option>
                  <option value="support">Support</option>
                </select>
              </Field>
              <Field label={t('स्क्रीनशॉट छवि URL (वैकल्पिक)', 'Screenshot Image URL (optional)')}>
                <input name="screenshotUrl" defaultValue={editingGuide.screenshotUrl || ''} placeholder="/community-about.webp" />
              </Field>
            </div>
            <Field label={t('ट्यूटोरियल वीडियो URL (वैकल्पिक)', 'Tutorial Video URL (optional)')}>
              <input name="videoUrl" defaultValue={editingGuide.videoUrl || ''} placeholder="https://..." />
            </Field>
            <div className="field-grid">
              <Field label={t('पहला चरण (हिंदी)', 'Step 1 Title (Hindi)')}>
                <input name="step1Hi" defaultValue={editingGuide.steps[0]?.title.hi || ''} />
              </Field>
              <Field label={t('पहला चरण (अंग्रेज़ी)', 'Step 1 Title (English)')}>
                <input name="step1En" defaultValue={editingGuide.steps[0]?.title.en || ''} />
              </Field>
              <Field label={t('चरण विवरण (हिंदी)', 'Step 1 Detail (Hindi)')}>
                <textarea name="detail1Hi" rows={2} defaultValue={editingGuide.steps[0]?.detail.hi || ''} />
              </Field>
              <Field label={t('चरण विवरण (अंग्रेज़ी)', 'Step 1 Detail (English)')}>
                <textarea name="detail1En" rows={2} defaultValue={editingGuide.steps[0]?.detail.en || ''} />
              </Field>
            </div>
            <label className="check-label">
              <input type="checkbox" name="published" defaultChecked={editingGuide.published} />
              {t('सहायता केंद्र में प्रकाशित करें', 'Publish in Help Center')}
            </label>
            <button type="submit" className="vbtn primary">
              {t('गाइड सहेजें', 'Save Guide')}
            </button>
          </form>
        </Modal>
      )}

      {editingFaq && (
        <Modal title={t('FAQ संपादित करें / जोड़ें', 'Add / Edit FAQ')} close={() => setEditingFaq(null)} t={t}>
          <form className="vform mt-4" onSubmit={saveFaqForm}>
            <div className="field-grid">
              <Field label={t('श्रेणी', 'Category')}>
                <select name="category" defaultValue={editingFaq.category}>
                  {faqCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {textOf(c.label, t)}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label={t('क्रम (Order)', 'Display Order')}>
                <input name="order" type="number" min={1} defaultValue={editingFaq.order} required />
              </Field>
              <Field label={t('सवाल (हिंदी)', 'Question (Hindi)')}>
                <input name="qHi" defaultValue={editingFaq.question.hi} required />
              </Field>
              <Field label={t('सवाल (अंग्रेज़ी)', 'Question (English)')}>
                <input name="qEn" defaultValue={editingFaq.question.en} required />
              </Field>
            </div>
            <Field label={t('जवाब (हिंदी)', 'Answer (Hindi)')}>
              <textarea name="aHi" rows={3} defaultValue={editingFaq.answer.hi} required />
            </Field>
            <Field label={t('जवाब (अंग्रेज़ी)', 'Answer (English)')}>
              <textarea name="aEn" rows={3} defaultValue={editingFaq.answer.en} required />
            </Field>
            <Field label={t('संबंधित पेज रूट (वैकल्पिक)', 'Related Route (optional)')}>
              <input name="relatedRoute" defaultValue={editingFaq.relatedRoute || ''} placeholder="register" />
            </Field>
            <label className="check-label">
              <input type="checkbox" name="published" defaultChecked={editingFaq.published} />
              {t('सहायता केंद्र में प्रकाशित करें', 'Publish in Help Center')}
            </label>
            <button type="submit" className="vbtn primary">
              {t('FAQ सहेजें', 'Save FAQ')}
            </button>
          </form>
        </Modal>
      )}
    </div>
  )
}
