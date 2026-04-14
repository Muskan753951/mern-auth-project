import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="font-display text-2xl font-bold tracking-wide text-amber-900">
          NoonBite
        </Link>

        <nav className="flex items-center gap-3 text-sm sm:gap-5">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition ${isActive ? "text-amber-800" : "text-stone-600 hover:text-amber-900"}`
            }
          >
            Home
          </NavLink>

          {!isAuthenticated ? (
            <>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `transition ${isActive ? "text-amber-800" : "text-stone-600 hover:text-amber-900"}`
                }
              >
                Signup
              </NavLink>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `transition ${isActive ? "text-amber-800" : "text-stone-600 hover:text-amber-900"}`
                }
              >
                Login
              </NavLink>
            </>
          ) : (
            <>
              <NavLink
                to="/dashboard"
                className={({ isActive }) =>
                  `transition ${isActive ? "text-amber-800" : "text-stone-600 hover:text-amber-900"}`
                }
              >
                Dashboard
              </NavLink>
              <button
                onClick={handleLogout}
                className="px-1 py-2 text-stone-600 transition hover:text-amber-900"
              >
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
