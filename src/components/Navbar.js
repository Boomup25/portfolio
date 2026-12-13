import { useEffect, useRef, useState } from "react";

import { markPath } from "./sections/harrisonMark";

const navItems = [
  ["Work", "work"], ["AI workflow", "engineering"], ["Services", "services"],
  ["Approach", "approach"], ["About", "about"],
];

export function Arrow() {
  return (
    <svg
      className="link-arrow"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 19 19 5M6 5h13v13" />
    </svg>
  );
}

export function Brand({ onClick, label }) {
  return (
    <a className="brand" href="#home" onClick={onClick} aria-label={label}>
      <svg viewBox="0 0 546 544" width="32" height="32" fill="currentColor" aria-hidden="true">
        <path d={markPath} />
      </svg>
      <span>Colin Harrison</span>
    </a>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsideClick(event) {
      if (!header.current.contains(event.target)) closeMenu();
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        closeMenu();
        toggle.current.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  return (
    <header
      className="site-header"
      ref={header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
    >
      <div className="section-wrap site-header__inner">
        <Brand label="Colin Harrison, home" onClick={closeMenu} />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span />
          <span />
        </button>
        <nav
          id="primary-navigation"
          className={isOpen ? "site-nav site-nav--open" : "site-nav"}
          aria-label="Primary navigation"
        >
          <div className="site-nav__links">
            {navItems.map(([label, id]) => (
              <a key={label} href={"#" + id} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>
          <a className="site-nav__cta" href="#contact" onClick={closeMenu}>
            Let’s talk <Arrow />
          </a>
        </nav>
      </div>
    </header>
  );
}
