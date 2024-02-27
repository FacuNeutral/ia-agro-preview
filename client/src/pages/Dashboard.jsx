import React, { useEffect, useRef, useState } from "react";
import scss from "../assets/sass/pages/game_tops.module.scss";
import { NumberPanel } from "../components/Dashboard/Panels/NumberPanel";
import { useHomeServices } from "../services/useHomeServices";
import { Infrastructure } from "../components/Dashboard/Infrastructure/Infrastructure";
import { Climatización } from "../components/Dashboard/Infrastructure/Climatización";
import { Abastecimiento } from "../components/Dashboard/Infrastructure/Abastecimiento";
import { Movimiento } from "../components/Dashboard/Infrastructure/Movimiento";
import { GestiónDeResiduos } from "../components/Dashboard/Infrastructure/GestiónDeResiduos";
import { Home } from "../components/Dashboard/Home";
import { Alertas } from "../components/Dashboard/Alertas/Alertas";
import { Dispositivos } from "../components/Dashboard/Dispositivos/Dispositivos";

export const Dashboard = () => {
  const {
    home: {
      menu: { sub_menu, stack },
    },
  } = useHomeServices();

  const addClassToRoot = () => {
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.classList.add("look");
    }
  };

  const showSubMenu = () => {
    switch (sub_menu) {
      case "climatización":
        return <Climatización />;

      case "abastecimiento":
        return <Abastecimiento />;

      case "disp_info":
        return <Dispositivos />;

      case "alert_info":
        return <Alertas />;

      default:
        return <Home />;
    }
  };

  return (
    <div className="main_container">
      <main>{showSubMenu()}</main>
    </div>
  );
};
