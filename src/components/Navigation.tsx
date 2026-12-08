import React, { useEffect, useState } from 'react';
import {
  Dumbbell,
  Flame,
  Timer,
  PlusSquare,
  Wrench,
  BookOpenCheck,
  CalendarRange,
  Clapperboard,
  HeartPulse,
  Sun,
  Moon,
  Volume2,
  VolumeX,
  MoreHorizontal,
  Settings,
  X,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { LEVEL_META } from '../types/training';
import type { Level, UserPreferences } from '../types/training';

export type NavTab =
  | 'workouts'
  | 'programs'
  | 'movements'
  | 'mobility'
  | 'timer'
  | 'builder'
  | 'studio'
  | 'tools'
  | 'logbook'
  | 'settings';

interface NavigationProps {
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  counts: {
    workouts: number;
    programs: number;
    movements: number;
    mobility: number;
    videosLinked: number;
    logs: number;
  };
}

const NAV_ITEMS: { id: NavTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'workouts', label: 'Antrenmanlar (WOD)', shortLabel: 'WOD', icon: <Flame size={19} /> },
  { id: 'programs', label: '4 Haftalık Program', shortLabel: 'Program', icon: <CalendarRange size={19} /> },
  { id: 'movements', label: 'Hareket Rehberi', shortLabel: 'Hareket', icon: <Dumbbell size={19} /> },
  { id: 'mobility', label: 'Mobilite & Esneme', shortLabel: 'Mobilite', icon: <HeartPulse size={19} /> },
  { id: 'timer', label: 'Box Zamanlayıcı', shortLabel: 'Sayaç', icon: <Timer size={19} /> },
  { id: 'builder', label: 'WOD Oluştur', shortLabel: 'Oluştur', icon: <PlusSquare size={19} /> },
  { id: 'studio', label: 'Hoca Stüdyosu', shortLabel: 'Stüdyo', icon: <Clapperboard size={19} /> },
  { id: 'tools', label: '1RM · Plaka · Sözlük', shortLabel: 'Araçlar', icon: <Wrench size={19} /> },
  { id: 'logbook', label: 'Günlük & PR', shortLabel: 'Günlük', icon: <BookOpenCheck size={19} /> },
  { id: 'settings', label: 'Ayarlar & Sensör', shortLabel: 'Ayarlar', icon: <Settings size={19} /> },
];

const LEVELS: Level[] = ['beginner', 'intermediate', 'experienced', 'expert'];

const MOBILE_PRIMARY_TAB_IDS: NavTab[] = ['workouts', 'programs', 'timer', 'movements'];
const MOBILE_MORE_TAB_IDS: NavTab[] = ['mobility', 'builder', 'studio', 'tools', 'logbook', 'settings'];
const LEVEL_INDEPENDENT_TABS: NavTab[] = ['timer', 'mobility', 'studio', 'tools', 'logbook', 'settings'];

