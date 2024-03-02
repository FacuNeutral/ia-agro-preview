import React from "react";
import { NumberPanel } from "../Panels/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";

export const Abastecimiento = () => {
  return (
    <>
      {/* SENSORES */}

      <div
        className={scss.panel}
        style={{ padding: 0, gap: 0, width: "37.4rem", height: "34.4rem" }}
      >
        <div
          className={scss.title}
          style={{
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <p>Pesajes de Pollo</p>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709032068/Agro/Panel/icons8-balanza-100_cgr3mc.png"
              }
              alt="logo"
            />
          </div>
        </div>
        <div className={scss.alert_content_panel}>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709031946/Agro/Panel/Frame_8_1_sdecnz.png"
              }
              alt="logo"
            />
          </div>

          <div
            className={scss.list_values}
            style={{
              marginTop: "1.3rem",
              gap: "6rem",
              justifyContent: "flex-start",
            }}
          >
            <p>24.02 lum</p>
            <p>23.02 lum</p>
            <p>21.02 lum</p>
          </div>
        </div>
      </div>

      {/* TEMPERATURA */}
      <div className={scss.panel} style={{ padding: 0, gap: 0 }}>
        <div
          className={scss.title}
          style={{
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <p>Temp. Galpón</p>
          <p className={scss.value}>30°</p>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709028070/Agro/Panel/icons8-termometro-100_1_wu3uff.png"
              }
              alt="logo"
            />
          </div>
        </div>
        <div className={scss.content_panel} style={{ padding: "1.26rem" }}>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709027216/Agro/Panel/Div_apexchartsio8ohsmuf_cc31j2.png"
              }
              alt="logo"
            />
          </div>
        </div>
      </div>

      {/* SENSORES */}

      <div
        className={scss.panel}
        style={{ padding: 0, gap: 0, width: "62.4rem" }}
      >
        <div
          className={scss.title}
          style={{
            borderBottom: "1px solid #E2E8F0",
          }}
        >
          <p>Almacenamiento de alimentos</p>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709033028/Agro/Panel/icons8-silo-100_1_c0csdz.png"
              }
              alt="logo"
            />
          </div>
        </div>
        <div className={scss.alert_content_panel}>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709032976/Agro/Panel/Frame_5_4_dim9ub.png"
              }
              alt="logo"
            />
          </div>

          <div className={scss.list_values}>
            <p>23 kg</p>
            <p>25 kg</p>
            <p>21 kg</p>
          </div>
        </div>
      </div>
    </>
  );
};
