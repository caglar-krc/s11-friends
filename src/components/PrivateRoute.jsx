import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContextProvider";
import { Route, Redirect } from "react-router-dom";


export default function PrivateRoute(props) {
    const { isLoggedIn } = useContext(AuthContext)
    return (
        <Route path={props.path} exact={props.exact}>
            {isLoggedIn ? (
                props.children
            ) : (
                <Redirect to={{ pathname: "/login", state: { referrer: props.path } }} />
            )}
        </Route>
    )
}
