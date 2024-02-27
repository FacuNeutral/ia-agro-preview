import React from "react";
import { NavLink } from "react-router-dom";
import scss from "../../../assets/sass/components/global/slide_bar.module.scss";
import logo from "../../../assets/images/logo.png";
import { SubMenu } from "./SubMenu";
import { useHomeServices } from "../../../services/useHomeServices";

export const SlideMenu = () => {
  const { switchMenu } = useHomeServices();

  const slacksList = [
    {
      titleId: "infraestructura",
      title: "Infraestructura",
      subMenus: [
        { id: "climatización", name: "Climatización" },
        { id: "abastecimiento", name: "Abastecimiento" },
        { id: "movimiento", name: "Movimiento" },
        { id: "gestión_de_residuos", name: "Gestión de Residuos" },
      ],
    },
    {
      titleId: "productividad",
      title: "Productividad",
      subMenus: [
        { id: "alimentación", name: "Alimentación" },
        { id: "salud_animal", name: "Salud Animal" },
        { id: "producto_final", name: "Producto Final" },
      ],
    },
    {
      titleId: "predicciones",
      title: "Predicciones",
      subMenus: [],
    },
    {
      titleId: "alertas",
      title: "Alertas",
      subMenus: [],
    },
    {
      titleId: "mis_reportes",
      title: "Mis Reportes",
      subMenus: [
        { id: "dashboard_personalizable", name: "Dashboard Personalizable" },
        { id: "consumo_de_alimentos", name: "Consumo de Alimentos" },
        { id: "salud_animal", name: "Registro de Salud Animal" },
        {
          id: "consumo_de_alimentos",
          name: "Eficiencia de Conversión Alimenticia",
        },
        { id: "consumo_de_alimentos", name: "Monitoreo de Peso y Tamaño" },
        {
          id: "consumo_de_alimentos",
          name: "Costos de Producción",
        },
        { id: "consumo_de_alimentos", name: "Informe de Reproducción" },
      ],
    },
  ];

  return (
    <aside className={scss.slide_bar}>
      <div className={scss.top}>
        <div className={scss.logo}>
          <img src={logo} alt="logo" />
        </div>
        <p>GLOVAL GROUP</p>
      </div>

      <div className={scss.user_info}>
        <div className={scss.photo}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851861/Agro/user_photo_pcnd7s.jpg"
            }
            alt="logo"
          />
        </div>
        <div className={scss.info}>
          <p>Bienvenido</p>
          <p>Vanessa Doe</p>
        </div>
      </div>

      <nav>
        {slacksList.map((slack) => (
          <SubMenu
            key={slack.titleId}
            scss={scss}
            switchMenu={switchMenu}
            slack={slack}
          />
        ))}
      </nav>

      <div className={scss.bottom}>
        <div className={scss.icon}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851127/Agro/Vector_13_jgsimy.png"
            }
            alt="logo"
          />
        </div>
        <div className={scss.icon}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851124/Agro/Vector_12_tgvc8j.png"
            }
            alt="logo"
          />
        </div>
        <div className={scss.icon}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851101/Agro/Vector_11_isegm2.png"
            }
            alt="logo"
          />
        </div>
      </div>
    </aside>
  );
};
