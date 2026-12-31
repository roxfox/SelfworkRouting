
import { useForm } from "react-hook-form";

function Login() {

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">

      <div className="card bg-base-100 w-full max-w-md shadow-xl">

        <div className="card-body">

          <h1 className="text-3xl font-bold text-center mb-2">
            Login
          </h1>

          <p className="text-center text-base-content/60 mb-4">
            Accedi al tuo account
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-4"
          >

            {/* CAMPO EMAIL */}
            <div className="form-control">

              <label className="label">
                <span className="label-text font-semibold">
                  Email
                </span>
              </label>

              <input
                type="email"
                placeholder="Inserisci la tua email"
                className="input input-bordered w-full"
                maxLength={50}
                {...register("email", {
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

            {/* CAMPO PASSWORD */}
            <div className="form-control">

              <label className="label">
                <span className="label-text font-semibold">
                  Password
                </span>
              </label>

              <input
                type="password"
                placeholder="Inserisci la password"
                className="input input-bordered w-full"
                maxLength={50}
                {...register("password", {
                  required: "La password è obbligatoria",
                  maxLength: {
                    value: 50,
                    message: "La password non può superare 50 caratteri"
                  }
                })}
              />

              {errors.password && (
                <p className="text-error text-sm mt-1">
                  {errors.password.message}
                </p>
              )}

            </div>

            {/* PULSANTE LOGIN */}
            <button
              type="submit"
              className="btn btn-primary w-full mt-4"
            >
              Accedi
            </button>

          </form>

        </div>
      </div>

    </div>
  );
}

export default Login;
