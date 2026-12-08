import type { CSSProperties, ReactNode } from "react"
import styles from "./HeroSection.module.css"

type Props = {
    backgroundUrl?: string
    children?: ReactNode
}

export const HeroSection = ({ backgroundUrl, children }: Props) => (
    <section
        className={styles.hero}
        style={
            backgroundUrl
                ? ({ "--hero-image": `url("${backgroundUrl}")` } as CSSProperties)
                : undefined
        }
    >
        <div className={styles.content}>{children}</div>
    </section>
)

