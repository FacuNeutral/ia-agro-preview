import React from "react";

export const SubMenu = ({ scss, switchMenu, slack }) => {

  return (
    <ul>
      <div className={scss.title}>
        <p>{slack.title}</p>
        <div className={scss.arrow}>
          <img
            src={
              "https://res.cloudinary.com/dz9smi3nc/image/upload/v1708845828/Agro/Vector_10_dpdwk1.png"
            }
            alt="arrow"
          />
        </div>
      </div>
      {slack.subMenus.map((subMenu) => (
        <li
          key={subMenu.id}
          onClick={() => {
            switchMenu(slack.titleId, subMenu.id);
          }}
        >
          {subMenu.name}
        </li>
      ))}
    </ul>
  );
};
