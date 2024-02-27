import React from "react";
import axios from "axios";
import { useRedux } from "../context/useRedux";

export const homeReducer = {
  menu: {
    stack: "infrastructure",
    sub_menu: "climatización",
  },
  user: {
    name: "Facu",
  },
};

export const useHomeServices = () => {
  const services = { ...useRedux() };
  const { home, setHome } = services;

  // Add your services (or redux actions)...

  services.switchMenu = (stack, sub_menu) => {
    setHome({ menu: { stack, sub_menu } }, "SWITCH_MENU");
  };

  services.changeUserName = () => {
    setHome({ user: { name: "dfd" } }, "CHANGE_USER_NAME");
  };

  return services;
};
