import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Produtos from "./components/Produtos";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './App.css'
import Contato from "./components/Contato";
import Produto from "./components/Produto";

const AppReact = () => {
    return (
    <div className="App">
        <BrowserRouter>
        <Header />
            <Routes className="content">
                <Route path="/" element={<Produtos />} />
                <Route path="produto/:id" element={<Produto />} />
                <Route path="contato" element={<Contato />} />
            </Routes>
        <Footer />
        </BrowserRouter>
    </div>
)};

export default AppReact;