import React from "react";
import { NumberPanel } from "../Panels/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";

export const Alertas = () => {
  return (
    <>
      <div
        className={scss.panel}
        style={{ padding: 0, gap: 0, width: "120rem" }}
      >
        <div
          className={scss.title}
          style={{
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <p>Alertas</p>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709035587/Agro/Panel/alert-28_ksgnxc.png"
              }
              alt="logo"
            />
          </div>
        </div>
        <div className={scss.alert_content_panel}>
          <div className={scss.icon} style={{ paddingLeft: "2rem" }}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709035429/Agro/Panel/Div_flex_wgvnp6.png"
              }
              alt="logo"
            />
          </div>

          <div
            className={scss.list_values}
            style={{
              paddingTop: "0.4rem",
              gap: "4rem",
              alignItems: "flex-end",
            }}
          >
            <button style={{ backgroundColor: "#10b98123" }}>En curso</button>
            <button style={{ backgroundColor: "#103db923" }}>Próximo</button>
            <button style={{ backgroundColor: "rgba(185, 16, 41, 0.14)" }}>
              Finalizada
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
