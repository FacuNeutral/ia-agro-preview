import React, { useState } from "react";
import { NumberPanel } from "../Panels/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";

export const Dispositivos = () => {
  
  const [panelsList, setPanelsList] = useState([
    {
      value: "Dispositivo 1",
      percentValueUp: 22.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709028070/Agro/Panel/icons8-termometro-100_1_wu3uff.png",
      name: "Termómetro",
    },
    {
      value: "Dispositivo 2",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709034334/Agro/Panel/icons8-bar%C3%B3metro-100_lo2dmz.png",
      name: "Higrómetro",
    },
    {
      value: "Dispositivo 3",
      percentValueUp: 2.51,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709034231/Agro/Panel/icons8-olas-de-mar-100_t9d7fh.png",
      name: "Volumen de agua",
    },

    {
      value: "Dispositivo 4",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709029573/Agro/Panel/icons8-sensor-100_qlra83.png",
      name: "Sensor de Luz",
    },
    {
      value: "Dispositivo 5",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026355/Agro/Panel/icons8-humedad-100_mjhvtl.png",
      name: "Pluviómetro",
    },
    {
      value: "Dispositivo 6",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709034334/Agro/Panel/icons8-bar%C3%B3metro-100_lo2dmz.png",
      name: "Barómetro",
    },
    {
      value: "Dispositivo 7",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Medidor CO",
    },
    {
      value: "Dispositivo 8",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Medidor CO2",
    },
    {
      value: "Dispositivo 9",
      percentValueUp: 2.5,
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709026262/Agro/Panel/icons8-co2-100_mdalek.png",
      name: "Oxímetro",
    },
  ]);

  return (
    <>
      <div className={scss.panel}>
        <div className={scss.title}>
          <p>Dispositivos</p>
        </div>
        <div className={scss.content_panel}>
          {panelsList.length > 0 &&
            panelsList.map((panel) => (
              <NumberPanel key={panel.name} {...panel} />
            ))}
        </div>
      </div>
    </>
  );
};
