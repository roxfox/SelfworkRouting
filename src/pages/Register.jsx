function Register() {
  return (
    <div>
      <h1>Registrazione</h1>

      <form>
        <input type="text" placeholder="Inserisci il tuo nome" />
        <input type="email" placeholder="Inserisci la tua email" />
        <input type="password" placeholder="Inserisci la password" />
        <button type="submit">Registrati</button>
      </form>
    </div>
  );
}

export default Register;