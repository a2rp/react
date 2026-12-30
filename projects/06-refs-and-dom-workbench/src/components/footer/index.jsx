/**
 * File: src/components/footer/index.jsx
 * Purpose: Render the standard two-row copyright, author, and social footer.
 */
import {
    FiCoffee,
    FiCodepen,
    FiFacebook,
    FiFolder,
    FiGithub,
    FiGlobe,
    FiHeart,
    FiLinkedin,
    FiMail,
    FiStar,
    FiYoutube,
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
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FiStar },
];

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerTop}>
                <p>Copyright © 2026. All rights reserved.</p>
                <p>
                    Built by{" "}
                    <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
                </p>
            </div>
            <nav className={styles.footerLinks} aria-label="Personal and support links">
                {footerLinks.map(({ href, icon: Icon, label }) => (
                    <a
                        aria-label={label}
                        className={styles.footerLink}
                        data-title={label}
                        href={href}
                        key={label}
                        rel={href.startsWith("https://") ? "noreferrer" : undefined}
                        target={href.startsWith("https://") ? "_blank" : undefined}
                    >
                        <Icon aria-hidden="true" />
                    </a>
                ))}
            </nav>
        </footer>
    );
};

export default Footer;
