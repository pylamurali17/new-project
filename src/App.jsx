import { useState } from "react";
import Login from "./components/login";
import Dashboard from "./components/Dashboard";
import Profile from "./components/profile";
import Registered from "./components/Registered";
import SignupPage from "./components/SignupPage";
import Tournaments from "./components/Tournaments";
import Help from "./components/Help";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentPage("dashboard");
  };

  const changePage = (page) => {
    setCurrentPage(page);
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setCurrentPage("dashboard");
  };

  return (
    <>
      {!isLoggedIn ? (
        // if not logged in, allow login or signup
        currentPage === "signup" ? (
          <SignupPage changePage={changePage} />
        ) : (
          <Login onLoginSuccess={handleLoginSuccess} changePage={changePage} />
        )
      ) : (
        <>
          {currentPage === "dashboard" && (
            <Dashboard changePage={changePage} logout={logout} />
          )}
          {currentPage === "profile" && (
            <Profile changePage={changePage} logout={logout} />
          )}
          {currentPage === "registered" && (
            <Registered changePage={changePage} logout={logout} />
          )}
          {currentPage === "tournaments" && (
            <Tournaments changePage={changePage} logout={logout} />
          )}
          {currentPage === "help" && (
            <Help changePage={changePage} logout={logout} />
          )}
        </>
      )}
    </>
  );
}

export default App;
