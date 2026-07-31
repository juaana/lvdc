import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Ticker } from "./components/Ticker";
import { Hero } from "./components/Hero";
import { MainGrid } from "./components/MainGrid";
import { Footer } from "./components/Footer";

function Home() {
  return (
    <>
      <Header />
      <Ticker />
      <Hero />
      <MainGrid />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}