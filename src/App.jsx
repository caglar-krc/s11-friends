import "./App.css";
import LoginForm from "./components/LoginForm";
import Header from "./components/Header";
import FriendsList from "./components/FriendsList";
import AddFriend from "./components/AddFriend";
import { Switch, Route } from "react-router-dom";
import AuthContextProvider from "./contexts/AuthContextProvider";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <AuthContextProvider>
      <div className="App">
        <Header />
        <Switch>
          <PrivateRoute exact path="/">
            <FriendsList />
          </PrivateRoute>
          <PrivateRoute path="/friends">
            <FriendsList />
          </PrivateRoute>
          <PrivateRoute path="/friends/add">
            <AddFriend />
          </PrivateRoute>
          <Route path="/login">
            <LoginForm />
          </Route>
        </Switch>
      </div>
    </AuthContextProvider>
  );
}

export default App;
