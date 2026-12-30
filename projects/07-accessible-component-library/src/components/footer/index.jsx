/**
 * File: index.jsx
 * Purpose: Show the required two-row copyright and accessible personal/support links.
 */
import {
    TbBrandCodepen,
    TbBrandFacebook,
    TbBrandGithub,
    TbBrandLinkedin,
    TbBrandYoutube,
    TbCoffee,
    TbHeart,
    TbMail,
    TbStar,
    TbWorld,
} from "react-icons/tb";
import styles from "./styles.module.css";

const footerLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/", icon: TbWorld },
    { label: "GitHub", href: "https://github.com/a2rp", icon: TbBrandGithub },
    { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", icon: TbBrandGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: TbBrandLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: TbBrandFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: TbBrandYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: TbBrandCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: TbMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: TbHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: TbCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: TbStar },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.topRow}>
            <p>Copyright © 2026. All rights reserved.</p>
            <p>
                Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            </p>
        </div>
        <nav className={styles.linkRow} aria-label="Personal and support links">
            {footerLinks.map(({ label, href, icon: Icon }) => (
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
