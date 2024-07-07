import { useDispatch } from "react-redux";
import LoginForm from "../components/loginForm";
import { useNavigate } from "react-router-dom";

import { API_HANDLER } from "../apis/ApiHandler";
import { ModalActions } from "../store/ModalSlice";
import { AuthActions } from "../store/AuthSlice";

const Signin = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch(AuthActions);
  const dispatchModal = useDispatch(ModalActions);

  const signInHandler = async (data) => {
    const resData = await API_HANDLER.AUTH.LOGIN(data);

    if (resData.data) {
      localStorage.setItem("role", resData.data.user.role);
      localStorage.setItem("token", resData.data.token);
      dispatch(AuthActions.signIn(resData.data.user.role));
      navigate("/");
      dispatchModal(
        ModalActions.openSuccessfulModal({
          title: "Login SuccessFul",
          message: "you have Login Successfully",
        })
      );
    }

    if (resData.error) {
      dispatchModal(
        ModalActions.openErrorModal(
          "Invalid Credential. Please Enter Valid Email And Password.."
        )
      );
    }
  };

  return <LoginForm signInHandler={signInHandler} />;
};

export default Signin;
