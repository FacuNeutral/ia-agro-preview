import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppRouter } from "./AppRouter";
import { Header } from "../components/Global/Header/Header";
import { SlideMenu } from "../components/Global/SlideMenu/SlideMenu";
import { Auth } from "../pages/Auth";
import { useState } from "react";
import { useAuthServices } from "../services/useAuthServices";
import { HomeLogo } from "../components/Global/HomeLogo/HomeLogo";

export const AppMain = () => {
  const {
    auth: { logged },
  } = useAuthServices();

  return (
    <BrowserRouter>
      {logged ? (
        <>
          {/* <HomeLogo /> */}
          <Header />
          <SlideMenu />
          <Routes>
            <Route path="/*" element={<AppRouter />} />
          </Routes>
        </>
      ) : (
        <Routes>
          <Route path="/" element={<Auth />} />
        </Routes>
      )}
    </BrowserRouter>
  );
};
