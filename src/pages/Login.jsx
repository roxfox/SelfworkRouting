
function Login() {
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

          <form className="space-y-4">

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
                required
              />
            </div>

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
                required
              />
            </div>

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
