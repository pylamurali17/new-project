import Navbar from "./Navbar";

function Layout({ children, onLogout }) {
  return (
    <div>
      <Navbar onLogout={onLogout} />
      <div>{children}</div>
    </div>
  );
}

export default Layout;
