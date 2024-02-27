import React, { useState } from "react";
import scss from "../../../assets/sass/components/global/header.module.scss";
import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header className={scss.header}>
      <nav>
        <ul>
          <li>
            <div className={scss.icon}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709024128/Agro/Vector_19_tx3nbe.png"
                }
                alt="logo"
              />
            </div>
          </li>
        </ul>
        <ul>
          <li>
            <div className={scss.icon}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709022759/Agro/Label_relative_bhlapm.png"
                }
                alt="logo"
              />
            </div>
          </li>
          <li>
            <div className={scss.icon}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709023210/Agro/Link_relative_rajpm5.png"
                }
                alt="logo"
              />
            </div>
          </li>
          <li>
            <div className={scss.user_info}>
              <p>Alejandro Degano</p>
              <p>Ingeniero</p>
            </div>

            <div className={scss.photo}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709024016/Agro/image_qqxri8.png"
                }
                alt="logo"
              />
            </div>

            <div className={scss.arrow}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1709023282/Agro/Vector_17_tgeeub.png"
                }
                alt="arrow"
              />
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};
