import React from "react";
import axios from "axios";
import { useRedux } from "../redux/reducer/useRedux";

export const authReducer = {
  user: {
    name: "",
    password: "",
  },
  products: ["!sdsd", "sdsd"],
};

export const useAuthServices = () => {
  const { auth, setAuth } = { ...useRedux("auth") };
  const services = { auth, setAuth };

  // Add your services (or redux actions)...

  services.loadLogin = (name, password) => {
    setAuth(
      { user: { name: "rama piola", password: "2323" } },
      "CHANGE_USER_NAME"
    );
  };

  services.changeUserName = () => {
    setAuth({ user: { name: "Sion" } }, "CHANGE_USER_NAME");
  };

  return services;
};
