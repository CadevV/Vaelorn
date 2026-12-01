import { Route, Routes } from "react-router-dom"
import StartPage from "./pages/StartPage/StartPage"
import CreateChar from "./pages/Create/CreateChar"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/create" element={<CreateChar />} />
      </Routes>
    </>
  )
}

export default App
