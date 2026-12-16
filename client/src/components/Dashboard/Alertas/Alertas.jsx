import React, { useEffect, useState } from "react";
import { NumberPanel } from "../Panels/NumberPanel/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";
import { Panel } from "../Panels/Panel";

export const Alertas = () => {
  const contentList = [
    {
      panelId: 2,
      homePanelId: "154",
      size: "semi_large",
      title: "",
      subtitle: "",
      description: "",
      optionsList: [],
      contentList: [
        {
          id: 1231234545,
          childrenLayoutStyle: "semi_large_wrap",
          wrapList: [
            {
              id: 3736,
              type: "realtime_small",
              compList: [
                {
                  id: 21212,
                  title: "Temperatura Actual",
                  value: 24,
                  measure: "° C",
                  icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710972980/Agro/Panel/small/Frame_29_20_pupvcs.svg",
                },
                {
                  id: 958261212,
                  title: "Temperatura Galpón",
                  value: 22,
                  measure: "° C",
                  icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710972986/Agro/Panel/small/Frame_29_21_ds9lem.svg",
                },
                {
                  id: 954328765123,
                  title: "Humedad",
                  value: 74,
                  measure: "%",
                  icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710972983/Agro/Panel/small/Frame_29_22_qrmz3t.svg",
                },
                {
                  id: 86312378903,
                  title: "El Tiempo Ahora",
                  value: "Ola de Calor",
                  measure: "",
                  icon: "https://res.cloudinary.com/dz9smi3nc/image/upload/v1710973046/Agro/Panel/small/Frame_29_23_py2dc7.svg",
                },
              ],
            },
          ],
        },
      ],
    },
  ];
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  const handleResize = () => {
    setWindowWidth(window.innerWidth);
  };

  useEffect(() => {
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
      {contentList.map((panel) => (
        <Panel key={panel.homePanelId} {...panel} />
      ))}
      <div
        style={{
          position: "relative",
          width: "140rem",
          minWidth: "76rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "2.5rem",
          objectFit: "cover",
          borderRadius: "1rem",
          overflow: "hidden",
        }}
      >
        <img
          src={
            windowWidth < 1620
              ? "https://res.cloudinary.com/dz9smi3nc/image/upload/v1711065774/Agro/Panel/Frame_2610520_2_z5ryyo.png"
              : "https://res.cloudinary.com/dz9smi3nc/image/upload/v1711065689/Agro/Panel/Frame_2610515_2_suq0oc.png"
          }
          alt="Panel"
        />
      </div>
    </>
  );
};
