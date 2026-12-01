import { BrowserRouter, Routes, Route } from "react-router-dom"
import API from "./components/API.jsx"
import Login from "./login.jsx"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<API />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
