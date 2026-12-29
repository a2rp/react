/* Footer.jsx - Shows the project credit and the owner's accessible social links. */
import {
    FiCoffee,
    FiCodepen,
    FiFacebook,
    FiGithub,
    FiGlobe,
    FiHeart,
    FiMail,
    FiStar,
    FiYoutube,
} from "react-icons/fi";
import { FaLinkedinIn } from "react-icons/fa";

const footerLinks = [
    {
        label: "Portfolio",
        href: "https://www.ashishranjan.net/",
        Icon: FiGlobe,
    },
    {
        label: "GitHub",
        href: "https://github.com/a2rp",
        Icon: FiGithub,
    },
    {
        label: "Repositories",
        href: "https://github.com/a2rp?tab=repositories",
        Icon: FiGithub,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aashishranjan",
        Icon: FaLinkedinIn,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/theash.ashish/",
        Icon: FiFacebook,
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@ashishranjan-ashz",
        Icon: FiYoutube,
    },
    {
        label: "CodePen",
        href: "https://codepen.io/ash1198",
        Icon: FiCodepen,
    },
    {
        label: "Email",
        href: "mailto:ash.ranjan09@gmail.com",
        Icon: FiMail,
    },
    {
        label: "Donation page",
        href: "https://a2rp-donation-page.netlify.app/",
        Icon: FiHeart,
    },
    {
        label: "Buy Me a Coffee",
        href: "https://buymeacoffee.com/a2rp",
        Icon: FiCoffee,
    },
    {
        label: "Patreon",
        href: "https://www.patreon.com/a2rp",
        Icon: FiStar,
    },
];

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="site-footer__top">
                <p>Copyright © 2026. All rights reserved.</p>
                <p>
                    Built by{" "}
                    <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
                </p>
            </div>
            <nav className="site-footer__links" aria-label="Social and support links">
                {footerLinks.map(({ label, href, Icon }) => (
                    <a
                        className="icon-link"
                        data-title={label}
                        href={href}
                        key={label}
                        aria-label={label}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel={href.startsWith("http") ? "noreferrer" : undefined}
                    >
                        <Icon aria-hidden="true" />
                    </a>
                ))}
            </nav>
        </footer>
    );
};

export default Footer;
