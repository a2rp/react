// Footer.jsx contains the shared two-row copyright, author, and social links.
import {
    TbBrandCodepen,
    TbBrandFacebook,
    TbBrandGithub,
    TbBrandLinkedin,
    TbBrandYoutube,
    TbCoffee,
    TbHeart,
    TbMail,
    TbBrandPatreon,
    TbWorld,
} from "react-icons/tb";

const footerLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/", icon: <TbWorld /> },
    { label: "GitHub", href: "https://github.com/a2rp", icon: <TbBrandGithub /> },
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
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: <TbBrandCodepen /> },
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
        icon: <TbBrandPatreon />,
    },
];

const Footer = () => (
    <footer className="site-footer">
        <div className="footer-row">
            <p>Copyright © 2026. All rights reserved.</p>
            <p>
                Built by <a href="https://www.ashishranjan.net/">Ashish Ranjan</a>
            </p>
        </div>
        <nav className="footer-links" aria-label="Personal and support links">
            {footerLinks.map(({ label, href, icon }) => (
                <a
                    aria-label={label}
                    data-title={label}
                    href={href}
                    key={label}
                    rel={href.startsWith("http") ? "noreferrer" : undefined}
                    target={href.startsWith("http") ? "_blank" : undefined}
                >
                    {icon}
                </a>
            ))}
        </nav>
    </footer>
);

export default Footer;