export const Sidebar: React.FC<NavigationProps> = ({
  activeTab,
  onChangeTab,
  preferences,
  onUpdatePreferences,
  counts,
}) => {
  return (
    <aside className="sidebar" aria-label="Ana gezinme">
      <div className="brand-lockup">
        <img
          src="./icon-192.png"
          alt={BRAND_CONFIG.name}
          className="brand-mark"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            objectFit: 'cover',
            border: '1px solid rgba(234, 179, 8, 0.35)',
          }}
        />
        <div>
          <div className="brand-title">{BRAND_CONFIG.name}</div>
          <div className="brand-sub">Çanakkale · Hibrit Kuvvet</div>
        </div>
      </div>

      <nav className="nav-list">
        {NAV_ITEMS.map((item) => {
          const badge =
            item.id === 'workouts'
              ? counts.workouts
              : item.id === 'programs'
                ? counts.programs
                : item.id === 'movements'
                  ? counts.movements
                  : item.id === 'mobility'
                    ? counts.mobility
                    : item.id === 'studio' && counts.videosLinked > 0
                      ? `${counts.videosLinked}`
                      : item.id === 'logbook' && counts.logs > 0
                        ? counts.logs
                        : null;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              type="button"
              className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => onChangeTab(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
              {badge !== null && <span className="nav-badge">{badge}</span>}
            </button>
          );
        })}
      </nav>

      <div className="sidebar-settings">
        <div>
          <span className="setting-label">Ağırlık Standardı</span>
          <div className="segmented cols-2" role="group" aria-label="Ağırlık standardı seçimi">
            <button
              type="button"
              className={`segmented-btn ${preferences.gender === 'male' ? 'active' : ''}`}
              aria-pressed={preferences.gender === 'male'}
              onClick={() => onUpdatePreferences({ gender: 'male' })}
            >
              Erkek
            </button>
            <button
              type="button"
              className={`segmented-btn ${preferences.gender === 'female' ? 'active' : ''}`}
              aria-pressed={preferences.gender === 'female'}
              onClick={() => onUpdatePreferences({ gender: 'female' })}
            >
              Kadın
            </button>
          </div>
        </div>

        <div className="row" style={{ gap: 8 }}>
          <div style={{ flex: 1 }}>
            <span className="setting-label">Birim</span>
            <div className="segmented cols-2" role="group" aria-label="Ağırlık birimi seçimi">
              <button
                type="button"
                className={`segmented-btn ${preferences.unit === 'kg' ? 'active' : ''}`}
                aria-pressed={preferences.unit === 'kg'}
                onClick={() => onUpdatePreferences({ unit: 'kg' })}
              >
                KG
              </button>
              <button
                type="button"
                className={`segmented-btn ${preferences.unit === 'lb' ? 'active' : ''}`}
                aria-pressed={preferences.unit === 'lb'}
                onClick={() => onUpdatePreferences({ unit: 'lb' })}
              >
                LB
              </button>
            </div>
          </div>

          <div>
            <span className="setting-label">Tema</span>
            <button
              type="button"
              id="btn-theme-toggle-desktop"
              className="icon-btn"
              onClick={() =>
                onUpdatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })
              }
              title={
                preferences.theme === 'dark'
                  ? 'Açık Tebeşir temaya geç'
                  : 'Koyu Box temaya geç'
              }
              aria-label={
                preferences.theme === 'dark'
                  ? 'Tema değiştir: Açık Tebeşir temaya geç'
                  : 'Tema değiştir: Koyu Box temaya geç'
              }
            >
              {preferences.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
};

