import { useRouteError } from "react-router-dom"
const Error = () => {
    const err = useRouteError();
    console.log(err);
    return (

        <div className="error">
            <h3>Opps!</h3>
            <span>{err?.status} : {err?.statusText}</span>
        </div>
    )
}

export default Error;