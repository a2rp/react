// index.jsx - displays project identity, route links, and accessible creator links.
import { TbBrandCodepen, TbBrandFacebook, TbBrandGithub, TbBrandLinkedin, TbBrandYoutube, TbCoffee, TbHeart, TbMail, TbWorld } from "react-icons/tb";
import styles from "./styles.module.css";

const socials = [
    ["Personal website", "https://www.ashishranjan.net/", <TbWorld />],
    ["GitHub", "https://github.com/a2rp", <TbBrandGithub />],
    ["Repositories", "https://github.com/a2rp?tab=repositories", <TbBrandGithub />],
    ["LinkedIn", "https://www.linkedin.com/in/aashishranjan", <TbBrandLinkedin />],
    ["Facebook", "https://www.facebook.com/theash.ashish/", <TbBrandFacebook />],
    ["YouTube", "https://www.youtube.com/@ashishranjan-ashz", <TbBrandYoutube />],
    ["CodePen", "https://codepen.io/ash1198", <TbBrandCodepen />],
    ["Email", "mailto:ash.ranjan09@gmail.com", <TbMail />],
    ["Donation page", "https://a2rp-donation-page.netlify.app/", <TbHeart />],
    ["Buy Me a Coffee", "https://buymeacoffee.com/a2rp", <TbCoffee />],
    ["Patreon", "https://www.patreon.com/a2rp", <TbHeart />],
];

const Footer = () => <footer className={styles.footer}>
    <div className={styles.meta}><span>© {new Date().getFullYear()} All rights reserved.</span><span>Built by <a href="https://www.ashishranjan.net/" target="_blank" rel="noopener noreferrer">Ashish Ranjan</a></span></div>
    <nav className={styles.socials} aria-label="Personal, social, email, and support links">{socials.map(([label, href, icon]) => <a key={label} href={href} aria-label={label} data-title={label} target={href.startsWith("https:") ? "_blank" : undefined} rel={href.startsWith("https:") ? "noopener noreferrer" : undefined}>{icon}</a>)}</nav>
</footer>;

export default Footer;
