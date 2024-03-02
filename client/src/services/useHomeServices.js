import React from "react";
import axios from "axios";
import { useRedux } from "../redux/reducer/useRedux";

export const homeReducer = {
  menu: {
    stack: "",
    sub_menu: "",
  },
  user: {
    name: "",
    password: "",
  },
};

export const useHomeServices = () => {
  const services = { ...useRedux("home") };
  const { home, setHome } = services;

  // Add your services (or redux actions)...

  services.switchMenu = (stack, sub_menu) => {};

  services.switchMenu = (stack, sub_menu) => {
    setHome({ menu: { stack, sub_menu } }, "SWITCH_MENU");
  };

  services.changeUserName = () => {
    setHome({ user: { name: "dfd" } }, "CHANGE_USER_NAME");
  };

  return services;
};
