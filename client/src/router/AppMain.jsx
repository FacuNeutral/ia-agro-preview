import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppRouter } from "./AppRouter";
import { Header } from "../components/Global/Header/Header";
import { SlideMenu } from "../components/Global/SlideMenu/SlideMenu";

export const AppMain = () => {
  return (
    <BrowserRouter>
      <Header />
      <SlideMenu />

      <Routes>
        <Route path="/*" element={<AppRouter />} />
      </Routes>
    </BrowserRouter>
  );
};
