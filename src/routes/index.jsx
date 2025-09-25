import { Routes, Route } from "react-router-dom";
import { lazy } from "react";

const DashboardPage = lazy(() => import("../pages/DashboardPage"));
const PokemonPage = lazy(() => import("../pages/PokemonPage"));
const DetailPokemonPage = lazy(() => import("../pages/DetailPokemonPage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const Router = () => (
  <Routes>
    <Route path="/" element={<DashboardPage />} />
    <Route path="/pokemon" element={<PokemonPage />} />
    <Route path="/pokemon/:id" element={<DetailPokemonPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>
);

export default Router;
