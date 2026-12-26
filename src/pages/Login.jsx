function Login() {
  return (
    <div>
      <h1>Login</h1>

      <form>
        <input type="email" placeholder="Inserisci la tua email" />
        <input type="password" placeholder="Inserisci la password" />
        <button type="submit">Accedi</button>
      </form>
    </div>
  );
}

export default Login;