import "../css/global.css";
import { useState } from "react";
import Header from "../components/Header/Header";

interface LoginProps {
  aoCriarConta: () => void;
  aoEntrar: () => void;
}

export default function Login(props: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  async function acessSystem() {
    setMessage(""); // Limpa a mensagem antes de fazer a requisição

    try {
      const response = await fetch("http://localhost:3000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const dataToken = await response.json();
      //nessa variavel estou armazenando dados da autorização do token e preciso enviar uma nova autorização ao backend para acessar a rota protegida

      if (!response.ok) {
        setMessage(dataToken.message);
        return;
      }

      const acesso = await fetch("http://localhost:3000/sys-agend-admin", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${dataToken.token}`,
        },
      });

      const dadosAcesso = await acesso.json();

      if (!acesso.ok) {
        setMessage(dadosAcesso.message);
        return;
      }

      sessionStorage.setItem("authToken", dataToken.token);
      props.aoEntrar();
      setMessage(dataToken.message);
    } catch (error) {
      console.error(error);
      setMessage("Servidor indisponível");
    }
  }

  return (
    <>
      <main className="main">
        <Header />
        <div className="containerForm">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              acessSystem();
            }}
            className="form"
          >
            <img src="" alt="" className="formImg" />
            <p className="formParag">Acesso administrativo</p>
            <h3 className="formtitle">Bem-vindo(a) de volta</h3>
            <p className="formParag">
              Entre para acessar a área administrativa da clínica.
            </p>
            <label htmlFor="">E-mail</label>
            <input
              type="email"
              placeholder="voce@clinica.com.br"
              className="formInput"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <label htmlFor="">Senha</label>
            <input
              type="password"
              placeholder="Digite sua senha"
              className="formInput"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {message && <p className="formParag">{message}</p>}
            <button type="submit" className="formButton">
              Entrar
            </button>
            <span className="containerSignin">
              <p className="signinLabel">Recebeu um convite?</p>
              <button className="siginButton" onClick={props.aoCriarConta}>
                Crie sua conta
              </button>
            </span>
          </form>
        </div>
      </main>
    </>
  );
}
