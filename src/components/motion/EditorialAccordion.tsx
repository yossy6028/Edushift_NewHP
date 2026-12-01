import { useId, useState } from 'react';

export type AccordionItem = {
    q: string;
    a: string;
};

/**
 * Interruptible smooth FAQ accordion following Transitions.dev's `grid-template-rows: 0fr -> 1fr`
 * recipe and Emil Kowalski's crisp easing / duration standards:
 * - Zero layout-thrashing height measurement
 * - Interruptible mid-animation
 * - Answer text stays present in SSR HTML for SEO/crawlers
 * - Respects prefers-reduced-motion
 */
export const EditorialAccordion = ({ items }: { items: AccordionItem[] }) => {
    const baseId = useId();
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <div className="mt-8 border-t border-[#161614]/12">
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `${baseId}-trigger-${index}`;
                const panelId = `${baseId}-panel-${index}`;

                return (
                    <div key={item.q} className="e-acc-item" data-open={isOpen ? 'true' : 'false'}>
                        <h3 className="m-0">
                            <button
                                id={buttonId}
                                type="button"
                                className="e-acc-trigger"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpenIndex(isOpen ? null : index)}
                            >
                                <span>{item.q}</span>
                                <span className="e-acc-icon" aria-hidden="true">
                                    <svg
                                        viewBox="0 0 16 16"
                                        width="14"
                                        height="14"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        strokeLinecap="round"
                                    >
                                        <line x1="8" y1="3" x2="8" y2="13" />
                                        <line x1="3" y1="8" x2="13" y2="8" />
                                    </svg>
                                </span>
                            </button>
                        </h3>
                        <div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            className="e-acc-panel"
                        >
                            <div className="e-acc-panel-inner">
                                <p className="e-faq-answer">{item.a}</p>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
