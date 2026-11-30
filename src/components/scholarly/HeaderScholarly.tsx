import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Building2, ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react';
import logoImg from '../../assets/logo-shift-mark.png';
import { CONTACT_URLS, PRODUCT_URLS } from '../../data/portalContent';
import { trackJukuCta, trackParentCta } from '../../utils/gtag';
import '../../styles/portal.css';

type NavMode = 'home' | 'subpage';

const JUKU_PATHS = ['/for-juku', '/service/', '/guide', '/works/'];

const isJukuContextPath = (pathname: string) =>
    JUKU_PATHS.some((prefix) => pathname === prefix || pathname.startsWith(prefix));

const JUKU_SUB_LINKS = [
    { label: '塾向けトップ', to: '/for-juku', exact: true },
    { label: 'HP制作・保守', to: '/service/hp-production' },
    { label: '家庭学習AI導入', to: '/for-juku#ai-partner' },
    { label: '塾DX・開発', to: '/service/dx-development' },
    { label: 'SNS動画', to: '/service/sns-video' },
    { label: 'スポット相談', to: '/service/consulting' },
    { label: '塾経営ガイド', to: '/guide' },
] as const;

const subscribeHash = (onChange: () => void) => {
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
};

export const HeaderScholarly = ({ mode = 'subpage' }: { mode?: NavMode }) => {
    const location = useLocation();
    const [navOpen, setNavOpen] = useState(false);
    const [jukuMenuOpen, setJukuMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const jukuTriggerRef = useRef<HTMLButtonElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // SSRと初回ハイドレーションでハッシュ差分が起きないよう、
    // getServerSnapshot を空文字にし、ハイドレーション後に現在のハッシュを反映する。
    const clientHash = useSyncExternalStore(
        subscribeHash,
        () => location.hash || window.location.hash,
        () => '',
    );

    const normalizedPath = location.pathname.replace(/\/+$/, '') || '/';
    const isHome = mode === 'home' || normalizedPath === '/';
    const inJukuSection = isJukuContextPath(normalizedPath);
    const parentAnchor = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const onDocClick = (event: MouseEvent) => {
            if (!dropdownRef.current) return;
            if (!dropdownRef.current.contains(event.target as Node)) {
                setJukuMenuOpen(false);
            }
        };
        document.addEventListener('mousedown', onDocClick);
        return () => document.removeEventListener('mousedown', onDocClick);
    }, []);

    useEffect(() => {
        document.body.style.overflow = navOpen ? 'hidden' : '';
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                if (jukuMenuOpen) {
                    setJukuMenuOpen(false);
                    jukuTriggerRef.current?.focus();
                    return;
                }
                if (navOpen) {
                    setNavOpen(false);
                    toggleRef.current?.focus();
                }
                return;
            }
            if (event.key !== 'Tab' || !navOpen) return;

            const links = Array.from(navRef.current?.querySelectorAll<HTMLElement>('a[href], button') ?? []);
            const focusable = [toggleRef.current, ...links].filter((item): item is HTMLElement => Boolean(item));
            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        };
        const focusFrame = navOpen
            ? window.requestAnimationFrame(() => navRef.current?.querySelector<HTMLElement>('a[href]')?.focus())
            : 0;
        window.addEventListener('keydown', onKeyDown);
        return () => {
            document.body.style.overflow = '';
            window.removeEventListener('keydown', onKeyDown);
            window.cancelAnimationFrame(focusFrame);
        };
    }, [navOpen, jukuMenuOpen]);

    const closeAll = () => {
        setNavOpen(false);
        setJukuMenuOpen(false);
    };

    const isSubLinkActive = (to: string, exact?: boolean) => {
        if (to.includes('#')) {
            const [path, hash] = to.split('#');
            return normalizedPath === path && clientHash === `#${hash}`;
        }
        if (exact) return normalizedPath === to && clientHash !== '#ai-partner';
        return normalizedPath === to || normalizedPath.startsWith(`${to}/`);
    };

    return (
        <header
            className={`s-header p-header s-header-${mode}${scrolled ? ' is-scrolled' : ''}${navOpen ? ' is-nav-open' : ''}${inJukuSection ? ' has-juku-subnav' : ''}`}
        >
            <div className="s-container p-header-inner">
                <Link to="/" className="s-brand p-brand" onClick={closeAll} aria-label="EduShift トップページへ">
                    <img src={logoImg} alt="" />
                    <span className="s-brand-name">Edu<em>Shift</em></span>
                    <span className="s-brand-sep" aria-hidden="true" />
                    <span className="s-brand-tag">学びの伴走者</span>
                </Link>

                {/* Desktop Navigation: Parent/Student Main Menu + Visually Separated Juku Pill Dropdown */}
                <nav className="p-desktop-nav" aria-label="主要ナビゲーション">
                    <div className="p-nav-parent-group" aria-label="保護者・受験生向けメニュー">
                        <a href={parentAnchor('tools')} className="p-nav-link" onClick={closeAll}>
                            家庭学習AIツール
                        </a>
                        <a href={parentAnchor('scenes')} className="p-nav-link" onClick={closeAll}>
                            活用シーン（中受・高受）
                        </a>
                        <a href={parentAnchor('pricing')} className="p-nav-link" onClick={closeAll}>
                            料金・プラン
                        </a>
                        <a href={parentAnchor('courses')} className="p-nav-link" onClick={closeAll}>
                            AI活用講座
                        </a>
                        <a href={parentAnchor('faq')} className="p-nav-link" onClick={closeAll}>
                            よくある質問
                        </a>
                    </div>

                    <div
                        ref={dropdownRef}
                        className={`p-juku-dropdown${jukuMenuOpen ? ' is-open' : ''}`}
                        onMouseEnter={() => setJukuMenuOpen(true)}
                        onMouseLeave={() => setJukuMenuOpen(false)}
                    >
                        <button
                            ref={jukuTriggerRef}
                            type="button"
                            className={`p-juku-pill${inJukuSection ? ' is-active' : ''}`}
                            aria-expanded={jukuMenuOpen}
                            aria-haspopup="menu"
                            aria-controls="header-juku-menu"
                            onClick={() => setJukuMenuOpen((open) => !open)}
                        >
                            <Building2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>学習塾・教室の先生へ</span>
                            <ChevronDown
                                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${jukuMenuOpen ? 'rotate-180' : ''}`}
                                aria-hidden="true"
                            />
                        </button>

                        <div
                            id="header-juku-menu"
                            role="menu"
                            className="p-juku-popover"
                            aria-label="学習塾・教室向けメニュー"
                        >
                            <p className="p-juku-popover-label">FOR JUKU &amp; EDUCATORS</p>
                            <Link
                                to="/for-juku"
                                role="menuitem"
                                className="p-juku-popover-item"
                                onClick={() => {
                                    trackJukuCta('header_dropdown_juku_top', '/for-juku');
                                    closeAll();
                                }}
                            >
                                <strong>学習塾向けトップ</strong>
                                <span>HP制作・負担ゼロAI導入の全体像</span>
                            </Link>
                            <Link
                                to="/service/hp-production"
                                role="menuitem"
                                className="p-juku-popover-item"
                                onClick={() => {
                                    trackJukuCta('header_dropdown_hp_production', '/service/hp-production');
                                    closeAll();
                                }}
                            >
                                <strong>学習塾特化HP制作</strong>
                                <span>初期¥19,800〜・月額¥980〜更新おまかせ</span>
                            </Link>
                            <Link
                                to="/for-juku#ai-partner"
                                role="menuitem"
                                className="p-juku-popover-item"
                                onClick={() => {
                                    trackJukuCta('header_dropdown_ai_partner', '/for-juku#ai-partner');
                                    closeAll();
                                }}
                            >
                                <strong>負担ゼロの家庭学習AI導入</strong>
                                <span>初期・固定費0円／専用URLを配るだけ</span>
                            </Link>
                            <Link
                                to="/guide"
                                role="menuitem"
                                className="p-juku-popover-item"
                                onClick={() => {
                                    trackJukuCta('header_dropdown_guide', '/guide');
                                    closeAll();
                                }}
                            >
                                <strong>塾集客・運営コラム</strong>
                                <span>小規模塾のHP・DX・AI活用の実践知</span>
                            </Link>
                        </div>
                    </div>
                </nav>

                {/* Mobile Hamburger Toggle */}
                <button
                    ref={toggleRef}
                    type="button"
                    className={`s-nav-toggle p-nav-toggle${navOpen ? ' is-open' : ''}`}
                    aria-label={navOpen ? 'メニューを閉じる' : 'メニューを開く'}
                    aria-expanded={navOpen}
                    aria-controls="portal-mobile-nav"
                    onClick={() => setNavOpen((open) => !open)}
                >
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                    <span aria-hidden="true" />
                </button>
            </div>

            {/* Juku Context Sub-navigation Bar (visible on /for-juku, /service/*, /guide/*, /works/*) */}
            {inJukuSection && (
                <div className="p-juku-subnav" role="region" aria-label="学習塾向けサブナビゲーション">
                    <div className="s-container p-juku-subnav-inner">
                        <div className="p-juku-subnav-links">
                            <span className="p-juku-subnav-badge">学習塾・教室向け</span>
                            {JUKU_SUB_LINKS.map((item) => (
                                <Link
                                    key={item.to}
                                    to={item.to}
                                    className={`p-juku-subnav-link${isSubLinkActive(item.to, 'exact' in item ? item.exact : false) ? ' is-current' : ''}`}
                                    onClick={closeAll}
                                >
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <Link to="/" className="p-juku-subnav-back" onClick={closeAll}>
                            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>保護者・受験生向けトップ</span>
                        </Link>
                    </div>
                </div>
            )}

            {/* Mobile Drawer (2-Axis Separated Navigation) */}
            <nav
                ref={navRef}
                id="portal-mobile-nav"
                className={`p-mobile-drawer${navOpen ? ' is-open' : ''}`}
                aria-label="モバイルナビゲーション"
                aria-hidden={!navOpen}
            >
                <div className="p-mobile-section">
                    <p className="p-mobile-section-label">保護者・受験生向け（家庭学習AI）</p>
                    <div className="p-mobile-links">
                        <a href={parentAnchor('tools')} onClick={closeAll}>家庭学習AIツール</a>
                        <a href={parentAnchor('scenes')} onClick={closeAll}>活用シーン（中学受験・高校受験）</a>
                        <a href={parentAnchor('pricing')} onClick={closeAll}>料金・プラン</a>
                        <a href={parentAnchor('courses')} onClick={closeAll}>オンラインAI活用講座（ストアカ）</a>
                        <a href={parentAnchor('faq')} onClick={closeAll}>よくある質問</a>
                    </div>
                    <div className="mt-3.5 flex flex-col gap-2.5">
                        <a
                            href={PRODUCT_URLS.aiTutorHero}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-mobile-cta-parent !mt-0"
                            onClick={() => {
                                trackParentCta('mobile_drawer_ai_tutor', PRODUCT_URLS.aiTutorHero);
                                closeAll();
                            }}
                        >
                            <span>3教科AI質問『EduShift AIチューター』を試す</span>
                            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </a>
                        <a
                            href={PRODUCT_URLS.studyPlannerHero}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#0b1b3a]/25 bg-white px-4 py-3 text-xs font-bold text-[#0b1b3a] no-underline"
                            onClick={() => {
                                trackParentCta('mobile_drawer_study_planner', PRODUCT_URLS.studyPlannerHero);
                                closeAll();
                            }}
                        >
                            <span>無料で宿題仕分け＆逆算計画を作る</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                    </div>
                </div>

                <div className="p-mobile-section p-mobile-section-juku">
                    <p className="p-mobile-section-label">学習塾・教室の先生へ</p>
                    <div className="p-mobile-links">
                        <Link
                            to="/for-juku"
                            onClick={() => {
                                trackJukuCta('mobile_drawer_juku_top', '/for-juku');
                                closeAll();
                            }}
                        >
                            学習塾向けトップ
                        </Link>
                        <Link
                            to="/service/hp-production"
                            onClick={() => {
                                trackJukuCta('mobile_drawer_hp_production', '/service/hp-production');
                                closeAll();
                            }}
                        >
                            学習塾特化HP制作（初期¥19,800〜）
                        </Link>
                        <Link
                            to="/for-juku#ai-partner"
                            onClick={() => {
                                trackJukuCta('mobile_drawer_ai_partner', '/for-juku#ai-partner');
                                closeAll();
                            }}
                        >
                            負担ゼロの家庭学習AI導入
                        </Link>
                        <Link
                            to="/guide"
                            onClick={() => {
                                trackJukuCta('mobile_drawer_guide', '/guide');
                                closeAll();
                            }}
                        >
                            塾集客・運営コラム
                        </Link>
                    </div>
                    <a
                        href={CONTACT_URLS.jukuGeneral}
                        data-audience="juku"
                        className="p-mobile-cta-juku"
                        onClick={() => {
                            trackJukuCta('mobile_drawer_juku_consult', CONTACT_URLS.jukuGeneral);
                            closeAll();
                        }}
                    >
                        <span>学習塾向け無料相談（30分）</span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                </div>
            </nav>
        </header>
    );
};
