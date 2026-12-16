import React, { useState } from "react";
import scss from "@sass/components/panels/light_sensor.module.scss";

export const SensoresDeLuz = () => {
  const [option, setOption] = useState("second");
  const [sensorList, setSensorList] = useState([
    {
      id: 1,
      name: "Sensor 1",
      date: "10:20 AM - 3:00 PM",
      value: "20.19",
      unit: "Lúmenes",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710293440/Agro/Panel/light_sensor/icons8-bombilla-globo-100_1_ht0qas.svg",
    },
    {
      id: 2,
      name: "Sensor 5",
      date: "10:20 AM - 3:00 PM",
      value: "34.18",
      unit: "Lúmenes",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710293509/Agro/Panel/light_sensor/icons8-bombilla-globo-100_1_1_pykf1j.svg",
    },
    {
      id: 3,
      name: "Sensor 4",
      date: "10:20 AM - 3:00 PM",
      value: "10.54",
      unit: "Lúmenes",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710293513/Agro/Panel/light_sensor/icons8-bombilla-globo-100_1_2_o4ulk6.svg",
    },
    {
      id: 4,
      name: "Sensor 3",
      date: "10:20 AM - 3:00 PM",
      value: "50.32",
      unit: "Lúmenes",
      icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710293440/Agro/Panel/light_sensor/icons8-bombilla-globo-100_1_ht0qas.svg",
    },
  ]);
  return (
    <div className={scss.light_sensor}>
      {sensorList.map((sensor) => (
        <div className={scss.item}>
          <div className={scss.wrap}>
            <div className={scss.icon}>
              <img src={sensor.icon} alt="Sensor 1" />
            </div>
            <div className={scss.info}>
              <p className={scss.name}>{sensor.name}</p>
              <p className={scss.date}> {sensor.date} </p>
            </div>
          </div>
          <div className={scss.value}>
            {sensor.value} <span>{sensor.unit}</span>
          </div>
        </div>
      ))}
    </div>
  );
};
