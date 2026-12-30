// Footer.jsx keeps the creator details and requested social links consistent.
import {
    FiCoffee,
    FiFacebook,
    FiGlobe,
    FiHeart,
    FiMail,
    FiYoutube,
} from "react-icons/fi";
import { FaCodepen, FaGithub, FaLinkedinIn, FaPatreon } from "react-icons/fa";

const links = [
    { label: "Website", href: "https://www.ashishranjan.net/", icon: FiGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", icon: FaGithub },
    { label: "Repositories", href: "https://github.com/a2rp?tab=repositories", icon: FaGithub },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FaLinkedinIn },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FiFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FiYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FaCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FiMail },
    { label: "Donation page", href: "https://a2rp-donation-page.netlify.app/", icon: FiHeart },
    { label: "Buy Me a Coffee", href: "https://buymeacoffee.com/a2rp", icon: FiCoffee },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: FaPatreon },
];

const Footer = () => (
    <footer className="site-footer">
        <div className="footer-top">
            <span>Copyright © 2026. All rights reserved.</span>
            <span>
                Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            </span>
        </div>
        <nav className="footer-links" aria-label="Social and support links">
            {links.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} aria-label={label} data-title={label}>
                    <Icon aria-hidden="true" />
                </a>
            ))}
        </nav>
    </footer>
);

export default Footer;
