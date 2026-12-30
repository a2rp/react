// index.jsx — renders the required two-row copyright and accessible external links.
import {
    TbBrandCodepen,
    TbBrandFacebook,
    TbBrandGithub,
    TbBrandLinkedin,
    TbBrandPatreon,
    TbBrandYoutube,
    TbCoffee,
    TbFolders,
    TbHeart,
    TbMail,
    TbWorld,
} from "react-icons/tb";

import { config } from "../../config.js";
import styles from "./styles.module.css";

const Footer = () => {
    const { developer } = config;
    const links = [
        { label: "Portfolio", href: developer.links.portfolio, icon: TbWorld },
        { label: "GitHub", href: developer.links.github, icon: TbBrandGithub },
        {
            label: "Repositories",
            href: developer.links.repositories,
            icon: TbFolders,
        },
        { label: "CodePen", href: developer.links.codepen, icon: TbBrandCodepen },
        { label: "LinkedIn", href: developer.links.linkedin, icon: TbBrandLinkedin },
        { label: "Facebook", href: developer.links.facebook, icon: TbBrandFacebook },
        { label: "YouTube", href: developer.links.youtube, icon: TbBrandYoutube },
        { label: "Email", href: developer.links.email, icon: TbMail },
        { label: "Donation page", href: developer.links.donation, icon: TbHeart },
        { label: "Buy Me a Coffee", href: developer.links.coffee, icon: TbCoffee },
        { label: "Patreon", href: developer.links.patreon, icon: TbBrandPatreon },
    ];

    return (
        <footer className={styles.wrapper}>
            <div className={styles.topRow}>
                <p>Copyright © 2026. All rights reserved.</p>
                <p>
                    Built by{" "}
                    <a
                        href={developer.links.portfolio}
                        target="_blank"
                        rel="noreferrer"
                        data-title="Open Ashish Ranjan's website"
                    >
                        {developer.name}
                    </a>
                </p>
            </div>

            <nav className={styles.links} aria-label="Personal and support links">
                {links.map(({ label, href, icon: Icon }) => (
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
};

export default Footer;
