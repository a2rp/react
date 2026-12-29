/* SiteHeader.jsx - Provides the brand, section links, and mobile menu. */
import { useState } from "react";
import { FiArrowRight, FiMenu, FiX } from "react-icons/fi";

const navigationItems = [
    { label: "Foundations", href: "#building-blocks" },
    { label: "Live preview", href: "#live-preview" },
    { label: "Project guide", href: "#project-guide" },
];

const SiteHeader = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="site-header">
            <div className="site-header__inner">
                <a
                    className="brand"
                    href="#top"
                    aria-label="React Foundations Playground, go to top"
                    onClick={closeMenu}
                >
                    <img className="brand__logo" src="/logo.png" alt="" />
                    <span className="brand__copy">
                        <strong>React Foundations</strong>
                        <span>Playground</span>
                    </span>
                </a>

                <nav className="desktop-navigation" aria-label="Main navigation">
                    {navigationItems.map((item) => (
                        <a className="navigation-link" href={item.href} key={item.href}>
                            {item.label}
                        </a>
                    ))}
                </nav>

                <button
                    className="mobile-menu-toggle"
                    type="button"
                    aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isMenuOpen}
                    aria-controls="mobile-navigation"
                    onClick={() => setIsMenuOpen((open) => !open)}
                >
                    {isMenuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
                </button>

                <nav
                    className="mobile-navigation"
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    hidden={!isMenuOpen}
                >
                    {navigationItems.map((item) => (
                        <a
                            className="mobile-navigation__link"
                            href={item.href}
                            key={item.href}
                            onClick={closeMenu}
                        >
                            {item.label}
                            <FiArrowRight aria-hidden="true" />
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default SiteHeader;
