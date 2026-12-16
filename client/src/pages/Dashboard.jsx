import { Home } from "@/components/Dashboard/Home/Home";
import { useHomeServices } from "../services/useHomeServices";
import MenuData from "../data/MenuData";

export const Dashboard = () => {
  const {
    home: {
      menu: { sub_menu, stack, open },
    },
  } = useHomeServices();

  const showSubMenu = () => {
    let menu;
    let subMenu;
    let item = <></>;

    menu = MenuData.find((menu) => menu.id === stack);

    if (menu) subMenu = menu.subMenus.find((item) => item.id === sub_menu);

    if (subMenu && subMenu.comp) item = subMenu.comp;

    return item;
  };

  return (
    <div
      className="main_container"
      id="main_container"
      style={open ? {} : { width: "100%" }}
    >
      <main>{showSubMenu()}</main>
    </div>
  );
};
