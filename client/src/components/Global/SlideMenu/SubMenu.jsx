import React, { useState } from "react";
import { useHomeServices } from "../../../services/useHomeServices";

export const SubMenu = ({ scss, switchMenu, slack }) => {
  const {
    home: {
      menu: { stack, sub_menu },
    },
  } = useHomeServices();

  const [open, setOpen] = useState(false);
  return (
    <ul>
      <div
        className={scss.title}
        onClick={() => {
          if (slack.id !== stack) switchMenu(slack.id, slack.subMenus[0].id);
          else switchMenu("", slack.subMenus[0].id);
        }}
      >
        <p>{slack.title}</p>
        <div className={stack === slack.id ? scss.arrow : scss.off_arrow}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708845828/Agro/Vector_10_dpdwk1.png"
            }
            alt="arrow"
          />
        </div>
      </div>

      {stack === slack.id ? (
        slack.subMenus.map((subMenu) => (
          <li
            key={subMenu.id}
            className={sub_menu === subMenu.id ? scss.li_active : ""}
            onClick={() => {
              switchMenu(slack.id, subMenu.id);
            }}
          >
            {subMenu.name}
          </li>
        ))
      ) : (
        <></>
      )}
    </ul>
  );
};
