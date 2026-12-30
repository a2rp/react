/* index.jsx - Shows the project credit and accessible owner/support links. */
import {
    FiCoffee,
    FiCodepen,
    FiFacebook,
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
    { label: "Portfolio", href: "https://www.ashishranjan.net/", Icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", Icon: FiGithub },
    { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", Icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: FiLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", Icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", Icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", Icon: FiCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", Icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", Icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", Icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", Icon: FiStar },
];

const Footer = () => (
    <footer className={styles.root}>
        <div className={styles.topRow}>
            <p>Copyright © 2026. All rights reserved.</p>
            <p>
                Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            </p>
        </div>
        <nav aria-label="Social and support links" className={styles.linkRow}>
            {footerLinks.map(({ href, Icon, label }) => (
                <a
                    aria-label={label}
                    className={styles.iconLink}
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

export default Footer;
