// footer/index.jsx - renders the shared brand footer and its accessible link row.
import { FiCoffee, FiGithub, FiHeart, FiLinkedin, FiMail, FiYoutube } from "react-icons/fi";
import styles from "./styles.module.css";

const FOOTER_LINKS = [
    { href: "https://www.ashishranjan.net/", label: "Personal website", icon: FiHeart },
    { href: "https://github.com/a2rp", label: "GitHub", icon: FiGithub },
    { href: "https://www.linkedin.com/in/aashishranjan", label: "LinkedIn", icon: FiLinkedin },
    { href: "https://www.youtube.com/@ashishranjan-ashz", label: "YouTube", icon: FiYoutube },
    { href: "mailto:ash.ranjan09@gmail.com", label: "Email", icon: FiMail, external: false },
    { href: "https://a2rp-donation-page.netlify.app/", label: "Support the project", icon: FiHeart },
    { href: "https://buymeacoffee.com/a2rp", label: "Buy Me a Coffee", icon: FiCoffee },
    { href: "https://www.patreon.com/a2rp", label: "Patreon", icon: FiHeart },
];

export const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.footerTop}>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
            <span>
                Built by{" "}
                <a href="https://www.ashishranjan.net/" target="_blank" rel="noopener noreferrer">
                    Ashish Ranjan
                </a>
            </span>
        </div>
        <nav className={styles.footerLinks} aria-label="Social and support links">
            {FOOTER_LINKS.map(({ href, label, icon: Icon, external = true }) => (
                <a
                    key={label}
                    className={styles.footerLink}
                    href={href}
                    aria-label={label}
                    data-title={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </footer>
);

export default Footer;
