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
      titleId: "dispositivos",
      title: "Dispositivos",
      subMenus: [{ id: "disp_info", name: "Información" }],
    },
    {
      titleId: "predicciones",
      title: "Predicciones",
      subMenus: [{ id: "pred_info", name: "Información" }],
    },
    {
      titleId: "alertas",
      title: "Alertas",
      subMenus: [{ id: "alert_info", name: "Información" }],
    },
    {
      titleId: "mis_reportes",
      title: "Mis Reportes",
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

  return (
    <div className={scss.slide_bar_container}>
      <aside className={scss.slide_bar}>
        <div className={scss.top}>
          <div className={scss.logo}>
            <img src={logo} alt="logo" />
          </div>
          <p>GLOVAL GROUP</p>
        </div>

        {/* <div className={scss.user_info}>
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
      </div> */}
        <div className={scss.title_slide}>MENU</div>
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

        <div
          className={scss.helper_alert}
          onClick={() => {
            window.location.href = `mailto:alejandrodegano@agro.com`;
          }}
        >
          <p>¿Necesitás ayuda?</p>
          <p>Hacé click en la imagen</p>
          <div className={scss.img_wrap}>
            <img
              src="https://res.cloudinary.com/dz9smi3nc/image/upload/v1709013610/Agro/Frame_1_epps0a.png"
              alt="image"
            />
          </div>
        </div>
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