export const MobileHeader: React.FC<{
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  activeTab?: NavTab;
  onOpenSettings?: () => void;
}> = ({ preferences, onUpdatePreferences, activeTab, onOpenSettings }) => (
  <header className="mobile-header">
    <div className="brand-lockup" style={{ padding: 0 }}>
      <img
        src="./icon-192.png"
        alt={BRAND_CONFIG.name}
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          objectFit: 'cover',
          border: '1px solid rgba(234, 179, 8, 0.35)',
        }}
      />
      <span className="brand-title" style={{ fontSize: '1.35rem' }}>
        {BRAND_CONFIG.name}
      </span>
    </div>

    <div className="row" style={{ gap: 6 }}>
      <button
        type="button"
        className="icon-btn"
        onClick={() => onUpdatePreferences({ unit: preferences.unit === 'kg' ? 'lb' : 'kg' })}
        aria-label={`Birim değiştir: KG / LB (aktif: ${preferences.unit.toUpperCase()})`}
        title="Birim değiştir (KG / LB)"
      >
        {preferences.unit.toUpperCase()}
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={() =>
          onUpdatePreferences({ gender: preferences.gender === 'male' ? 'female' : 'male' })
        }
        aria-label={`Ağırlık profili değiştir: Erkek / Kadın (aktif: ${preferences.gender === 'male' ? 'Erkek' : 'Kadın'})`}
        title="Ağırlık profili değiştir (Erkek / Kadın)"
      >
        {preferences.gender === 'male' ? 'E' : 'K'}
      </button>
      <button
        type="button"
        className="icon-btn"
        onClick={() =>
          onUpdatePreferences({ theme: preferences.theme === 'dark' ? 'light' : 'dark' })
        }
        aria-label={
          preferences.theme === 'dark'
            ? 'Tema değiştir: Açık Tebeşir temaya geç'
            : 'Tema değiştir: Koyu Box temaya geç'
        }
        title="Tema değiştir"
      >
        {preferences.theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      {onOpenSettings && (
        <button
          type="button"
          className={`icon-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={onOpenSettings}
          aria-label="Ayarlar ve kişisel sensör verileri"
          aria-current={activeTab === 'settings' ? 'page' : undefined}
          title="Ayarlar & Sensörlerim"
        >
          <Settings size={16} />
        </button>
      )}
    </div>
  </header>
);

export const TopContextBar: React.FC<{
  preferences: UserPreferences;
  onUpdatePreferences: (patch: Partial<UserPreferences>) => void;
  activeTab?: NavTab;
  compact?: boolean;
}> = ({ preferences, onUpdatePreferences, activeTab, compact = false }) => {
  const hideLevelOnMobile = Boolean(
    compact || (activeTab && LEVEL_INDEPENDENT_TABS.includes(activeTab))
  );

  return (
    <div
      className={`top-context-bar ${hideLevelOnMobile ? 'mobile-level-hidden' : ''}`}
      role="region"
      aria-label="Seviye ve hızlı ayarlar"
    >
      <div className="level-strip" role="group" aria-label="Antrenman seviyesi seçimi">
        <span
          className="text-xs muted"
          style={{
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            marginRight: 4,
          }}
        >
          Seviye:
        </span>
        {LEVELS.map((lvl) => {
          const meta = LEVEL_META[lvl];
          const isActive = preferences.level === lvl;
          return (
            <button
              key={lvl}
              id={`level-pill-${lvl}`}
              type="button"
              className={`level-pill ${isActive ? 'active' : ''}`}
              aria-pressed={isActive}
              aria-label={`Seviye ${meta.order}: ${meta.label}`}
              onClick={() => onUpdatePreferences({ level: lvl })}
              title={meta.description}
            >
              <span className="level-pill-num">L{meta.order}</span>
              <span>{meta.label}</span>
            </button>
          );
        })}
      </div>

      <div className="quick-toggles">
        <button
          type="button"
          id="btn-sound-toggle"
          className="icon-btn"
          aria-pressed={preferences.soundEnabled}
          aria-label={preferences.soundEnabled ? 'Ses efektlerini kapat' : 'Ses efektlerini aç'}
          onClick={() => onUpdatePreferences({ soundEnabled: !preferences.soundEnabled })}
          title={preferences.soundEnabled ? 'Sayaç seslerini kapat' : 'Sayaç seslerini aç'}
        >
          {preferences.soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>{preferences.soundEnabled ? 'Ses Açık' : 'Sessiz'}</span>
        </button>
      </div>
    </div>
  );
};

export const MobileBottomNav: React.FC<{
  activeTab: NavTab;
  onChangeTab: (tab: NavTab) => void;
}> = ({ activeTab, onChangeTab }) => {
  const [moreOpen, setMoreOpen] = useState(false);

  const primaryItems = MOBILE_PRIMARY_TAB_IDS.map(
    (id) => NAV_ITEMS.find((item) => item.id === id)!
  );
  const moreItems = MOBILE_MORE_TAB_IDS.map(
    (id) => NAV_ITEMS.find((item) => item.id === id)!
  );
  const isMoreTabActive = MOBILE_MORE_TAB_IDS.includes(activeTab);

  useEffect(() => {
    if (!moreOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMoreOpen(false);
      }
    };
    window.history.pushState({ hcNav: true }, '');
    const handleBack = (event: Event) => {
      event.preventDefault();
      setMoreOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('hybridcamp-back', handleBack);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('hybridcamp-back', handleBack);
    };
  }, [moreOpen]);

  const handleSelectTab = (tab: NavTab) => {
    setMoreOpen(false);
    onChangeTab(tab);
  };

  return (
    <>
      <nav className="mobile-bottom-nav" aria-label="Mobil alt menü">
        {primaryItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`mobile-tab ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              aria-label={item.label}
              onClick={() => handleSelectTab(item.id)}
            >
              {item.icon}
              <span>{item.shortLabel}</span>
            </button>
          );
        })}

        <button
          type="button"
          className={`mobile-tab ${isMoreTabActive || moreOpen ? 'active' : ''}`}
          aria-expanded={moreOpen}
          aria-haspopup="dialog"
          aria-label="Daha fazla menü seçeneği"
          onClick={() => setMoreOpen((open) => !open)}
        >
          <MoreHorizontal size={19} />
          <span>Daha Fazla</span>
        </button>
      </nav>

      {moreOpen && (
        <div
          className="mobile-more-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Diğer uygulama sekmeleri"
          onClick={() => setMoreOpen(false)}
        >
          <div className="mobile-more-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-more-header">
              <div>
                <div className="font-display" style={{ fontSize: '1.25rem', fontWeight: 800, textTransform: 'uppercase' }}>
                  Diğer Bölümler
                </div>
                <div className="text-xs muted">Mobilite, WOD Oluşturucu, Hoca Stüdyosu ve Araçlar</div>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Menüyü kapat"
                onClick={() => setMoreOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-more-grid">
              {moreItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`mobile-more-item ${isActive ? 'active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => handleSelectTab(item.id)}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
