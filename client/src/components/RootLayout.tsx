import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../features/auth/AuthProvider";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/pricing", label: "Pricing" },
  { to: "/charities", label: "Charities" },
  { to: "/draws", label: "Draws" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/admin", label: "Admin" }
];

export function RootLayout() {
  const { user, signOut, loading } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Golf Charity Subscription Platform</p>
          <NavLink to="/" className="brand">
            Play with purpose.
          </NavLink>
        </div>
        <nav className="nav">
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                isActive ? "nav-link nav-link-active" : "nav-link"
              }
            >
              {item.label}
            </NavLink>
          ))}
          {loading ? (
            <span className="status-chip">Checking session...</span>
          ) : user ? (
            <>
              <span className="status-chip">
                {user.fullName} ({user.role})
              </span>
              <button type="button" className="button button-secondary" onClick={() => void signOut()}>
                Sign out
              </button>
            </>
          ) : (
            <NavLink to="/auth" className="button button-primary">
              Subscribe
            </NavLink>
          )}
        </nav>
      </header>

      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}