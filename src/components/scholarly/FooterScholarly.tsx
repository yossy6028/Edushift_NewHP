import { Link } from 'react-router-dom';
import logoImg from '../../assets/logo-shift-mark.png';
import { CONTACT_URLS, PRODUCT_URLS, STREET_ACADEMY_TEACHER_URL } from '../../data/portalContent';
import { trackJukuCta, trackParentCta, trackStreetAcademyCta } from '../../utils/gtag';

export const FooterScholarly = ({ mode = 'subpage' }: { mode?: 'home' | 'subpage' }) => {
    const parentAnchor = (hash: string) => (mode === 'home' ? `#${hash}` : `/#${hash}`);

    return (
        <footer className="s-footer p-footer">
            <div className="s-container">
                <div className="s-footer-grid p-footer-grid">
                    <div>
                        <Link to="/" className="s-footer-brand-logo" aria-label="EduShift トップページへ">
                            <img src={logoImg} alt="" />
                            <span className="s-footer-brand-name-text">Edu<em>Shift</em></span>
                        </Link>
                        <p className="p-footer-tagline">学びの伴走者</p>
                        <p className="p-footer-desc">
                            中学受験・高校受験の家庭学習AI支援と、<br />
                            学習塾向けHP制作・負担ゼロAI導入を提供しています。
                        </p>
                    </div>

                    <div>
                        <h5>For Families · 保護者・受験生向け</h5>
                        <ul>
                            <li><Link to="/">家庭学習AIトップ</Link></li>
                            <li>
                                <a
                                    href={PRODUCT_URLS.aiTutorFooter}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                    onClick={() => trackParentCta('footer_ai_tutor', PRODUCT_URLS.aiTutorFooter)}
                                >
                                    3教科AI質問『EduShift AIチューター』<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={PRODUCT_URLS.taskalTop}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                    onClick={() => trackParentCta('footer_taskal', PRODUCT_URLS.taskalTop)}
                                >
                                    国語記述AI添削『Taskal AI』<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href={PRODUCT_URLS.studyPlannerTools}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                    onClick={() => trackParentCta('footer_study_planner', PRODUCT_URLS.studyPlannerTools)}
                                >
                                    宿題仕分け＆計画プランナー<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li><a href={parentAnchor('scenes')}>活用シーン（中受・高受）</a></li>
                            <li><a href={parentAnchor('pricing')}>料金・プラン</a></li>
                            <li><a href={parentAnchor('courses')}>オンラインAI活用講座（ストアカ）</a></li>
                            <li><a href={parentAnchor('faq')}>よくある質問</a></li>
                        </ul>
                    </div>

                    <div>
                        <h5>For Juku · 学習塾・教室向け</h5>
                        <ul>
                            <li>
                                <Link
                                    to="/for-juku"
                                    onClick={() => trackJukuCta('footer_juku_top', '/for-juku')}
                                >
                                    学習塾向けトップ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/service/hp-production"
                                    onClick={() => trackJukuCta('footer_hp_production', '/service/hp-production')}
                                >
                                    学習塾特化HP制作・保守
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/for-juku#ai-partner"
                                    onClick={() => trackJukuCta('footer_ai_partner', '/for-juku#ai-partner')}
                                >
                                    家庭学習AIパートナー制度
                                </Link>
                            </li>
                            <li><Link to="/service/dx-development">塾DX・専用ツール開発</Link></li>
                            <li><Link to="/service/sns-video">SNS動画広告制作サポート</Link></li>
                            <li><Link to="/service/consulting">スポット経営・AI相談</Link></li>
                            <li><Link to="/guide">塾集客・運営ガイド</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h5>Company &amp; Legal</h5>
                        <ul>
                            <li><a href={parentAnchor('about-edushift')}>開発・運営者情報</a></li>
                            <li><Link to="/works/ys-kokugo">HP制作実績（YS国語）</Link></li>
                            <li><Link to="/business-law">特定商取引法に基づく表記</Link></li>
                            <li><Link to="/privacypolicy">プライバシーポリシー</Link></li>
                            <li>
                                <a href={CONTACT_URLS.jukuGeneral} data-audience="juku">
                                    お問い合わせ（メール）
                                </a>
                            </li>
                            <li>
                                <a
                                    href={STREET_ACADEMY_TEACHER_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                    onClick={() =>
                                        trackStreetAcademyCta(
                                            'footer_streetacademy_teacher',
                                            STREET_ACADEMY_TEACHER_URL,
                                        )
                                    }
                                >
                                    ストアカ講師ページ<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://note.com/katsu_yossy"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                >
                                    note<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                            <li>
                                <a
                                    href="https://x.com/YSTConsulting"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="s-footer-ext"
                                >
                                    X (@YSTConsulting)<span aria-hidden="true">↗</span>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="s-footer-bottom">
                    <span>© 2026 EduShift — All rights reserved.</span>
                    <span>〒150-0021 東京都渋谷区恵比寿西2-4-8 ウィンド恵比寿ビル8F · info@edu-shift.com</span>
                </div>
            </div>
        </footer>
    );
};
