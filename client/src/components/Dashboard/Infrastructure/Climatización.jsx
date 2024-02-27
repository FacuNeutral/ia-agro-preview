import React, { useState } from "react";
import { NumberPanel } from "../Panels/NumberPanel";

export const Climatización = () => {
  const [panelsList, setPanelsList] = useState([
    {
      value: 0.42,
      percentValueUp: 22.5,
      metric: "m/s",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708859449/Agro/Panel/icons8-viento-50_1_vkh51v.png",
      name: "Velocidad del Aire",
    },
    {
      value: 19.62,
      percentValueUp: 2.5,
      metric: "%",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708860080/Agro/Panel/icons8-co2-50_1_fnrcfd.png",
      name: "Oxígeno en el Aire",
    },
    {
      value: 1.32,
      percentValueUp: 2.51,
      metric: "% / 3,000 ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708859663/Agro/Panel/icons8-co2-50_mdsnkl.png",
      name: "Dióxido de Carbono",
    },

    {
      value: 14.02,
      percentValueUp: 2.5,
      metric: "ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708859929/Agro/Panel/icons8-co2-50_dmpqko.png",
      name: "Monóxido de Carbono",
    },
    {
      value: 13.32,
      percentValueUp: 2.5,
      metric: "ppm",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708860372/Agro/Panel/amoniaco_wtxvdh.png",
      name: "Amoníaco",
    },
    {
      value: 50.32,
      percentValueUp: 2.5,
      metric: "%",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708860457/Agro/Panel/icons8-humedad-50_qtjwoi.png",
      name: "Humedad Relativa",
    },
    {
      value: 4.28,
      percentValueUp: 2.5,
      metric: "mg/m₃",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708860512/Agro/Panel/icons8-polvo-50_cynyz3.png",
      name: "Polvo Respirable",
    },
  ]);

  return (
    <>
      <div className="top_nav">
        <p>Calidad del Aire</p>
      </div>

      {panelsList.length > 0 &&
        panelsList.map((panel) => <NumberPanel key={panel.name} {...panel} />)}
    </>
  );
};
