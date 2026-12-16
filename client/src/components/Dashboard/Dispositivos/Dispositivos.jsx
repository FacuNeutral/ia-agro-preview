import React, { useEffect, useState } from "react";
import { NumberPanel } from "../Panels/NumberPanel/NumberPanel";
import scss from "../../../assets/sass/components/panels/panels.module.scss";
import { Panel } from "../Panels/Panel";

const link1 = "https://maps.app.goo.gl/z4hWbfh7d45EPHT17";
const link2 = "https://maps.app.goo.gl/RfAwEpMCFXVdpPfu6";

export const Dispositivos = () => {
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
          // width: "140rem",
          minWidth: "76rem",
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          margin: "2.5rem",
          paddingLeft: "3.5rem",
          objectFit: "cover",
          borderRadius: "1rem",
          overflow: "hidden",
        }}
      >
        <img
          src={
            windowWidth < 1620
              ? "https://res.cloudinary.com/dz9smi3nc/image/upload/v1711064303/Agro/Frame_2610521_x8unem.png"
              : "https://res.cloudinary.com/dz9smi3nc/image/upload/v1711064188/Agro/Contents_1_v72mdd.png"
          }
          alt="Panel"
        />
        {windowWidth < 1620 ? (
          <>
            <div
              style={{
                position: "absolute",
                width: "20rem",
                height: "4rem",
                cursor: "pointer",

                top: "37%",
                right: "26%",
              }}
              onClick={() => {
                window.open(link1, "_blank");
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                width: "20rem",
                height: "4rem",
                cursor: "pointer",

                top: "53%",
                right: "26%",
              }}
              onClick={() => {
                window.open(link2, "_blank");
              }}
            ></div>
          </>
        ) : (
          <>
            <div
              style={{
                position: "absolute",
                width: "20rem",
                height: "4rem",
                cursor: "pointer",

                top: "27%",
                right: "30%",
              }}
              onClick={() => {
                window.open(link1, "_blank");
              }}
            ></div>
            <div
              style={{
                position: "absolute",
                width: "20rem",
                height: "4rem",
                cursor: "pointer",

                top: "40%",
                right: "30%",
              }}
              onClick={() => {
                window.open(link2, "_blank");
              }}
            ></div>
          </>
        )}
      </div>
    </>
  );
};
