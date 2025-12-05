// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import NavBar from "./components/NavBar";
import EconomyPage from "./components/EconomyPage";
import CulturePage from "./components/CulturePage";
import CorrelationPage from "./components/CorrelationPage";
import { countryData } from "./data/sampleData";

function App() {
  return (
    <div className="App">
      <Header />
      <NavBar />
      <Routes>
        <Route path="/" element={<CorrelationPage data={countryData} />} />
        <Route path="/economy" element={<EconomyPage data={countryData} />} />
        <Route path="/culture" element={<CulturePage data={countryData} />} />
      </Routes>
    </div>
  );
}

export default App;
