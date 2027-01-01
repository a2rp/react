// index.jsx - Renders the shared two-row brand footer and accessible social links.
import { FiCoffee, FiFacebook, FiGithub, FiGlobe, FiHeart, FiLinkedin, FiMail, FiYoutube } from "react-icons/fi";
import styles from "./styles.module.css";

const socialLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Support", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
];

export const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.legal}>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
            <span>Built by <a href="https://www.ashishranjan.net/" target="_blank" rel="noopener noreferrer">Ashish Ranjan</a></span>
        </div>
        <nav className={styles.links} aria-label="Social and support links">
            {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} data-title={label} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}>
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </footer>
);
