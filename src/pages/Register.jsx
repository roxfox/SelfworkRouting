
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

        register({
            name: name,
            email: email
        });

        navigate("/posts");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">

            <div className="card bg-base-100 w-full max-w-md shadow-xl">

                <div className="card-body">

                    <h1 className="text-3xl font-bold text-center mb-2">
                        Registrazione
                    </h1>

                    <p className="text-center text-base-content/60 mb-4">
                        Inserisci i tuoi dati per continuare
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">
                                    Nome
                                </span>
                            </label>

                            <input
                                type="text"
                                placeholder="Inserisci il nome"
                                className="input input-bordered w-full"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-control">
                            <label className="label">
                                <span className="label-text font-semibold">
                                    Email
                                </span>
                            </label>

                            <input
                                type="email"
                                placeholder="Inserisci l'email"
                                className="input input-bordered w-full"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-full mt-4"
                        >
                            Registrati
                        </button>

                    </form>

                </div>
            </div>

        </div>
    );
};

export default Register;
