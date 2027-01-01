// Footer - Shows the current year and the shared personal and project links.
import { FiCoffee, FiGithub, FiGlobe, FiHeart, FiLinkedin, FiMail, FiYoutube } from "react-icons/fi";
import styles from "./styles.module.css";

const links = [
    { label: "Personal website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub profile", href: "https://github.com/a2rp", icon: FiGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FiLinkedin },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.legal}>
            <span>© {new Date().getFullYear()} All rights reserved.</span>
            <span>
                Built by{" "}
                <a href="https://www.ashishranjan.net/" target="_blank" rel="noopener noreferrer">
                    Ashish Ranjan
                </a>
            </span>
        </div>
        <nav className={styles.links} aria-label="Personal and support links">
            {links.map(({ label, href, icon: Icon }) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    data-title={label}
                    {...(href.startsWith("https://")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                >
                    <Icon aria-hidden="true" />
                </a>
            ))}
            <a href="https://a2rp-donation-page.netlify.app/" aria-label="Support" data-title="Support" target="_blank" rel="noopener noreferrer">
                <FiHeart aria-hidden="true" />
            </a>
        </nav>
    </footer>
);

export default Footer;
