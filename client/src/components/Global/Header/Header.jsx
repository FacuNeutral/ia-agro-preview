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
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708852634/Agro/Vector_16_fuugxa.png"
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
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851600/Agro/Vector_14_pxos5t.png"
                }
                alt="logo"
              />
            </div>
          </li>
          <li>
            <div className={scss.photo}>
              <img
                src={
                  "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708851861/Agro/user_photo_pcnd7s.jpg"
                }
                alt="logo"
              />
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
};
