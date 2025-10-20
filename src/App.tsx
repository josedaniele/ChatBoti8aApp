import { useContext, useEffect, type JSX } from "react"
import Layout from "./Components/Layout/Layout"
import UserContext from "./Components/Context/UserContext";
import { setupApiInterceptors } from "./api";



const App = () : JSX.Element => {
  const { logout } = useContext(UserContext)!;

  useEffect(() => {
    setupApiInterceptors(logout);
  }, [logout]);

  return (
    <>
      <Layout/>
    </>
  )
}

export default App
