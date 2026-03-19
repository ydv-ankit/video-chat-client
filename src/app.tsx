import { BrowserRouter, Route, Routes } from "react-router"
import VideoInterface from "./pages/video-interface"
import Home from "./pages/home"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<VideoInterface />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
