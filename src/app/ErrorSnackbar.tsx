import Alert from "@mui/material/Alert"
import Snackbar from "@mui/material/Snackbar"
import { useDispatch, useSelector } from "react-redux"
import { selectAppError, setAppError } from "@/app/app-slice"

export const ErrorSnackbar = () => {
    const error = useSelector(selectAppError)
    const dispatch = useDispatch()

    const handleClose = () => {
        dispatch(setAppError({ error: null }))
    }

    return (
        <Snackbar open={error !== null} autoHideDuration={6000} onClose={handleClose}>
            <Alert severity="error" variant="filled" onClose={handleClose}>
                {error}
            </Alert>
        </Snackbar>
    )
}