'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Shield,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Layers,
  CreditCard,
  Sparkles,
  ArrowUpRight,
  Lock,
  Compass,
  Globe,
  Heart,
  Star,
} from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import Image from 'next/image';
import QuoteModal from '@/components/QuoteModal';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { Umbrella as PhUmbrella } from '@phosphor-icons/react';
import {
  REEL_SLIDES, solutionsTabs_es, solutionsTabs_en, solutionsTabs_pt,
  TAB_TO_INS_ES, TAB_TO_INS_EN, TAB_TO_INS_PT, ALL_INS_TYPES,
  FAQ_ES, FAQ_EN, FAQ_PT, HERO_VIDEOS, TIPO_LABEL, TIPO_LABEL_EN, TIPO_LABEL_PT, COTIZADOR_ICONS,
  TRUST_STATS_ES, TRUST_STATS_EN, TRUST_STATS_PT,
  MARIA_BIO_ES, MARIA_BIO_EN, MARIA_BIO_PT,
} from '@/components/LangHomePageData';
import type { InsType } from '@/components/QuoteModal';

// ── Fetch Pet Insurance (affiliate) ─────────────────────────────────────────
const FETCH_URL =
  'https://www.fetchpet.com/mypet?a=FC87573&utm_source=firstconnect&utm_medium=brokerportal&utm_campaign=firstconnect_email&c=firstconnect&p=firstconnect&v=FVPCTRL';
const FETCH_STATES = new Set(['NJ', 'FL', 'IA', 'NV', 'PA', 'RI', 'TX']);
import { pushGTMEvent } from '@/lib/gtm';

