
import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Register = () => {

    const { register } = useContext(UserContext);
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!name.trim() || !email.trim()) {
            alert("Compila tutti i campi!");
            return;
        }

        // Salviamo i dati nel Context
        register({
            name: name,
            email: email
        });

        // Andiamo alla pagina dei post
        navigate("/posts");
    };

    return (
        <div>
            <h1>Registrazione</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Inserisci il nome"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Inserisci l'email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">
                    Registrati
                </button>

            </form>
        </div>
    );
};

export default Register;
