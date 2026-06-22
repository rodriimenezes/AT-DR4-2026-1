import { Route, Routes } from "react-router";

import HomePage from "../pages/Home";

import pages from "./Pages";

export function AppRouter() {
  return (
    <Routes>
      <Route index element={<HomePage />} />
      {pages.map(({ path, element: Component }) => (
        <Route key={path} path={path} element={<Component />} />
      ))}
    </Routes>
  );
}