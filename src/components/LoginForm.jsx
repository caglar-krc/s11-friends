import { useContext } from "react";
import { useForm } from "react-hook-form";
import { AuthContext } from "../contexts/AuthContextProvider";
import { useHistory } from "react-router-dom";

function LoginForm() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      username: "",
      password: "",
    }
  })


  const { login } = useContext(AuthContext);
  const history = useHistory()

  const onSubmit = (data) => {
    login(data)
      .then(() => history.push("/friends"))
      .catch((error) => {
        console.log(error)
      })
  }

  return (
    <div>
      <div className="loginFormMainDiv">
        <h1>LOGIN</h1>
        <form className="form-content" onSubmit={handleSubmit(onSubmit)}>
          <input {...register("username")} placeholder="Username" type="text"></input>
          <input {...register("password")} placeholder="Password" type="password"></input>
          <button type="submit">SUBMIT</button>
        </form>
      </div>
    </div>
  )
};


export default LoginForm;
