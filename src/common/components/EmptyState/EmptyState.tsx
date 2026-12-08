import type { ReactNode } from "react"
import { Link } from "react-router-dom"
import s from "./EmptyState.module.css"
type Props = {
    title: string
    description?: string
    icon?: ReactNode
    actionTo?: string
    actionLabel?: string
}

export const EmptyState = ({ title, description, icon, actionTo, actionLabel }: Props) => (
    <div className={s.root} role="status">
        {icon}
        <h2 className={s.title}>{title}</h2>
        {description && <p className={s.description}>{description}</p>}
        {actionTo && actionLabel && (
            <Link to={actionTo} className={s.action}>{actionLabel}</Link>
        )}
    </div>
)