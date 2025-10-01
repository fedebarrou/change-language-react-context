import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../views/Inicio";
import Profile from "../views/Perfil";

const RouterApp = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfil" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  )
}

export { RouterApp }