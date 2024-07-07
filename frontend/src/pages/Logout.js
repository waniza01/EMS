import { useDispatch } from "react-redux";
import { AuthActions } from "../store/AuthSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { eventActions } from "../store/EventSlice";

const Logout = () => {
  const dispatch = useDispatch(AuthActions);
  const eventDispatch = useDispatch(eventActions);
  const navigate = useNavigate();
  localStorage.removeItem("token");
  localStorage.removeItem("role");

  useEffect(() => {
    eventDispatch(eventActions.setEvents([]));
    dispatch(AuthActions.logout());
    navigate("/signin");
  }, [dispatch, navigate, eventDispatch]);

  return;
};

export default Logout;
