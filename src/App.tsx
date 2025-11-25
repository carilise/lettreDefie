import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import './index.css'
import Home from "./assets/pages/Home";

function App() {


  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        {/* <Route path="/lobby" element={<GameLobby/>} /> */}
        {/* Tu pourras ajouter d'autres routes ici */}
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
