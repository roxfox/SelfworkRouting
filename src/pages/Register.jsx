
import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const Register = () => {

    const { register } = useContext(UserContext);
    const navigate = useNavigate();

    const {
        register: registerField,
        handleSubmit,
        formState: { errors }
    } = useForm();

    const onSubmit = (data) => {

        register({
            name: data.name,
            email: data.email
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

                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        className="space-y-4"
                    >

                        {/* CAMPO NOME */}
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
                                maxLength={50}
                                {...registerField("name", {
                                    required: "Il nome è obbligatorio",
                                    maxLength: {
                                        value: 50,
                                        message: "Il nome non può superare 50 caratteri"
                                    }
                                })}
                            />

                            {errors.name && (
                                <p className="text-error text-sm mt-1">
                                    {errors.name.message}
                                </p>
                            )}

                        </div>

                        {/* CAMPO EMAIL */}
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
                                maxLength={50}
                                {...registerField("email", {
                                    required: "L'email è obbligatoria",
                                    maxLength: {
                                        value: 50,
                                        message: "L'email non può superare 50 caratteri"
                                    }
                                })}
                            />

                            {errors.email && (
                                <p className="text-error text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}

                        </div>

                        {/* PULSANTE REGISTRAZIONE */}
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
