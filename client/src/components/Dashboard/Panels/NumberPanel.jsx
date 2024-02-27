import React, { useEffect, useState } from "react";
import scss from "../../../assets/sass/components/panels/panels.module.scss";

export const NumberPanel = ({
  value = 23.13,
  percentValueUp = 2.5,
  metric = "m/s",
  icon = "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708856313/Agro/Panel/icons8-viento-64_ialhcq.png",
  name = "Calidad del Aire",
}) => {
  const [valueRandom, setValueRandom] = useState(value);
  const [percentValueUpRandom, setPercentValueUpRandom] = useState(percentValueUp);
  useEffect(() => {
    setPercentValueUpRandom((Math.random() + percentValueUp).toFixed(2));

    const interval = setInterval(() => {
      setValueRandom((Math.random() * 0.2 + value).toFixed(2).replace(/\.(\d)$/, '.$10'));
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className={scss.number_panel}>
      <div className={scss.info}>
        <p className={scss.value}>
          {valueRandom}
          <span> {metric}</span>
        </p>
        <p className={scss.name}>{name}</p>
        <div className={scss.indicator}>
          <div className={scss.percent}>+{percentValueUpRandom}%</div>
          <p className={scss.when}>Última Semana</p>
        </div>
      </div>
      <div className={scss.icon}>
        <img src={icon} alt="logo" />
      </div>
    </div>
  );
};
