import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import styles from "./NavBar.module.css"
import UserContext from "../../Context/UserContext";

const NavBar: React.FC = () => {
  const { logout } = useContext(UserContext)!; 
  const storedUser = localStorage.getItem("user");
  const user = storedUser ? JSON.parse(storedUser) : null;
  return (
    <header className={user?.role ? styles.headerLoggedIn : styles.headerLoggedOut}>
      <Link to="/" className={styles.link}>
        <h1 className={styles.navbtn}>i8a Solutions</h1>  
      </Link>
      <nav>
          {user?.role &&(
            <Link to="/" className={styles.linkNav}>Inicio</Link>
          )}
           {user?.role === "SuperAdmin" && (
          <>
            <Link to="/admins" className={styles.linkNav}>Admins</Link>
            <Link to="/superadmins" className={styles.linkNav}>SuperAdmins</Link>
            <Link to="/enterprises" className={styles.linkNav}>Empresas</Link>
          </>
          )}
          {user?.role === "Admin" && (
            <>
              <Link to="/wsp-users" className={styles.linkNav}>Usuarios</Link>
              <Link to="/files" className={styles.linkNav}>Archivos</Link>
            </>
          )}
          {user?.role &&(
            <Button variant="light" onClick={logout}>
                LOGOUT
            </Button>
          )}
      </nav>
    </header>
  );
};

export default NavBar;
