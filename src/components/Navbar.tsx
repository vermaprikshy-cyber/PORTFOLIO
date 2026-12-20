import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'dsa', label: 'DSA' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [isWide, setIsWide] = useState(true);
  const [fallbackOpen, setFallbackOpen] = useState(false);

  const supportsPopover =
    typeof HTMLElement !== 'undefined' && Object.hasOwn(HTMLElement.prototype, 'popover');

  // Measure whether inline nav fits cleanly without a brittle fixed breakpoint
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const syncLayout = () => {
      const wasOpen = supportsPopover && menu.matches(':popover-open');
      header.classList.add('is-measuring');
      header.classList.add('is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        setIsWide(true);
        setFallbackOpen(false);
      } else {
        header.classList.remove('is-wide');
        setIsWide(false);
        if (supportsPopover) {
          menu.setAttribute('popover', 'auto');
          if (wasOpen) {
            try {
              menu.showPopover();
            } catch {
              // ignore if already open
            }
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    ro.observe(header);
    return () => ro.disconnect();
  }, [supportsPopover]);

  // Scrollspy aria-current sync (+ IntersectionObserver fallback when native scroll-target-group is unavailable)
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const links = Array.from(menu.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    const supportsNativeScrollspy =
      typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto');

    if (supportsNativeScrollspy) {
      const syncAria = () => {
        const active = menu.querySelector('a:target-current');
        for (const link of links) {
          if (link === active) {
            link.setAttribute('aria-current', 'true');
          } else {
            link.removeAttribute('aria-current');
          }
        }
      };
      syncAria();
      document.addEventListener('scrollend', syncAria);
      return () => document.removeEventListener('scrollend', syncAria);
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const activeId = entry.target.getAttribute('id');
          for (const link of links) {
            const isActive = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('target-current', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => {
    const menu = menuRef.current;
    if (isWide || !menu) return;
    if (supportsPopover && menu.matches(':popover-open')) {
      try {
        menu.hidePopover();
      } catch {
        // ignore
      }
    }
    setFallbackOpen(false);
  };

  return (
    <header ref={headerRef} className={`site-header${isWide ? ' is-wide' : ''}`}>
      <div ref={innerRef} className="header-inner">
        <a className="site-brand" href="#top">
          <span className="brand-mark" aria-hidden="true">
            {portfolio.monogram}
          </span>
          <span>{portfolio.name}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-controls="site-menu"
            aria-expanded={!supportsPopover ? fallbackOpen : undefined}
            {...(supportsPopover
              ? ({ popovertarget: 'site-menu', popovertargetaction: 'toggle' } as Record<string, string>)
              : {})}
            onClick={() => {
              if (!supportsPopover) {
                setFallbackOpen((prev) => !prev);
              }
            }}
          >
            {fallbackOpen && !supportsPopover ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>

          <div
            ref={menuRef}
            id="site-menu"
            className={`site-menu${fallbackOpen ? ' is-open-fallback' : ''}`}
          >
            <ul className="nav-list">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a className="nav-link" href={`#${item.id}`} onClick={closeMenu}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>
      </div>
    </header>
  );
}
