import scss from "@sass/components/panels/temperature.module.scss";
import React, { useState, useEffect } from "react";

export const Temperatura = ({ title, text }) => {
  const [height, setHeight] = useState(50); // Altura inicial del cuadrado

  useEffect(() => {
    // Cambia la altura del cuadrado después de 1 segundo
    const timeout = setTimeout(() => {
      setHeight(100);
    }, 1000);

    // Limpia el timeout para evitar fugas de memoria
    return () => clearTimeout(timeout);
  }, []); // Se ejecuta solo una vez al iniciar la web

  return (
    <svg
      className={scss.square_svg}
      width="100"
      height={height}
      viewBox={`0 0 100 ${height}`}
    >
      <rect
        className={scss.square}
        x="10"
        y="10"
        width="80"
        height={height - 20}
        fill="blue"
      />
    </svg>
  );
};
