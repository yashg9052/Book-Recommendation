import { useNavigate, useNavigation, useRouteError } from "react-router-dom"

export const Errorpage=()=>{
    const navigate = useNavigate()
    const error = useRouteError();
    const handlegoback=()=>{
        navigate(-1)
    }
    return <>
    <h1>{error && error.data}</h1>
    <button onClick={handlegoback}>Go back</button>
    </>
}