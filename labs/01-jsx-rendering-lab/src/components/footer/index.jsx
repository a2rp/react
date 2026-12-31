// src/components/footer/index.jsx - Displays the required personal, social, email, and support links.
import {
    FiFacebook,
    FiGithub,
    FiGlobe,
    FiHeart,
    FiLinkedin,
    FiMail,
    FiYoutube,
} from "react-icons/fi";
import { FaCodepen } from "react-icons/fa6";
import { SiBuymeacoffee, SiPatreon } from "react-icons/si";
import styles from "./styles.module.css";

const footerLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", icon: FiGithub },
    {
        label: "Repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: FiGithub,
    },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FaCodepen },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aashishranjan",
        icon: FiLinkedin,
    },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    {
        label: "Donation page",
        href: "https://a2rp-donation-page.netlify.app/",
        icon: FiHeart,
    },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: SiBuymeacoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: SiPatreon },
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
                {footerLinks.map(({ label, href, icon: Icon }) => (
                    <a
                        aria-label={label}
                        data-title={label}
                        href={href}
                        key={label}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                        target={href.startsWith("http") ? "_blank" : undefined}
                    >
                        <Icon aria-hidden="true" />
                    </a>
                ))}
            </nav>
        </footer>
    );
};

export default Footer;
