
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar bg-primary text-primary-content shadow-lg px-6">

      <div className="flex-1">
        <Link to="/" className="text-xl font-bold">
          MyProject
        </Link>
      </div>

      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/posts">Posts</Link>
          </li>

          <li>
            <Link to="/login">Login</Link>
          </li>

          <li>
            <Link to="/register">Register</Link>
          </li>

        </ul>
      </div>

    </div>
  );
}

export default Navbar;
