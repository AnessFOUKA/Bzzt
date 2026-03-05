import "./signIn.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Error from "./Error";

function SignIn() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    async function sendData(email, password) {
        try {
            const response = await fetch("http://localhost:3000/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const responseJSON = await response.json();

            if (!response.ok) {
                if (responseJSON.error) {
                    setError(responseJSON.error);
                } else {
                    setError("Email ou mot de passe incorrect");
                }
                return;
            }

            // Succès
            setError(null);
            console.log(responseJSON);

            sessionStorage.setItem("token", responseJSON.token);
            sessionStorage.setItem("username", responseJSON.username);

            navigate("/"); // redirection après connexion
        } catch (err) {
            console.error(err);
            setError("Erreur de connexion au serveur");
        }
    }

    return (
        <section id="viewRoute">
            <section id="formBox">
                <div id="title"><label>Connexion</label></div>

                <label className="hint">email</label>
                <input type="text" id="email" className="field" />

                <label className="hint">mot de passe</label>
                <input type="password" id="password" className="field" />

                <button className="button" onClick={() => {
                    sendData(
                        document.getElementById("email").value,
                        document.getElementById("password").value
                    );
                }}>
                    Se connecter
                </button>

                <button className="button" onClick={() => {
                    const a = document.createElement("a");
                    a.href = "http://localhost:3000/api/auth/google";
                    a.click();
                }}>
                    se connecter avec google
                </button>

                <label className="link" onClick={() => navigate("/signUp")}>
                    Pas encore de compte ? S'inscrire
                </label>
            </section>

            {error && <Error message={error} setError={setError} />}
        </section>
    );
}

export default SignIn;