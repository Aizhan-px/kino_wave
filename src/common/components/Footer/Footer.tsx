import GitHubIcon from "@mui/icons-material/GitHub"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import TelegramIcon from "@mui/icons-material/Telegram"
import s from "./Footer.module.css"

const SOCIALS = [
    { label: "GitHub", href: "https://github.com/Aizhan-px", Icon: GitHubIcon },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aizhanmysakanova/", Icon: LinkedInIcon },
    { label: "Telegram", href: "https://t.me/Jan77888", Icon: TelegramIcon },
]

export const Footer = () => (
    <footer className={s.footer}>
        <p className={s.socialTitle}>More about me</p>

        <ul className={s.socials}>
            {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                    <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={label}
                        className={s.link}
                    >
                        <Icon />
                    </a>
                </li>
            ))}
        </ul>

        <p className={s.text}>
            © {new Date().getFullYear()} KinoWave Demo · Data courtesy of TMDB.
        </p>
    </footer>
)