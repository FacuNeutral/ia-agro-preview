import React, { useEffect, useRef } from "react";
import scss from "@sass/components/home/home.module.scss";
import { useHomeServices } from "../../../services/useHomeServices";

const link1 = "https://maps.app.goo.gl/wJRJTwt4GYEG9CYy6";

export const HomeLogo = () => {
  const {
    home: {
      menu: { stack, sub_menu },
      homePanelsList,
    },
  } = useHomeServices();

  const toggleLogos = () => {
    if (homePanelsList.length === 0 && stack === "dashboard") {
      console.log("yes");
      return "flex";
    } else {
      return "none";
    }
  };

  return (
    <div className={scss.logo_container} style={{ display: toggleLogos() }}>
      <div className={scss.box}></div>
      <div
        className={scss.logo}
        style={{ zIndex: 1000, cursor: "pointer" }}
        onClick={() => {
          window.open(link1, "_blank");
        }}
      >
        <img
          src="https://res.cloudinary.com/dz9smi3nc/image/upload/v1710967995/Agro/Home/ia_Imagen_ctfqct.png"
          alt="logo"
        />
      </div>
      <div className={scss.adv_logo}>
        <img
          src="https://res.cloudinary.com/dz9smi3nc/image/upload/v1710970184/Agro/Home/Modo_de_aislamiento_qnco73.png"
          alt="right logo"
        />
      </div>
    </div>
  );
};
