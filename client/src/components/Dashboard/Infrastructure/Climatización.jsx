import React, { useState } from "react";
import { NumberPanel } from "../Panels/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";

export const Climatización = () => {
  const [panelsList, setPanelsList] = useState([
    {
      value: 0.42,
      percentValueUp: 22.5,
      metric: "m/s",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026509/Agro/Panel/icons8-elemento-aire-100_1_fcd2vq.png",
      name: "Velocidad del Aire",
    },
    {
      value: 19.62,
      percentValueUp: 2.5,
      metric: "%",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Oxígeno en el Aire",
    },
    {
      value: 1.32,
      percentValueUp: 2.51,
      metric: "% / 3,000 ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Dióxido de Carbono",
    },

    {
      value: 14.02,
      percentValueUp: 2.5,
      metric: "ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Monóxido de Carbono",
    },
    {
      value: 13.32,
      percentValueUp: 2.5,
      metric: "ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708860308/Agro/Panel/amoniaco_k0rqsb.png",
      name: "Amoníaco",
    },
    {
      value: 50.32,
      percentValueUp: 2.5,
      metric: "%",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026355/Agro/Panel/icons8-humedad-100_mjhvtl.png",
      name: "Humedad Relativa",
    },
    {
      value: 4.28,
      percentValueUp: 2.5,
      metric: "mg/m₃",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026396/Agro/Panel/icons8-polvo-100_djjogq.png",
      name: "Polvo Respirable",
    },
  ]);

  return (
    <>
      <div className={scss.panel}>
        <div className={scss.title}>
          <p>Calidad del Aire</p>
        </div>
        <div className={scss.content_panel}>
          {panelsList.length > 0 &&
            panelsList.map((panel) => (
              <NumberPanel key={panel.name} {...panel} />
            ))}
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
          <p>Temperatura</p>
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
          <p>Senores de Luz</p>
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709029573/Agro/Panel/icons8-sensor-100_qlra83.png"
              }
              alt="logo"
            />
          </div>
        </div>
        <div className={scss.alert_content_panel}
    
        >
          <div className={scss.icon}>
            <img
              src={
                "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709030965/Agro/Panel/Frame_5_2_jsdysr.png"
              }
              alt="logo"
            />
          </div>

          <div className={scss.list_values}>
            <p>24.02 lum</p>
            <p>23.02 lum</p>
            <p>21.02 lum</p>
          </div>
        </div>
      </div>
    </>
  );
};
