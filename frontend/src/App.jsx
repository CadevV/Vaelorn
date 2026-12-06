import { Route, Routes } from "react-router-dom"
import StartPage from "./pages/StartPage/StartPage"
import CreateChar from "./pages/Create/CreateChar"
import FinalPerson from "./pages/FinalPerson/FinalPerson"

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/create" element={<CreateChar />} />
        <Route path="/final" element={<FinalPerson />} />
      </Routes>
    </>
  )
}

export default App
