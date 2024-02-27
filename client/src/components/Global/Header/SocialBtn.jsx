import React from "react";
import scss from "../../../assets/sass/components/global/header.module.scss";
export const SocialBtn = ({
  title = "DISCORD",
  icon = "https://res.cloudinary.com/dmdftmzoy/image/upload/v1704159604/Dashboard/Header/Vector_3_ggjmwy.png",
  bg = "",
  shadow = "",
  hoverBg,
  hoverShadow,
}) => {
  return (
    <button
      className={scss.social_btn}
      style={{
        background: bg,
        boxShadow: `4px 5px 3px 0px ${shadow}`,
        hover:{ background: "#5ac0a75e !important"}
    
      }}

    >
      <div className={scss.box}>
        <img src={icon} alt="social_media_logo" />
      </div>
      <div className={scss.box}>{title}</div>
    </button>
  );
};
