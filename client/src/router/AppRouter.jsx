import { Route, Routes } from "react-router-dom";

import { Dashboard } from "../pages/Dashboard";
import { Testing } from "../pages/Testing";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
    </Routes>
  );
};
