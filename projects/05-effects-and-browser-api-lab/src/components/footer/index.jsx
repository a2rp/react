// index.jsx contains the creator credit and accessible profile and support links.
import { FiCoffee, FiFacebook, FiGlobe, FiHeart, FiMail, FiYoutube } from "react-icons/fi";
import { FaCodepen, FaGithub, FaLinkedinIn, FaPatreon } from "react-icons/fa";
import styles from "./styles.module.css";

const footerLinks = [
    { label: "Website", href: "https://www.ashishranjan.net/", Icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", Icon: FaGithub },
    { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", Icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", Icon: FaLinkedinIn },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", Icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", Icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", Icon: FaCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", Icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", Icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", Icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", Icon: FaPatreon },
];

const Footer = () => (
    <footer className={styles.siteFooter}>
        <div className={styles.footerTop}>
            <span>{"\u00a9"} 2026. All rights reserved.</span>
            <span>
                Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            </span>
        </div>
        <nav className={styles.footerLinks} aria-label="Social and support links">
            {footerLinks.map(({ label, href, Icon }) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    data-title={label}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </footer>
);

export default Footer;
