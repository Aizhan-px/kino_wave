import MuiPagination from '@mui/material/Pagination'
import s from "@/pages/CategoryPage/CategoryPage.module.css"
type Props = {
    page: number
    totalPages: number
    onChange: (page: number) => void
    maxPages?: number
}

export const Pagination = ({page, totalPages, onChange, maxPages = 500}: Props) => {
    const count = Math.min(totalPages, maxPages)
    if (count <= 1) return null

    return (
        <MuiPagination
            className={s.pagination}
            count={count}
                       page={page}
                       color='primary'
                       onChange={(_, value) => {
                           onChange(value)
                       }}
        />
    )
}