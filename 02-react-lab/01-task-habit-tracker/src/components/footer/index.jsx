// index.jsx - shared two-row brand footer with accessible icon links.
import {
    FiCoffee,
    FiCodepen,
    FiFacebook,
    FiFolder,
    FiGithub,
    FiHeart,
    FiLinkedin,
    FiMail,
    FiYoutube,
    FiGlobe,
} from "react-icons/fi";
import styles from "./styles.module.css";

const footerLinks = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FiGithub },
    { label: "GitHub repositories", href: "https://github.com/a2rp?tab=repositories", icon: FiFolder },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FiCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiHeart },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.footerTop}>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
            <span>Built by <a href="https://www.ashishranjan.net/" target="_blank" rel="noopener noreferrer">Ashish Ranjan</a></span>
        </div>
        <nav className={styles.footerLinks} aria-label="Social and support links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
                <a
                    className={styles.footerLink}
                    href={href}
                    key={label}
                    aria-label={label}
                    data-title={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </footer>
);

export default Footer;
