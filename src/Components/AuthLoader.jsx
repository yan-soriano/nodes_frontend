import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "../store/AuthSlice";

export default function AuthLoader({ children }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const user = localStorage.getItem("user");

    if (user) {
      try {
        const parsedUser = JSON.parse(user);
        dispatch(setUser(parsedUser));
        console.log("Restored user from localStorage:", parsedUser);
      } catch (err) {
        console.error("Failed to parse user from localStorage:", err);
        // Возможно, нужно очистить localStorage в случае ошибки
        localStorage.removeItem("user");
      }
    }
  }, [dispatch]);

  return children;
}
