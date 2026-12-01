import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContextProvider";
import { useHistory } from "react-router-dom";

function Header() {


  const history = useHistory()
  const { isLoggedIn, logout } = useContext(AuthContext)


  return (
    <div>
      <div className="loginFormHeaderDiv">
        <div>
          <h1>FRIENDS DATABASE</h1>
        </div>
        <div className="loginFormHeaderButtonDiv">
          {!isLoggedIn && (
            <button onClick={() => history.push("/login")}>LOGIN</button>
          )}
          {isLoggedIn && (
            <>
              <button onClick={() => history.push("/friends")}>FRIENDS LIST</button>
              <button onClick={() => history.push("/friends/add")}>ADD FRIEND</button>
              <button onClick={() => { logout(), history.push("/login") }}>LOGOUT</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Header;
