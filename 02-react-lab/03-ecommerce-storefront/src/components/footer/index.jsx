// index.jsx - adds accessible shop navigation and the shared branded footer links.
import { NavLink } from "react-router-dom";
import {
    TbBrandCodepen,
    TbBrandFacebook,
    TbBrandGithub,
    TbBrandLinkedin,
    TbBrandYoutube,
    TbCoffee,
    TbHeart,
    TbMail,
    TbWorld,
} from "react-icons/tb";
import { config } from "../../config";
import styles from "./styles.module.css";

const destinations = [
    {
        label: "Personal website",
        href: "https://www.ashishranjan.net/",
        icon: <TbWorld />,
    },
    {
        label: "GitHub",
        href: "https://github.com/a2rp",
        icon: <TbBrandGithub />,
    },
    {
        label: "Repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: <TbBrandGithub />,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/aashishranjan",
        icon: <TbBrandLinkedin />,
    },
    {
        label: "Facebook",
        href: "https://www.facebook.com/theash.ashish/",
        icon: <TbBrandFacebook />,
    },
    {
        label: "YouTube",
        href: "https://www.youtube.com/@ashishranjan-ashz",
        icon: <TbBrandYoutube />,
    },
    {
        label: "CodePen",
        href: "https://codepen.io/ash1198",
        icon: <TbBrandCodepen />,
    },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: <TbMail /> },
    {
        label: "Donation page",
        href: "https://a2rp-donation-page.netlify.app/",
        icon: <TbHeart />,
    },
    {
        label: "Buy Me a Coffee",
        href: "https://buymeacoffee.com/a2rp",
        icon: <TbCoffee />,
    },
    {
        label: "Patreon",
        href: "https://www.patreon.com/a2rp",
        icon: <TbHeart />,
    },
];

const Footer = () => (
    <footer className={styles.footer}>
        <div className={styles.topRow}>
            <div className={styles.brand}>
                <img src={config.assets.logo} alt="" />
                <div>
                    <strong>{config.website.name}</strong>
                    <span>{config.website.description}</span>
                </div>
            </div>
            <nav className={styles.navigation} aria-label="Footer navigation">
                <NavLink to="/">Shop</NavLink>
                <NavLink to="/cart">Shopping bag</NavLink>
                <NavLink to="/guide">Project guide</NavLink>
            </nav>
            <div className={styles.copyright}>
                © {new Date().getFullYear()} All rights reserved.
            </div>
            <div className={styles.credit}>
                Built by{" "}
                <a
                    href="https://www.ashishranjan.net/"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Ashish Ranjan
                </a>
            </div>
        </div>
        <nav
            className={styles.socials}
            aria-label="Personal, social, email, and support links"
        >
            {destinations.map(({ label, href, icon }) => {
                const external = href.startsWith("https:");
                return (
                    <a
                        key={label}
                        href={href}
                        aria-label={label}
                        data-title={label}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                    >
                        {icon}
                    </a>
                );
            })}
        </nav>
    </footer>
);

export default Footer;
