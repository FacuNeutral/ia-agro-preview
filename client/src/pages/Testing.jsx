import React, { useEffect, useRef, useState } from "react";
import { useStyleManager } from "../hooks/useStyleManager";

export const Testing = () => {
  const subMenuRef = useRef(null);

  const { getSizeOfElement } = useStyleManager();

  const heightSubMenu = getSizeOfElement(subMenuRef).height;

  const [open, setOpen] = useState(true);

  // useEffect(() => {
  //   setHeightSubMenu(getSizeOfElement(subMenuRef).height);
  // }, []);
  // console.log(heightSubMenu);

  return (
    <div className="testing">
      <button onClick={() => setOpen(!open)}>ON</button>
      <div
        className="container"
        style={{ height: !open ? heightSubMenu : 0, }}
      >
        <div ref={subMenuRef} className="wrap">
          <div className="item">item 1</div>
          <div className="item">item 2</div>
          <div className="item">item 3</div>
        </div>
      </div>
    </div>
  );
};
