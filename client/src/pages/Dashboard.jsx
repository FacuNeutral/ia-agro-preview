import { Home } from "../components/Dashboard/Home/Home";
import { Alertas } from "../components/Dashboard/Alertas/Alertas";
import { Dispositivos } from "../components/Dashboard/Dispositivos/Dispositivos";
import {
  Climatización,
  Abastecimiento,
  GestiónDeResiduos,
  Movimiento,
} from "../components/Dashboard/Infrastructura/_index";
import { useHomeServices } from "../services/useHomeServices";

export const Dashboard = () => {
  const {
    home: {
      menu: { sub_menu, stack },
    },
  } = useHomeServices();

  const addClassToRoot = () => {
    const rootElement = document.getElementById("root");
    if (rootElement) {
      rootElement.classList.add("look");
    }
  };

  const showSubMenu = () => {
    switch (sub_menu) {
      case "climatización":
        return <Climatización />;

      case "abastecimiento":
        return <Abastecimiento />;

      case "devices":
        return <Dispositivos />;

      case "alerts":
        return <Alertas />;

      default:
        return <Home />;
    }
  };

  return (
    <div className="main_container">
      <main>{showSubMenu()}</main>
    </div>
  );
};