export default function LangHomePage({ params }: { params: { lang: string } }) {
  const { lang } = params;
  const isEn = lang === 'en';
  const isPt = lang === 'pt';

  /** Tri-language text helper */
  const t = (es: string, en: string, pt: string) =>
    isPt ? pt : isEn ? en : es;

  // Navigation
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const sectionIds = ['soluciones', 'coberturas-destacadas', 'por-que-aegis', 'faq'];
    const observers: IntersectionObserver[] = [];
    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: '-10% 0px -80% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // ── iOS video autoplay fix ──
  // 1. React sets `muted` as JS property only; iOS Safari requires the HTML attribute.
  // 2. Card videos use autoPlay + preload="metadata" so iOS has the first frame.
  // 3. IntersectionObserver manages play/pause for performance.
  // 4. First user touch "unlocks" playback on older iOS versions as a fallback.
  useEffect(() => {
    // Fix muted HTML attribute on every video (React bug workaround)
    document.querySelectorAll('video').forEach((v) => {
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      (v as HTMLVideoElement).muted = true;
      (v as HTMLVideoElement).defaultMuted = true;
    });

    // Retry hero play after attribute fix
    const heroEl = videoRefs[0].current;
    if (heroEl) heroEl.play().catch(() => {});

    // Card videos: play when visible, pause when hidden
    const cards = document.querySelectorAll<HTMLVideoElement>('video[data-card-video]');
    if (!cards.length) return;

    function tryPlay(v: HTMLVideoElement) {
      // Ensure muted attribute is set (iOS requirement)
      v.setAttribute('muted', '');
      v.muted = true;
      if (v.readyState >= 2) {
        v.play().catch(() => {});
      } else {
        // Wait for enough data to play
        const onReady = () => {
          v.play().catch(() => {});
          v.removeEventListener('loadeddata', onReady);
        };
        v.addEventListener('loadeddata', onReady);
        // Kick the load if needed
        if (v.readyState === 0) v.load();
      }
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) {
          tryPlay(v);
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.1 });
    cards.forEach((v) => obs.observe(v));

    // iOS fallback: first user touch unlocks all card video playback
    function unlockOnTouch() {
      cards.forEach((v) => {
        v.play().then(() => {
          // If not visible, pause it immediately (observer will manage)
          if (!v.getBoundingClientRect().top || v.getBoundingClientRect().bottom < 0 ||
              v.getBoundingClientRect().top > window.innerHeight) {
            v.pause();
          }
        }).catch(() => {});
      });
      document.removeEventListener('touchstart', unlockOnTouch);
    }
    document.addEventListener('touchstart', unlockOnTouch, { once: true });

    return () => {
      obs.disconnect();
      document.removeEventListener('touchstart', unlockOnTouch);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Bio badge rotation (EN/PT) ──
  const EN_BADGE_TEXTS = ['Free annual review included', 'Your advocate on every claim'];
  const PT_BADGE_TEXTS = ['Revisao anual gratuita inclusa', 'Seu defensor em cada sinistro'];
  const BADGE_TEXTS = isPt ? PT_BADGE_TEXTS : EN_BADGE_TEXTS;
  const [badgeIndex, setBadgeIndex] = useState(0);
  const [badgeVisible, setBadgeVisible] = useState(true);
  useEffect(() => {
    if (!isEn && !isPt) return;
    const interval = setInterval(() => {
      setBadgeVisible(false);
      setTimeout(() => {
        setBadgeIndex(i => (i + 1) % BADGE_TEXTS.length);
        setBadgeVisible(true);
      }, 400);
    }, 3500);
    return () => clearInterval(interval);
  }, [isEn, isPt, BADGE_TEXTS.length]);

  // ── Video Hero Carousel ──
  const [heroIndex, setHeroIndex] = useState(0);
  const videoRef0 = useRef<HTMLVideoElement | null>(null);
  const videoRef1 = useRef<HTMLVideoElement | null>(null);
  const videoRef1Mobile = useRef<HTMLVideoElement | null>(null);
  const videoRef2 = useRef<HTMLVideoElement | null>(null);
  const videoRefs = [videoRef0, videoRef1, videoRef2];
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goToVideo = useCallback((idx: number) => {
    setHeroIndex(idx);
  }, []);

  const goNext = useCallback(() => {
    setHeroIndex(prev => (prev + 1) % HERO_VIDEOS.length);
  }, []);

  // Hero src map: only the ACTIVE slot gets a src loaded.
  // Inactive slots have src removed so iOS doesn't count them as active videos.
  // This keeps total concurrent videos low (1 hero + visible cards).
  const HERO_SRCS = [HERO_VIDEOS[0].src, '/videos/hero2-desktop.mp4', HERO_VIDEOS[2].src];

  useEffect(() => {
    HERO_VIDEOS.forEach((v, i) => {
      const el = videoRefs[i].current;
      if (!el) return;
      if (i === heroIndex) {
        // Load src if needed and play
        if (el.getAttribute('src') !== HERO_SRCS[i]) {
          el.src = HERO_SRCS[i];
        }
        el.currentTime = v.startTime;
        el.play().catch(() => {});
      } else {
        // Unload inactive hero videos to free iOS video slots
        el.pause();
        if (el.hasAttribute('src')) {
          el.removeAttribute('src');
          el.load();
        }
      }
    });
    // Slot 1 mobile variant
    const mobileEl = videoRef1Mobile.current;
    if (mobileEl) {
      if (heroIndex === 1) {
        if (mobileEl.getAttribute('src') !== '/videos/hero2-mobile.mp4') {
          mobileEl.src = '/videos/hero2-mobile.mp4';
        }
        mobileEl.currentTime = HERO_VIDEOS[1].startTime;
        mobileEl.play().catch(() => {});
      } else {
        mobileEl.pause();
        if (mobileEl.hasAttribute('src')) {
          mobileEl.removeAttribute('src');
          mobileEl.load();
        }
      }
    }
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setHeroIndex(prev => (prev + 1) % HERO_VIDEOS.length);
    }, heroIndex === 0 ? 8000 : 10000);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [heroIndex]);

  // ── Brand Story Reel ──
  const [reelIndex, setReelIndex] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setReelIndex(i => (i + 1) % REEL_SLIDES.length), 4000);
    return () => clearInterval(t);
  }, []);

  // Solutions tabs
  const [activeTab, setActiveTab] = useState(0);
  const solutionsTabs = isPt ? solutionsTabs_pt : isEn ? solutionsTabs_en : solutionsTabs_es;
  const activeTabData = solutionsTabs[activeTab];
  const tabToIns = isPt ? TAB_TO_INS_PT : isEn ? TAB_TO_INS_EN : TAB_TO_INS_ES;

  // Geolocation for Fetch Pet Insurance
  const [userState, setUserState] = useState<string | null>(null);
  useEffect(() => {
    fetch('https://ip-api.com/json/?fields=regionCode')
      .then(r => r.json())
      .then(d => { if (d.regionCode) setUserState(d.regionCode); })
      .catch(() => {});
  }, []);
  const isFetchEligible = userState && FETCH_STATES.has(userState);

  // Quote modal
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteType, setQuoteType] = useState<InsType | undefined>(undefined);

  const openQuote = (insType?: InsType, source = 'generic') => {
    setQuoteType(insType);
    setQuoteOpen(true);
    pushGTMEvent({
      event: 'quote_opened',
      insurance_type: insType ?? 'general',
      page_lang: lang,
      source,
    });
  };

  const faqItems = isPt ? FAQ_PT : isEn ? FAQ_EN : FAQ_ES;
  const TIPO_LABELS = isPt ? TIPO_LABEL_PT : isEn ? TIPO_LABEL_EN : TIPO_LABEL;

  // Internal link helper
  const l = (path: string) => `/${lang}${path}`;

  return (
    <>
      {lang === 'es' && <JsonLd />}
      {(isEn || isPt) && (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org', '@type': 'InsuranceAgency',
            name: 'Maria Fernanda Insurance Consulting',
            url: `https://consultingbymf.com/${lang}`,
            description: isPt
              ? 'Agente de seguros independente comparando 10+ seguradoras para seguro de carro, vida, saude, pet, dental e empresarial. Revisao anual e apoio em sinistros inclusos. Cotacao gratis.'
              : 'Independent insurance agent comparing 10+ carriers for car, life, health, pet, dental, and business insurance. Annual policy review and claims advocacy included. Free quote.',
            areaServed: { '@type': 'Country', name: 'United States' },
            availableLanguage: ['en-US', 'es-US', 'pt-BR'],
            priceRange: '$$',
          }) }} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            '@context': 'https://schema.org', '@type': 'FAQPage',
            mainEntity: faqItems.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
          }) }} />
        </>
      )}

      {/* ── Fixed Sticky Navbar ── */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/60 shadow-sm' : 'bg-white/5 backdrop-blur-md border-b border-white/10'}`}>
        <div className="max-w-[1720px] mx-auto px-3 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 gap-2">
            <a className="shrink-0 min-w-0" href={`/${lang}`}>
              <Image src="/logo.png" alt="Maria Fernanda Insurance Consulting" width={160} height={40} className={`h-8 sm:h-10 w-auto transition-all duration-300 ${scrolled ? '' : 'brightness-0 invert'}`} />
            </a>
            <nav aria-label={t('Navegacion principal', 'Main navigation', 'Navegacao principal')} className="hidden lg:flex items-center gap-7">
              {(isPt ? [
                { label: 'Coberturas', href: '#coberturas-destacadas', sectionId: 'coberturas-destacadas' },
                { label: 'Por que Nos', href: '#por-que-aegis', sectionId: 'por-que-aegis' },
                { label: 'FAQ', href: '#faq', sectionId: 'faq' },
                { label: 'Blog', href: '/pt/blog', sectionId: '' },
              ] : isEn ? [
                { label: 'Coverage', href: '#coberturas-destacadas', sectionId: 'coberturas-destacadas' },
                { label: 'Why Us', href: '#por-que-aegis', sectionId: 'por-que-aegis' },
                { label: 'FAQ', href: '#faq', sectionId: 'faq' },
                { label: 'Blog', href: '/en/blog', sectionId: '' },
              ] : [
                { label: 'Coberturas', href: '#coberturas-destacadas', sectionId: 'coberturas-destacadas' },
                { label: 'Por qué Nosotros', href: '#por-que-aegis', sectionId: 'por-que-aegis' },
                { label: 'FAQ', href: '#faq', sectionId: 'faq' },
                { label: 'Blog', href: '/es/blog', sectionId: '' },
              ]).map(({ label, href, sectionId }) => {
                const isActive = sectionId && activeSection === sectionId;
                return (
                  <a
                    key={label}
                    href={href}
                    className={`relative text-[13px] font-medium transition-all duration-200 pb-0.5 ${
                      isActive
                        ? scrolled ? 'text-slate-900' : 'text-white'
                        : scrolled ? 'text-slate-600 hover:text-slate-900' : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {label}
                    {isActive && (
                      <span className={`absolute bottom-0 left-0 right-0 h-[1.5px] rounded-full ${scrolled ? 'bg-slate-900' : 'bg-white'}`} />
                    )}
                  </a>
                );
              })}
            </nav>
            <div className="flex items-center gap-2 shrink-0">
              {/* Language switcher — desktop only in header */}
              <div className="hidden lg:block">
                <LanguageSwitcher scrolled={scrolled} />
              </div>
              <button onClick={() => openQuote(undefined, 'desktop_nav')} className={`hidden lg:flex items-center gap-2 px-5 py-2 text-[13px] font-bold rounded-full transition-all duration-200 active:scale-95 ${scrolled ? 'bg-navy-500 text-white hover:bg-navy-600' : 'bg-white text-navy-800 hover:bg-white/90 shadow-lg'}`}>
                {t('Cotizar Ahora', 'Get a Quote', 'Cotar Agora')}
              </button>
              <button onClick={() => openQuote(undefined, 'mobile_nav')} className={`lg:hidden flex items-center px-4 py-2 min-h-[40px] text-xs font-semibold rounded-full transition-all duration-200 active:scale-95 whitespace-nowrap ${scrolled ? 'bg-navy-500 text-white' : 'bg-white text-navy-800 shadow-lg'}`}>
                {t('Cotizar', 'Quote', 'Cotar')}
              </button>
              <button
                className={`lg:hidden flex flex-col gap-[5px] p-2.5 min-h-[44px] min-w-[44px] items-center justify-center rounded-xl transition-all duration-200 ${scrolled ? 'hover:bg-slate-100' : 'hover:bg-white/10'}`}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? t('Cerrar menu', 'Close menu', 'Fechar menu') : t('Abrir menu', 'Open menu', 'Abrir menu')}
                aria-expanded={mobileMenuOpen}
              >
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 origin-center ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
                <span className={`block w-5 h-[2px] rounded-full transition-all duration-300 origin-center ${scrolled ? 'bg-navy-800' : 'bg-white'} ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      <div className={`fixed inset-0 z-[60] lg:hidden transition-all duration-300 ${mobileMenuOpen ? 'visible' : 'invisible pointer-events-none'}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-navy-800/60 backdrop-blur-sm transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMobileMenuOpen(false)}
        />
        {/* Drawer */}
        <div className={`absolute top-0 right-0 h-full w-[300px] max-w-[85vw] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Header */}
          <div className="flex items-center justify-between px-6 h-16 border-b border-slate-100/80">
            <span className="font-sans font-bold text-navy-800 text-sm tracking-tight">{t('Menu', 'Menu', 'Menu')}</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-slate-400 hover:text-navy-800 hover:bg-slate-50 transition-all"
              aria-label={t('Cerrar menu', 'Close menu', 'Fechar menu')}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          {/* Language switcher — top of drawer, away from WhatsApp FAB */}
          <div className="flex items-center gap-3 mx-4 mt-4 px-4 py-2.5 rounded-xl bg-slate-50">
            <Globe className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-500">{t('Idioma', 'Language', 'Idioma')}</span>
            <div className="ml-auto flex items-center gap-1.5">
              <a
                href="/es"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${lang === 'es' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >ES</a>
              <a
                href="/en"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${lang === 'en' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >EN</a>
              <a
                href="/pt"
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${lang === 'pt' ? 'bg-white text-navy-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >PT</a>
            </div>
          </div>
          {/* Nav links */}
          <nav className="flex flex-col px-4 py-4 gap-0.5 flex-1">
            {(isPt ? [
              { label: 'Inicio', href: `/${lang}` },
              { label: 'Coberturas', href: '#coberturas-destacadas' },
              { label: 'Por que Nos', href: '#por-que-aegis' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Blog', href: '/pt/blog' },
            ] : isEn ? [
              { label: 'Home', href: `/${lang}` },
              { label: 'Coverage', href: '#coberturas-destacadas' },
              { label: 'Why Us', href: '#por-que-aegis' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Blog', href: '/en/blog' },
            ] : [
              { label: 'Inicio', href: `/${lang}` },
              { label: 'Coberturas', href: '#coberturas-destacadas' },
              { label: 'Por qué Nosotros', href: '#por-que-aegis' },
              { label: 'FAQ', href: '#faq' },
              { label: 'Blog', href: '/es/blog' },
            ]).map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 px-4 rounded-xl text-[15px] font-medium text-slate-700 hover:text-navy-800 hover:bg-navy-50 transition-all active:scale-[0.98]"
              >
                {label}
              </a>
            ))}
          </nav>
          {/* Bottom CTA */}
          <div className="px-5 pb-8 pt-2 border-t border-slate-100/80">
            <button
              onClick={() => { setMobileMenuOpen(false); openQuote(undefined, 'mobile_menu'); }}
              className="w-full py-3.5 rounded-xl bg-navy-500 text-white text-sm font-bold text-center flex items-center justify-center gap-2 hover:bg-navy-600 transition-all active:scale-[0.98] shadow-lg shadow-navy-500/20"
            >
              {t('Cotizar Ahora', 'Get a Free Quote', 'Cotar Agora')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-slate-400 text-center mt-3 font-body">
              {t('Gratis · Sin compromiso · 2 min', 'Free · No commitment · 2 min', 'Gratis · Sem compromisso · 2 min')}
            </p>
          </div>
        </div>
      </div>

      {/* ── Hero — Full Bleed ── */}
      <div className="relative w-full min-h-[85svh] sm:min-h-[680px] lg:min-h-[860px] flex flex-col justify-between overflow-hidden bg-slate-900">
        {/* Slot 0 — always eager, first paint (src set in JSX for instant load) */}
        <video ref={videoRefs[0]} src={HERO_VIDEOS[0].src} autoPlay muted playsInline loop preload="auto"
          onLoadedMetadata={() => { const el = videoRefs[0].current; if (el) el.currentTime = HERO_VIDEOS[0].startTime; }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${heroIndex === 0 ? 'opacity-100' : 'opacity-0 invisible'}`}
        />
        {/* Slot 1 — desktop (src managed by useEffect to save iOS video slots) */}
        <video ref={videoRefs[1]} muted playsInline loop preload="none"
          onLoadedMetadata={() => { const el = videoRefs[1].current; if (el) el.currentTime = HERO_VIDEOS[1].startTime; }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 hidden md:block ${heroIndex === 1 ? 'opacity-100' : 'opacity-0 invisible'}`}
        />
        {/* Slot 1 — mobile (src managed by useEffect) */}
        <video ref={videoRef1Mobile} muted playsInline loop preload="none"
          onLoadedMetadata={() => { const el = videoRef1Mobile.current; if (el) el.currentTime = HERO_VIDEOS[1].startTime; }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 md:hidden ${heroIndex === 1 ? 'opacity-100' : 'opacity-0 invisible'}`}
        />
        {/* Slot 2 (src managed by useEffect) */}
        <video ref={videoRefs[2]} muted playsInline loop preload="none"
          onLoadedMetadata={() => { const el = videoRefs[2].current; if (el) el.currentTime = HERO_VIDEOS[2].startTime; }}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${heroIndex === 2 ? 'opacity-100' : 'opacity-0 invisible'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/15 to-black/70 z-[1]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black/50 z-[1]"></div>
        <div className="h-16 relative z-10" />
        <div className="relative z-20 w-full px-5 sm:px-10 lg:px-16 pb-10 sm:pb-20 flex flex-col justify-end gap-4 sm:gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-10">
            <div className="hidden lg:flex items-center gap-3 text-white/80 text-xs font-light select-none shrink-0">
              <div className="w-5 h-8 rounded-full border border-white/60 flex items-start justify-center pt-1.5">
                <span className="w-1 h-1.5 bg-white rounded-full animate-bounce"></span>
              </div>
              <span className="tracking-wide">Scroll Down</span>
            </div>
            <div className="max-w-2xl text-white lg:text-right">
              <h1 className="text-[32px] sm:text-5xl md:text-6xl lg:text-[76px] font-normal tracking-tight leading-[1.08] drop-shadow-sm">
                {isPt ? (
                  <>Protegendo <br /><span className="font-sans font-light">o que voce mais</span>{' '}<span className="font-editorial-italic font-normal">Valoriza</span></>
                ) : isEn ? (
                  <>The right coverage<br /><span className="font-sans font-light">for your life,</span>{' '}<span className="font-editorial-italic font-normal">your family.</span></>
                ) : (
                  <>Protegiendo <br /><span className="font-sans font-light">lo que más</span>{' '}<span className="font-editorial-italic font-normal">Valoras</span></>
                )}
              </h1>
              <p className="mt-4 text-white/90 text-sm sm:text-base font-light max-w-xl leading-relaxed lg:ml-auto">
                {t(
                  'Seguros de auto, vida, salud y mascotas para tu familia. Agentes bilingüe que entienden tu comunidad, sin importar tu estatus migratorio.',
                  'Independent agent comparing 10+ carriers for auto, life, health, pet, and business insurance. Personalized guidance and annual policy review included. Free quote.',
                  'Seguros de carro, vida, saude e pet para sua familia. Agente independente que compara 10+ seguradoras. Orientacao personalizada e revisao anual inclusa. Cotacao gratis.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap gap-4 items-center lg:justify-end">
                <button onClick={() => openQuote(undefined, 'hero')} className="px-6 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-all shadow-lg active:scale-95 flex items-center gap-2 min-h-[44px]">
                  <span>{t('Iniciar Cotizacion Inmediata', 'Get My Free Quote', 'Iniciar Cotacao Imediata')}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a className="group inline-flex items-center gap-2 text-xs sm:text-sm text-white/95 hover:text-white font-light tracking-wide underline underline-offset-8 decoration-white/50 hover:decoration-white transition-all" href="#coberturas-destacadas">
                  <span>{t('Explorar Coberturas', 'See Coverage Options', 'Explorar Coberturas')}</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 lg:justify-end">
            <div className="flex items-center gap-2">
              {HERO_VIDEOS.map((_, i) => (
                <button key={i} onClick={() => goToVideo(i)} aria-label={`Video ${i + 1}`} className="inline-flex items-center justify-center w-11 h-11">
                  <span className={`rounded-full transition-all duration-300 ${i === heroIndex ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Trust Stats Bar ── */}
      <div className="relative z-10 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.10)] border-b border-slate-100">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {(isPt ? TRUST_STATS_PT : isEn ? TRUST_STATS_EN : TRUST_STATS_ES).map(({ value, label }, i) => (
              <div
                key={label}
                className={`flex flex-col items-center justify-center py-7 px-6 text-center ${i % 2 === 0 ? 'border-r border-slate-100' : ''} ${i < 2 ? 'border-b border-slate-100 lg:border-b-0' : ''} lg:border-r lg:last:border-r-0`}
              >
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">{value}</span>
                <span className="text-xs text-slate-500 mt-1.5 font-medium uppercase tracking-widest">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Featured Coverage Lines ── */}
      <section className="py-20 bg-[#fafbfa] border-t border-stone-200/70" id="coberturas-destacadas">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">{t('Coberturas mas solicitadas', 'Our most requested coverages', 'Coberturas mais solicitadas')}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-normal text-slate-900 tracking-tight leading-tight mt-2">
              {isPt ? <>Protecao real para{' '}<span className="font-editorial-italic font-normal">o que mais importa</span></> : isEn ? <>Real protection for{' '}<span className="font-editorial-italic font-normal">what matters most</span></> : <>Proteccion real para{' '}<span className="font-editorial-italic font-normal">lo que mas importa</span></>}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-3">
              {t('Sin tecnicismos. Sin letra chica. Cada seguro explicado en espanol, con un asesor que entiende tu situacion.', 'No jargon. No fine print surprises. Every policy explained in plain language by a bilingual agent who understands your situation.', 'Sem termos tecnicos. Sem letras miudas. Cada seguro explicado em portugues, com um assessor que entende sua situacao.')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card – Auto */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/hero3.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Compara 10+ aseguradoras', 'Compare 10+ carriers', 'Compare 10+ seguradoras')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro de Auto', 'Car Insurance', 'Seguro de Carro')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('La mayoria paga el aumento de su seguro sin cuestionar. Comparamos 10 o mas aseguradoras por ti en 5 minutos y revisamos tu poliza cada ano. Sin costo para ti.', 'Rates hit a 47-year high. Most drivers pay the increase without ever shopping around. We compare 10+ carriers for your exact situation in 5 minutes — and check back every year.', 'A maioria paga o aumento do seguro sem questionar. Comparamos 10 ou mais seguradoras por voce em 5 minutos e revisamos sua apolice todo ano. Sem custo para voce.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Comparamos 10 ou mais seguradoras por voce', 'Revisao anual da sua apolice inclusa', 'Atendimento em portugues em todo o processo', 'ITIN e carteira estrangeira aceitos'] : isEn ? ['We shop 10+ carriers so you don\'t have to', 'Annual rate review, every 12 months', 'Someone in your corner when you file a claim', 'No credit check, no commitment'] : ['Comparamos 10 o mas aseguradoras por ti', 'Revision anual de tu poliza incluida', 'Atencion en espanol en todo el proceso', 'ITIN y licencia extranjera aceptados']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/auto')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Auto', 'card_auto')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar gratis', 'Check my rate — free', 'Cotar gratis')} <span className="text-sm">→</span></button>
                </div>
              </div>
            </div>

            {/* Card – Mascotas */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/mascotas-card.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Reembolso hasta 90%', 'Up to 90% reimbursement', 'Reembolso ate 90%')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro de Mascotas', 'Pet Insurance', 'Seguro Pet')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('Una cirugia de emergencia veterinaria puede costar entre $1,500 y $5,000 (CareCredit, 2024). Lleva a tu mascota a cualquier veterinario con licencia en EE.UU., sin red restringida. Pagas la factura y recibes hasta el 90% de reembolso. Sujeto a terminos y condiciones.', 'An emergency vet surgery can cost $1,500 to $5,000 (CareCredit, 2024). Visit any licensed vet in the U.S. or Canada, pay the bill, and get up to 90% back. No network restrictions. We help you choose the right reimbursement level. Subject to terms and conditions.', 'Uma cirurgia veterinaria de emergencia pode custar de $1.500 a $5.000 (CareCredit, 2024). Leve seu pet a qualquer veterinario licenciado nos EUA, sem rede restrita. Voce paga a conta e recebe ate 90% de reembolso. Sujeito a termos e condicoes.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Ate 90% de reembolso em despesas cobertas', 'Qualquer veterinario licenciado nos EUA ou Canada', 'Cobre acidentes, doencas, dental e medicamentos', 'Envie seus sinistros online em minutos'] : isEn ? ['Up to 90% reimbursement on covered expenses', 'Any licensed vet in the U.S. and Canada', 'Covers accidents, illness, dental and prescriptions', 'Submit claims online in minutes'] : ['Hasta el 90% de reembolso en gastos cubiertos', 'Cubre consultas, cirugias, vacunas y medicamentos', 'Cualquier veterinario con licencia en EE.UU. o Canada', 'Envia tus reclamos en linea en minutos']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/mascotas')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  {isFetchEligible ? (
                    <a href={FETCH_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar Mascotas', 'Quote Pet Insurance', 'Cotar Seguro Pet')} <span className="text-sm">→</span></a>
                  ) : (
                    <button onClick={() => openQuote('Mascotas', 'card_mascotas')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar Mascotas', 'Quote Pet Insurance', 'Cotar Seguro Pet')} <span className="text-sm">→</span></button>
                  )}
                </div>
              </div>
            </div>

            {/* Card – Vida */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/vida.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Hasta $300k sin examen medico', 'Up to $300k, no medical exam', 'Ate $300k sem exame medico')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro de Vida', 'Life Insurance', 'Seguro de Vida')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('El 72% de los latinos calcula el precio cinco veces mas caro de lo que es (LIMRA). Una persona sana de 30 anos paga alrededor de $30/mes por $500,000 de cobertura. Y si te enferman antes, puedes usar el dinero mientras sigues vivo. Sujeto a terminos y condiciones.', 'More affordable than most people expect. A healthy 30-year-old can get $500,000 in coverage for around $30 a month. We compare term and permanent life options from multiple carriers. Subject to terms and conditions.', '72% dos latinos estimam o preco cinco vezes mais caro do que realmente e (LIMRA). Uma pessoa saudavel de 30 anos paga cerca de $30/mes por $500.000 de cobertura. E se voce adoecer antes, pode usar o dinheiro em vida. Sujeito a termos e condicoes.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Opcoes temporarias e permanentes disponiveis', 'Living Benefits: o dinheiro voce usa em vida se adoecer', 'Beneficiarios em qualquer pais do mundo', 'ITIN aceito, sem exame medico em muitos planos'] : isEn ? ['Term and permanent life options available', 'Living benefits available on qualifying policies', 'Coverage stays with you even if you change jobs', 'Licensed agent explains your options in plain English'] : ['Term y permanente: te explicamos cual te conviene', 'Living Benefits: el dinero lo usas tu si te enferman', 'Beneficiarios en cualquier pais del mundo', 'ITIN aceptado, sin examen medico en muchos planes']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/vida')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Vida', 'card_vida')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar gratis →', 'Explore Life Insurance →', 'Cotar gratis →')}</button>
                </div>
              </div>
            </div>

            {/* Card – Comercial */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/comercial-negocio.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('PyMEs y Corporativos', 'SMBs & Enterprises', 'PMEs e Corporativos')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro de Negocio', 'Business Insurance', 'Seguro Empresarial')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('Una demanda puede vaciarte las cuentas, aunque tengas LLC. Comparamos multiples aseguradoras para proteger tu negocio por lo que realmente vale, en espanol, desde el primer dia. Sujeto a terminos y condiciones.', 'One defended lawsuit costs $75,000+ on average, even when you win. We compare multiple carriers for your specific industry so you know exactly what you\'re covered for. Subject to terms and conditions.', 'Um processo pode esvaziar suas contas, mesmo com LLC. Comparamos varias seguradoras para proteger seu negocio pelo que realmente vale, em portugues, desde o primeiro dia. Sujeito a termos e condicoes.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Responsabilidade Civil (GL), BOP e Workers Comp', 'COI em menos de 24 horas para landlords e contratos', 'ITIN ou EIN aceitos', 'Workers Comp quando voce contrata seu primeiro funcionario'] : isEn ? ['GL, BOP, Workers Comp compared across carriers', 'COI issued in under 24 hours', 'Coverage for every industry — restaurants to contractors', 'One agent for all your business coverage needs'] : ['Responsabilidad Civil (GL), BOP y Workers Comp', 'COI en menos de 24 horas para landlords y contratos', 'ITIN o EIN aceptados', 'Workers Comp cuando contratas tu primer empleado']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/comercial')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Comercial', 'card_comercial')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar gratis →', 'Protect My Business →', 'Cotar gratis →')}</button>
                </div>
              </div>
            </div>

            {/* Card – Auto Comercial */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/comercial.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Vans, camiones y flotas', 'Vans, trucks & fleets', 'Vans, caminhoes e frotas')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro Auto Comercial', 'Commercial Auto Insurance', 'Seguro Auto Comercial')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('Tu negocio tambien necesita proteccion en el camino. Si utilizas vehiculos para trabajar, te ayudamos a encontrar opciones de seguro segun tu actividad, los conductores y el uso de cada vehiculo. Desde una van hasta una flota de camiones, comparamos coberturas para las necesidades de tu operacion. Coberturas sujetas a disponibilidad, evaluacion y condiciones de la poliza.', 'Personal auto policies do not cover business use. If your employees or drivers use vehicles for work, your personal policy may not cover a claim. We help you find the right commercial auto coverage.', 'Seu negocio tambem precisa de protecao na estrada. Se voce usa veiculos para trabalhar, ajudamos a encontrar opcoes de seguro conforme sua atividade, os motoristas e o uso de cada veiculo. De uma van a uma frota de caminhoes, comparamos coberturas para as necessidades da sua operacao. Coberturas sujeitas a disponibilidade, avaliacao e condicoes da apolice.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Opcoes para vans, pickups, caminhoes e frotas', 'Seguros para empreiteiros, servicos, entregas e mudancas', 'Avaliacao dos veiculos e motoristas do seu negocio'] : isEn ? ['Covers vans, trucks, fleets and gig drivers', 'Hired and Non-Owned Auto (HNOA) coverage available', 'Business liability for work-related vehicle incidents', 'One contact for all claims and renewals'] : ['Opciones para vans, pickups, camiones y flotas', 'Seguros para contratistas, servicios, entregas y mudanzas', 'Evaluacion de los vehiculos y conductores de tu negocio']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/auto-comercial')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('AutoComercial', 'card_auto_comercial')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar ahora', 'Get a Quote', 'Cotar agora')} <span className="text-sm">→</span></button>
                </div>
              </div>
            </div>

            {/* Card – Salud */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/salud.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Planes individuales y familiares', 'Individual & family plans', 'Planos individuais e familiares')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro de Salud', 'Health Insurance', 'Plano de Saude')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('Cuidar de ti y de tu familia empieza por conocer tu cobertura. Te ayudamos a revisar que incluye cada plan, que medicos puedes visitar y cuanto pagarias por la atencion.', 'We help you find a plan that fits your needs and your budget. Whether you need individual, family or small group coverage, we compare plans from multiple carriers and walk you through your options at no cost.', 'Cuidar de voce e da sua familia comeca por conhecer sua cobertura. Ajudamos voce a revisar o que cada plano inclui, quais medicos pode visitar e quanto pagaria pelo atendimento.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Opcoes individuais e familiares', 'Alternativas sem SSN, conforme requisitos do plano', 'Orientacao sobre consultas, medicamentos e hospitalizacao'] : isEn ? ['Individual, family and small group plans', 'ACA marketplace and private plan options', 'Side-by-side plan comparison at no cost', 'Annual review to make sure your plan still fits'] : ['Opciones individuales y familiares', 'Alternativas sin SSN, segun los requisitos del plan', 'Orientacion sobre consultas, medicamentos y hospitalizacion']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                  {!isEn && <p className="text-xs text-slate-400 font-light pt-3">{isPt ? 'Beneficios e disponibilidade conforme o produto.' : 'Beneficios y disponibilidad segun el producto.'}</p>}
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/salud')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Salud', 'card_salud')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Ver Planes de Salud', 'View Health Plans', 'Ver Planos de Saude')} <span className="text-sm">→</span></button>
                </div>
              </div>
            </div>

            {/* Card – Dental */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/dental.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Cobertura preventiva incluida', 'Preventive care included', 'Cobertura preventiva inclusa')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro Dental', 'Dental Insurance', 'Seguro Dental')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('Una endodoncia puede costar entre $1,000 y $1,500. Un implante dental, entre $3,000 y $5,000 (FAIR Health / Delta Dental). El 74% de adultos hispanos evita el dentista por el costo. Te ayudamos a encontrar un plan que cubra desde limpiezas preventivas hasta procedimientos mayores. Sujeto a terminos y condiciones.', 'A root canal can cost $1,000 to $1,500. A dental implant, $3,000 to $5,000 without coverage (FAIR Health / Delta Dental). Preventive care today prevents expensive procedures tomorrow. We help you find affordable dental plans that cover cleanings, basic and major procedures. Subject to terms and conditions.', 'Um canal pode custar de $1.000 a $1.500. Um implante dental, de $3.000 a $5.000 (FAIR Health / Delta Dental). 74% dos adultos hispanos evita o dentista pelo custo. Ajudamos voce a encontrar um plano que cubra desde limpezas preventivas ate procedimentos maiores. Sujeito a termos e condicoes.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Limpeza preventiva inclusa, sem periodo de carencia', 'Tratamentos maiores com franquia baixa', 'Toda a familia em um unico plano'] : isEn ? ['Preventive cleanings with no waiting period', 'Basic and major procedure coverage included', 'Individual and family plans available', 'ITIN accepted, no SSN required'] : ['Limpieza preventiva incluida, sin periodo de espera', 'Tratamientos mayores con deducible bajo', 'Toda la familia en un solo plan']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/dental')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Dental', 'card_dental')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Cotizar Dental', 'Quote Dental', 'Cotar Dental')} <span className="text-sm">→</span></button>
                </div>
              </div>
            </div>

            {/* Card – Paquete */}
            <div className="group bg-white rounded-[28px] overflow-hidden shadow-sm border border-stone-200/70 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
              <div className="relative h-52 w-full overflow-hidden bg-slate-800">
                <video src="/videos/paquete.mp4" data-card-video autoPlay muted loop playsInline preload="metadata" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <span className="absolute bottom-4 right-4 text-xs font-medium text-white/90 bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-sm">{t('Descuento por combinar', 'Multi-policy discount', 'Desconto por combinar')}</span>
              </div>
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow">
                <div className="space-y-3">
                  <h3 className="text-2xl font-normal text-slate-900 tracking-tight">{t('Seguro Hogar y Auto', 'Home and Auto Bundle', 'Seguro Casa e Carro')}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-light">{t('El landlord cubre las paredes. Tus cosas, no. Tus pertenencias valen en promedio entre $20,000 y $30,000 (Insurance Information Institute). Combina renters + auto con la misma aseguradora y accede a descuentos por paquete. Sujeto a terminos y condiciones.', 'Your landlord\'s policy covers the walls. Not your stuff. The average renter owns $20,000 to $30,000 in personal belongings (Insurance Information Institute). Bundle renters + auto with one carrier and unlock multi-policy discounts. Subject to terms and conditions.', 'O landlord cobre as paredes. Suas coisas, nao. Seus pertences valem em media entre $20.000 e $30.000 (Insurance Information Institute). Combine renters + auto com a mesma seguradora e tenha desconto por pacote. Sujeito a termos e condicoes.')}</p>
                  <ul className="space-y-2 text-sm text-slate-600 pt-2">
                    {(isPt ? ['Desconto por combinar renters + auto em uma seguradora', 'Cobre roupas, laptop e moveis, nao so as paredes', 'Sem SSN, aceita ITIN'] : isEn ? ['Homeowners, renters and condo options available', 'Bundle discount applied to both policies', 'Independent agent shops multiple carriers', 'One contact for both policies and claims'] : ['Descuento por combinar renters + auto en una aseguradora', 'Cubre ropa, laptop y muebles, no solo las paredes', 'Sin SSN, acepta ITIN']).map(b => (
                      <li key={b} className="flex items-center gap-2"><svg className="w-4 h-4 text-navy-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>{b}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-6 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 justify-between">
                  <Link href={l('/seguros/paquete-casa-auto')} className="px-4 py-3 rounded-full border border-slate-200 hover:border-slate-400 text-slate-600 hover:text-slate-900 text-xs font-semibold inline-flex items-center gap-1 transition-all min-h-[44px]">{t('Ver detalle →', 'View details →', 'Ver detalhes →')}</Link>
                  <button onClick={() => openQuote('Paquete', 'card_paquete')} className="px-5 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm min-h-[44px]">{t('Armar mi Paquete', 'Build My Bundle', 'Montar meu Pacote')} <span className="text-sm">→</span></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className="py-20 lg:py-28 bg-white border-t border-stone-100" id="por-que-aegis">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-600">{t('Por que elegirnos', 'Why choose us', 'Por que nos escolher')}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-normal text-slate-900 tracking-tight leading-tight mt-3">
              {isPt ? <>Seguros que entendem{' '}<span className="font-editorial-italic font-normal">sua comunidade</span></> : isEn ? <>Here when you<br /><span className="font-editorial-italic font-normal">need us most.</span></> : <>Seguros que entienden{' '}<span className="font-editorial-italic font-normal">tu comunidad</span></>}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(isPt ? [
              { icon: Globe, title: 'Atendimento em portugues', desc: 'Atendemos voce completamente em portugues. Sem tradutores, sem mal-entendidos. Seu assessor fala seu idioma do inicio ao fim.' },
              { icon: Lock, title: 'Sua privacidade, protegida', desc: 'Suas informacoes pessoais nunca sao compartilhadas com terceiros nem agencias governamentais sem seu consentimento explicito.' },
              { icon: ShieldCheck, title: 'Sem SSN para cotar', desc: 'Cote sem numero de seguro social. Aceitamos ITIN e trabalhamos com familias em todas as situacoes migratorias.' },
              { icon: Heart, title: 'Comunidade em primeiro lugar', desc: 'Entendemos os desafios de construir uma vida em um pais novo. Estamos aqui para proteger o que voce conquistou com tanto esforco.' },
            ] : isEn ? [
              { icon: Globe, title: 'We Work For You', desc: 'A captive agent has one company to sell. We compare 10+ carriers and bring you the best option — at no extra cost to you.' },
              { icon: Lock, title: '100% Private', desc: 'Your information is never shared with third parties without your consent. HIPAA compliant and fully regulated.' },
              { icon: ShieldCheck, title: 'Annual Policy Review', desc: 'Rates go up. Life changes. We review your policy every 12 months — at no cost — to make sure your coverage still fits.' },
              { icon: CreditCard, title: 'No Credit Check to Quote', desc: 'Getting a quote doesn\'t affect your credit score and doesn\'t require a credit history. Just answer a few questions and see your options.' },
            ] : [
              { icon: Globe, title: 'Agentes 100% bilingue', desc: 'Te atendemos completamente en espanol. Sin traductores, sin malentendidos. Tu asesor habla tu idioma de principio a fin.' },
              { icon: Lock, title: 'Tu privacidad, protegida', desc: 'Tu informacion personal nunca se comparte con terceros ni agencias gubernamentales sin tu consentimiento explicito.' },
              { icon: ShieldCheck, title: 'Sin SSN para cotizar', desc: 'Cotiza sin numero de seguro social. Aceptamos ITIN y trabajamos con familias en todas las situaciones migratorias.' },
              { icon: Heart, title: 'Comunidad primero', desc: 'Entendemos los desafios de construir una vida en un pais nuevo. Estamos aqui para proteger lo que con tanto esfuerzo has logrado.' },
            ]).map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-navy-50 rounded-[24px] p-7 flex flex-col gap-4">
                <div className="w-11 h-11 rounded-2xl bg-white border border-navy-100 flex items-center justify-center shadow-sm"><Icon className="w-5 h-5 text-slate-800" aria-hidden="true" /></div>
                <div><h3 className="text-sm font-semibold text-slate-900">{title}</h3><p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-20 bg-white border-t border-stone-100" id="testimonios">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="text-xs uppercase tracking-widest font-semibold text-slate-600">{t('Lo que dicen nuestros clientes', 'What our clients say', 'O que nossos clientes dizem')}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-normal text-slate-900 tracking-tight leading-tight mt-3">
              {isPt ? <>Historias reais de{' '}<span className="font-editorial-italic font-normal">pessoas como voce</span></> : isEn ? <>Real stories from{' '}<span className="font-editorial-italic font-normal">real people</span></> : <>Historias reales de{' '}<span className="font-editorial-italic font-normal">personas como tu</span></>}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(isPt ? [
              { quote: 'Fazia 3 anos que eu pagava a mais no meu seguro de carro. Maria Fernanda encontrou a mesma cobertura por $87 a menos por mes. Tudo em portugues e sem complicacao.', name: 'Carlos R.', type: 'Seguro de Carro', state: 'New Jersey' },
              { quote: 'Nunca pensei que poderia ter seguro de vida sem Social Security. Me explicaram as opcoes com paciencia e hoje minha familia tem protecao.', name: 'Ana M.', type: 'Seguro de Vida', state: 'Florida' },
              { quote: 'Abri meu restaurante e precisava do COI urgente para o lease. Conseguiram em 2 dias. Agora cuidam de todo meu seguro empresarial e da minha caminhonete.', name: 'Jorge L.', type: 'Seguro Empresarial', state: 'Texas' },
            ] : isEn ? [
              { quote: 'I was overpaying on my auto insurance for years. Maria Fernanda found me the same coverage for $87 less per month. The whole process was easy and pressure-free.', name: 'Carlos R.', type: 'Auto Insurance', state: 'New Jersey' },
              { quote: 'I never thought I could get life insurance without a Social Security number. They walked me through every option and now my family is protected.', name: 'Ana M.', type: 'Life Insurance', state: 'Florida' },
              { quote: 'I opened my restaurant and needed a COI fast for the lease. They got it done in 2 days. Now they handle all my business and commercial auto insurance.', name: 'Jorge L.', type: 'Business Insurance', state: 'Texas' },
            ] : [
              { quote: 'Llevaba 3 anos pagando de mas por mi seguro de auto. Maria Fernanda me encontro la misma cobertura por $87 menos al mes. Todo en espanol y sin complicaciones.', name: 'Carlos R.', type: 'Seguro de Auto', state: 'New Jersey' },
              { quote: 'Nunca habia tenido seguro de vida porque pense que necesitaba Social. Me explicaron las opciones con paciencia y hoy mi familia tiene proteccion.', name: 'Ana M.', type: 'Seguro de Vida', state: 'Florida' },
              { quote: 'Abri mi restaurante y necesitaba el COI urgente para el lease. Me lo consiguieron en 2 dias. Ahora tienen todo mi seguro comercial y el de mi camioneta.', name: 'Jorge L.', type: 'Seguro Comercial', state: 'Texas' },
            ]).map(({ quote, name, type, state }) => (
              <div key={name} className="bg-[#fafbfa] rounded-[24px] p-7 flex flex-col justify-between border border-stone-200/60">
                <div>
                  <div className="flex gap-0.5 mb-4">
                    {[1,2,3,4,5].map(i => <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>)}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed font-light">&ldquo;{quote}&rdquo;</p>
                </div>
                <div className="mt-5 pt-4 border-t border-stone-200/60">
                  <p className="text-sm font-semibold text-slate-800">{name}</p>
                  <p className="text-xs text-slate-500">{type} · {state}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-6">{t('Experiencias individuales. Los resultados varian segun perfil y estado. Sujeto a terminos y condiciones.', 'Individual experiences. Results vary by profile and state. Subject to terms and conditions.', 'Experiencias individuais. Os resultados variam conforme perfil e estado. Sujeito a termos e condicoes.')}</p>
        </div>
      </section>

      {/* ── Meet Maria Fernanda ── */}
      <section className="py-20 lg:py-28 bg-navy-50 border-t border-stone-200/60">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Photo / Avatar */}
            <div className="flex justify-center lg:justify-end order-2 lg:order-1">
              <div className="relative">
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-[32px] shadow-xl overflow-hidden">
                  <Image src="/maria-fernanda.jpg" alt="Maria Fernanda" fill className="object-cover object-top" />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl px-4 py-3 shadow-lg border border-stone-200/70 flex items-center gap-2">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                    ))}
                  </div>
                  <span className={`text-[11px] font-semibold text-slate-700 transition-opacity duration-300 ${(isEn || isPt) ? (badgeVisible ? 'opacity-100' : 'opacity-0') : ''}`}>
                    {isPt ? PT_BADGE_TEXTS[badgeIndex] : isEn ? EN_BADGE_TEXTS[badgeIndex] : '200+ familias'}
                  </span>
                </div>
              </div>
            </div>
            {/* Bio */}
            <div className="order-1 lg:order-2">
              <span className="text-xs uppercase tracking-widest font-semibold text-slate-500 mb-3 block">
                {t('Tu asesora', 'Your agent', 'Sua assessora')}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-normal text-slate-900 tracking-tight leading-tight">
                {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).name}
                <br />
                <span className="font-editorial-italic font-normal text-navy-500">
                  {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).subtitle}
                </span>
              </h2>
              <p className="text-xs uppercase tracking-wide text-slate-500 mt-2 mb-5 font-medium">
                {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).title}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-light max-w-lg">
                {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).bio}
              </p>
              <blockquote className="mt-6 border-l-2 border-navy-500 pl-4 text-sm text-slate-700 font-light italic leading-relaxed">
                {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).quote}
              </blockquote>
              <div className="mt-8 flex flex-wrap gap-4 items-center">
                <a
                  href={(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => pushGTMEvent({ event: 'whatsapp_click', source: 'bio_section', page_lang: lang })}
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#25D366] text-white text-sm font-semibold hover:bg-[#1eb857] transition-all shadow-md active:scale-95"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="w-4 h-4" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  {(isPt ? MARIA_BIO_PT : isEn ? MARIA_BIO_EN : MARIA_BIO_ES).cta}
                </a>
                <button onClick={() => openQuote(undefined, 'bio_section')} className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-400 transition-all active:scale-95">
                  {t('O cotiza gratis', 'Or get a free quote', 'Ou cote gratis')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Quote Section ── */}
      <section className="py-20 bg-[#f7faf7]" id="cotizador">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-[32px] p-8 sm:p-12 shadow-sm border border-stone-200/70">
            <div className="max-w-xl mx-auto text-center mb-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-navy-500">{t('Cotizacion Online · Sin SSN · En Espanol', 'FREE QUOTE · NO COMMITMENT · NO CREDIT CHECK', 'Cotacao Online · Sem SSN · Em Portugues')}</span>
              <h3 className="text-2xl sm:text-3xl font-normal text-slate-900 mt-2 tracking-tight">
                {isPt ? <>Sua cotacao{' '}<span className="font-editorial-italic">personalizada</span></> : isEn ? <>Your personalized{' '}<span className="font-editorial-italic">insurance quote</span></> : <>Tu cotizacion{' '}<span className="font-editorial-italic">personalizada</span></>}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                {t('Elige tu seguro, responde unas preguntas rapidas y un asesor bilingue te contacta en 15 minutos.', 'Choose your coverage, answer a few quick questions, and a licensed agent will contact you within 15 minutes.', 'Escolha seu seguro, responda algumas perguntas rapidas e um assessor bilingue entra em contato em 15 minutos.')}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {ALL_INS_TYPES.map(tipo => {
                const Icon = COTIZADOR_ICONS[tipo];
                return (
                  <button key={tipo} onClick={() => openQuote(tipo)} className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border-2 border-slate-200 bg-white hover:border-slate-800 hover:bg-slate-800 hover:text-white text-slate-700 text-sm font-medium transition-all">
                    <Icon weight="duotone" className="w-4 h-4 shrink-0" />
                    {TIPO_LABELS[tipo]}
                  </button>
                );
              })}
            </div>
            <button onClick={() => openQuote(undefined, 'cotizador')} className="w-full py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-all shadow-md active:scale-95 flex items-center justify-center gap-2">
              <span>{t('Iniciar mi cotizacion gratis', 'Get My Free Quote Now', 'Iniciar minha cotacao gratis')}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5"><Lock className="w-3.5 h-3.5 text-navy-500" aria-hidden="true" />{t('Sin SSN, aceptamos ITIN', 'No credit check', 'Sem SSN, aceitamos ITIN')}</span>
              <span>·</span>
              <span>{t('Atencion 100% en espanol', 'No commitment', 'Atendimento 100% em portugues')}</span>
              <span>·</span>
              <span>{t('Sin presiones · Sin spam', 'No spam', 'Sem pressao · Sem spam')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-[#fafbfa] border-t border-stone-200/70" id="faq">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">{t('Claridad & Transparencia', 'Frequently Asked Questions', 'Clareza & Transparencia')}</span>
            <h2 className="text-3xl sm:text-4xl font-normal text-slate-900 tracking-tight leading-tight mt-2">
              {isPt ? <>Perguntas{' '}<span className="font-editorial-italic font-normal">Frequentes</span></> : isEn ? <>Your questions,{' '}<span className="font-editorial-italic font-normal">answered.</span></> : <>Preguntas <span className="font-editorial-italic font-normal">Frecuentes</span></>}
            </h2>
          </div>
          <div className="space-y-4">
            {faqItems.map(({ n, q, a, open }) => (
              <details key={n} className="group bg-white rounded-2xl p-6 border border-stone-200/70 shadow-sm hover:shadow-md transition-all duration-200 open:bg-navy-50/40 open:border-navy-200" open={open}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-semibold text-sm sm:text-base text-slate-900 select-none">
                  <span className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-navy-100 text-navy-500 flex items-center justify-center text-xs font-bold shrink-0">{n}</span>
                    {q}
                  </span>
                  <span className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-open:rotate-45 transition-transform duration-200 text-lg font-light leading-none shrink-0">+</span>
                </summary>
                <p className="text-sm text-slate-600 mt-4 pl-10 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden border-t border-b border-slate-700/60 shadow-2xl" id="contacto">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
        <div className="relative max-w-5xl mx-auto px-6 text-center space-y-6 z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60"></span>
            <span className="text-xs uppercase tracking-widest text-white/80 font-semibold">{t('Sin costo · Sin compromiso · En espanol', 'No cost · No commitment · Free annual review', 'Sem custo · Sem compromisso · Em portugues')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight max-w-3xl mx-auto">
            {isPt ? <>Sua familia merece estar{' '}<span className="font-editorial-italic font-normal text-white/70">protegida hoje</span></> : isEn ? <>Ready to protect<br /><span className="font-editorial-italic font-normal text-white/70">everything you&apos;ve built?</span></> : <>Tu familia merece estar{' '}<span className="font-editorial-italic font-normal text-white/70">protegida hoy</span></>}
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto leading-relaxed font-light">
            {t('Completa el formulario y un asesor en espanol te contacta en 24 horas. Sin presiones, sin letra chica.', 'Fill out the form and a licensed agent will contact you within 24 hours. No pressure, no fine print, no commitment.', 'Preencha o formulario e um assessor em portugues entra em contato em 24 horas. Sem pressao, sem letras miudas.')}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
            <button onClick={() => openQuote(undefined, 'final_cta')} className="px-8 py-3.5 rounded-full bg-white text-slate-900 font-semibold text-xs sm:text-sm hover:bg-slate-100 transition-all shadow-xl active:scale-95 flex items-center gap-2 group">
              <span>{t('Iniciar Cotizacion Inmediata', 'Get My Free Quote', 'Iniciar Cotacao Imediata')}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 text-slate-900" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-[#0a0a0a] text-slate-400 pt-16 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">

            {/* Col 1: Brand */}
            <div className="lg:col-span-1 space-y-5">
              <div><Image src="/logo.png" alt="Maria Fernanda Insurance Consulting" width={160} height={40} className="h-9 w-auto brightness-0 invert" /></div>
              <p className="text-xs text-slate-400 leading-relaxed font-light">
                {t('Agente independiente. Comparamos 10 o mas aseguradoras para encontrar la mejor cobertura para tu familia, sin costo adicional.', 'Independent agent. We compare 10+ carriers to find the best coverage for your family, at no extra cost to you.', 'Agente independente. Comparamos 10 ou mais seguradoras para encontrar a melhor cobertura para sua familia, sem custo adicional.')}
              </p>
              <div className="space-y-1.5 text-xs text-slate-500">
                <p>{t('Agente Independiente con Licencia', 'Licensed Independent Agent', 'Agente Independente Licenciada')}</p>
                <p>New Jersey · License #3002959176 · NPN 21073252</p>
              </div>
              <a href="https://www.instagram.com/insurancebymf_/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="inline-flex text-slate-500 hover:text-white transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
            </div>

            {/* Col 2: Insurance */}
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">{t('Seguros', 'Insurance', 'Seguros')}</h5>
              <ul className="space-y-3 text-xs font-light">
                {[
                  { href: l('/seguros/auto'), label: t('Seguro de Auto', 'Car Insurance', 'Seguro de Carro') },
                  { href: l('/seguros/vida'), label: t('Seguro de Vida', 'Life Insurance', 'Seguro de Vida') },
                  { href: l('/seguros/salud'), label: t('Seguro de Salud', 'Health Insurance', 'Plano de Saude') },
                  { href: l('/seguros/dental'), label: t('Seguro Dental', 'Dental Insurance', 'Seguro Dental') },
                  { href: l('/seguros/mascotas'), label: t('Seguro de Mascotas', 'Pet Insurance', 'Seguro Pet') },
                  { href: l('/seguros/comercial'), label: t('Seguro Comercial', 'Business Insurance', 'Seguro Empresarial') },
                  { href: l('/seguros/paquete-casa-auto'), label: t('Seguro Hogar y Auto', 'Home + Auto Bundle', 'Pacote Casa + Auto') },
                ].map(({ href, label }) => (
                  <li key={href}><Link className="hover:text-white transition-colors" href={href}>{label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Col 3: Resources */}
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">{t('Recursos', 'Resources', 'Recursos')}</h5>
              <ul className="space-y-3 text-xs font-light">
                <li><a className="hover:text-white transition-colors" href="#cotizador">{t('Cotizar gratis', 'Get a Free Quote', 'Cotar gratis')}</a></li>
                <li><a className="hover:text-white transition-colors" href="#faq">{t('Preguntas frecuentes', 'FAQ', 'Perguntas frequentes')}</a></li>
                <li><Link className="hover:text-white transition-colors" href={isPt ? '/es' : isEn ? '/es' : '/en'}>{isPt ? 'Ver en Espanol' : isEn ? 'Ver en Espanol' : 'View in English'}</Link></li>
              </ul>
            </div>

            {/* Col 4: Contact */}
            <div>
              <h5 className="text-xs font-semibold text-white uppercase tracking-wider mb-5">{t('Contacto', 'Contact', 'Contato')}</h5>
              <ul className="space-y-3 text-xs font-light">
                <li>
                  <a href="https://wa.me/19082280973" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    WhatsApp
                  </a>
                </li>
                <li><a href="tel:+19082280973" className="hover:text-white transition-colors">(908) 228-0973</a></li>
                <li><a href="mailto:info@consultingbymf.com" className="hover:text-white transition-colors">info@consultingbymf.com</a></li>
                <li><Link className="hover:text-white transition-colors" href={l('/privacidad')}>{t('Politica de Privacidad', 'Privacy Policy', 'Politica de Privacidade')}</Link></li>
                <li><Link className="hover:text-white transition-colors" href={l('/terminos')}>{t('Terminos de Servicio', 'Terms of Service', 'Termos de Servico')}</Link></li>
              </ul>
            </div>
          </div>

          {/* ── Legal Disclaimer ── */}
          <div className="pt-8 pb-6 border-b border-white/5 text-[10px] text-slate-600 font-light leading-relaxed max-w-5xl">
            {isPt ? (
              <>
                Maria Fernanda Insurance Consulting e uma agente de seguros independente licenciada. Os produtos de seguro sao oferecidos por meio de varias seguradoras e estao sujeitos a revisao de subscricao, aprovacao e disponibilidade conforme o estado. As cotacoes e estimativas de preco exibidas neste site nao constituem ofertas vinculantes de cobertura. Os premios finais sao determinados pela seguradora com base nos fatores de risco individuais. A cobertura esta sujeita aos termos, condicoes, limitacoes e exclusoes da apolice. Nem todos os produtos estao disponiveis em todos os estados. Os valores de economia mencionados representam resultados obtidos por clientes especificos e nao sao resultados garantidos ou tipicos. A economia individual varia conforme o estado, tipo de cobertura, seguradora e perfil de risco pessoal. Licenciada em New Jersey (Licenca #3002959176, NPN 21073252). Licenciada em estados adicionais mediante solicitacao.
              </>
            ) : isEn ? (
              <>
                Maria Fernanda Insurance Consulting is a licensed independent insurance agent. Insurance products are offered through multiple carriers and are subject to underwriting review, approval, and availability by state. Quotes and price estimates shown on this website are not binding offers of coverage. Final premiums are determined by the issuing carrier based on individual risk factors. Coverage is subject to policy terms, conditions, limitations, and exclusions. Not all products are available in all states. Savings figures referenced represent documented savings achieved by specific clients under specific circumstances and are not guaranteed or typical results. Individual savings vary based on state, coverage type, carrier, and personal risk profile. Licensed in New Jersey (License #3002959176, NPN 21073252). Licensed in additional states upon request. This website does not constitute a solicitation in any state where the agent is not licensed. Testimonials reflect individual customer experiences. An independent insurance agent will contact you.
              </>
            ) : (
              <>
                Maria Fernanda Insurance Consulting es una agente de seguros independiente con licencia. Los productos de seguro se ofrecen a traves de multiples aseguradoras y estan sujetos a revision de suscripcion, aprobacion y disponibilidad segun el estado. Las cotizaciones y estimaciones de precio que aparecen en este sitio no son ofertas vinculantes de cobertura. Las primas finales son determinadas por la aseguradora segun el perfil de riesgo individual. La cobertura esta sujeta a los terminos, condiciones, limitaciones y exclusiones de la poliza. Las cifras de ahorro mencionadas representan resultados obtenidos por clientes especificos y no son resultados garantizados ni tipicos. El ahorro individual varia segun el estado, tipo de cobertura, aseguradora y perfil de riesgo personal. Licenciada en New Jersey (Licencia #3002959176, NPN 21073252). Licenciada en estados adicionales disponible a solicitud.
              </>
            )}
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-600 font-light gap-4">
            <div>
              <Link href="/admin/login" className="hover:opacity-60 transition-opacity">©</Link>{' '}
              {new Date().getFullYear()} Maria Fernanda Insurance Consulting. {t('Todos los derechos reservados.', 'All rights reserved.', 'Todos os direitos reservados.')}
            </div>
            <div className="flex items-center gap-4">
              <Link href="/es" className="hover:text-slate-400 transition-colors">Espanol</Link>
              <Link href="/en" className="hover:text-slate-400 transition-colors">English</Link>
              <Link href="/pt" className="hover:text-slate-400 transition-colors">Portugues</Link>
            </div>
          </div>
        </div>
      </footer>

      <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} initialType={quoteType} />
    </>
  );
}
