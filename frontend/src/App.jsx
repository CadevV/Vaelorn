import { useEffect } from "react"
import { healthRpg } from "./services/apiRpg"

const App = () => {

  useEffect(()=>{
    const helth = async () => {
      const dados = await healthRpg()
      console.log(dados)
    }

    helth()
  }, [])

  return (
    <>
      <h1>Welcome to Vaelorn</h1>
    </>
  )
}

export default App
