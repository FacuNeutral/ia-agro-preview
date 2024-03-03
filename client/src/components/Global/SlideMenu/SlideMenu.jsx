import React from "react";
import { NavLink } from "react-router-dom";
import scss from "../../../assets/sass/components/global/slide_bar.module.scss";
import logo from "../../../assets/images/logo.png";
import { SubMenu } from "./SubMenu/SubMenu";
import { useHomeServices } from "../../../services/useHomeServices";
import { HelpAlert } from "./HelpAlert";

const slacksList = [
  {
    id: "dashboard",
    title: "Mi Dashboard",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709463092/Agro/SlideMenu/icons/apps-svgrepo-com_1_qslwfn.png",
    subMenus: [{ id: "dashboard_info", name: "Información" }],
  },
  {
    id: "infraestructura",
    title: "Infraestructura",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709462921/Agro/SlideMenu/icons/Svg_Infraestructura_1_tu2noi.png",
    subMenus: [
      { id: "climatización", name: "Climatización" },
      { id: "abastecimiento", name: "Abastecimiento" },
      { id: "movimiento", name: "Movimiento" },
      { id: "gestión_de_residuos", name: "Gestión de Residuos" },
    ],
  },
  {
    id: "productividad",
    title: "Productividad",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709461450/Agro/SlideMenu/icons/Vector_pvdrrn.svg",
    subMenus: [
      { id: "alimentación", name: "Alimentación" },
      { id: "salud_animal", name: "Salud Animal" },
      { id: "producto_final", name: "Producto Final" },
    ],
  },
  {
    id: "dispositivos",
    title: "Dispositivos",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709461450/Agro/SlideMenu/icons/Vector_pvdrrn.svg",
    subMenus: [{ id: "devices", name: "Información" }],
  },
  {
    id: "predicciones",
    title: "Predicciones",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709463950/Agro/SlideMenu/icons/history-time-clock-watch-timer-alarm-schedule-svgrepo-com_vqmel3.svg",
    subMenus: [{ id: "pred_info", name: "Información" }],
  },
  {
    id: "alertas",
    title: "Alertas",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709461455/Agro/SlideMenu/icons/Vector-3_ot6ol0.svg",
    subMenus: [{ id: "alerts", name: "Información" }],
  },
  {
    id: "mis_reportes",
    title: "Mis Reportes",
    icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709461447/Agro/SlideMenu/icons/Vector-4_unarqw.svg",
    subMenus: [
      { id: "crecimiento_diario", name: "Crecimiento Diario" },
      { id: "salud_animal", name: "Salud Animal" },
      {
        id: "346",
        name: "Consumo de Alimentos",
      },
      { id: "234234", name: "Peso y Tamaño" },
      { id: "432", name: "Costos de Producción" },
      { id: "23", name: "Informe de Reproducción" },
      {
        id: "241",
        name: "Eficiencia de Conversión Alimenticia",
      },
    ],
  },
];

export const SlideMenu = () => {
  const { switchMenu } = useHomeServices();

  return (
    <div className={scss.slide_bar_container}>

      <aside className={scss.slide_bar}>

        <div className={scss.top}>
          <div className={scss.logo}>
            <img src={logo} alt="logo" />
          </div>
          <p>GLOVAL GROUP</p>
        </div>

        <div className={scss.title_slide}>MENU</div>

        <nav>
          {slacksList.map((slack) => (
            <SubMenu
              key={slack.id}
              scss={scss}
              switchMenu={switchMenu}
              slack={slack}
            />
          ))}
        </nav>

        <HelpAlert scss={scss} />

      </aside>

      
      <div className={scss.bottom}>
        <div className={scss.icon}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709013352/Agro/Vector_lj14ke.png"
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
        <div className={scss.icon}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851124/Agro/Vector_12_tgvc8j.png"
            }
            alt="logo"
          />
        </div>
      </div>
    </div>
  );
};
