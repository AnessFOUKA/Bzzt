import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Error from "./Error";

function SignUp() {
    const navigate = useNavigate();
    const [error, setError] = useState(null);

    // Champs du formulaire
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    async function sendData() {
        // Vérification côté client (optionnelle mais pratique)
        if (password !== confirmPassword) {
            setError("Les mots de passe ne correspondent pas");
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ username, email, password })
            });

            const responseJSON = await response.json();

            if (!response.ok) {
                if (responseJSON.error) {
                    setError(responseJSON.error || "Erreur serveur");
                } else if (responseJSON.errors) {
                    setError(responseJSON.errors[0].msg || "Erreur serveur");
                }
                return;
            }

            // Succès
            setError(null);
            // Tu peux stocker quelque chose si besoin, ex :
            // document.cookie = `username=${username}; path=/;`;

            navigate("/signIn"); // redirection après inscription
        } catch (err) {
            console.error(err);
            setError("Impossible de contacter le serveur");
        }
    }

    return (
        <section id="viewRoute">
            <section id="formBox">
                <div id="title"><label>Inscription</label></div>

                <label className="hint">nom d'utilisateur</label>
                <input
                    type="text"
                    className="field"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <label className="hint">email</label>
                <input
                    type="text"
                    className="field"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label className="hint">mot de passe</label>
                <input
                    type="password"
                    className="field"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <label className="hint">confirmez le mot de passe</label>
                <input
                    type="password"
                    className="field"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button className="button" onClick={sendData}>
                    S'inscrire
                </button>

                <label className="link" onClick={() => navigate("/signIn")}>
                    Déjà un compte ? Se connecter
                </label>
            </section>

            {error && <Error message={error} setError={setError} />}
        </section>
    );
}

export default SignUp;