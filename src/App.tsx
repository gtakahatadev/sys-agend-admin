import { useState } from "react";
import Login from "./pages/Login";
import Signin from "./pages/Signin";
import Admin from "./pages/Admin.tsx";

export default function App() {
  const [tela, setTela] = useState("login");

  if (tela === "admin") {
    return <Admin aoSair={() => setTela("login")} />;
  }

  if (tela === "signin") {
    return <Signin aoEntrar={() => setTela("login")} />;
  }

  return (
    <>
      <Login
        aoCriarConta={() => setTela("signin")}
        aoEntrar={() => setTela("admin")}
      />
    </>
  );
}
