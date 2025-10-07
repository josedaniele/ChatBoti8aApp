import React from "react";
import { Link } from "react-router-dom";
import { Button } from "react-bootstrap";
import styles from "./NavBar.module.css"

const Header: React.FC = () => {
  return (
    <header>
        <h1 className={styles.navbtn}>i8a Solutions</h1>  
      <nav>
          <Link to="/" className={styles.linkNav}>Inicio</Link>
          <Link to="/admins" className={styles.linkNav}>Admins</Link>
          <Link to="/superadmins" className={styles.linkNav}>SuperAdmins</Link>
          <Link to="/enterprises" className={styles.linkNav}>Empresas</Link>
          <Link to="/users" className={styles.linkNav}>Usuarios</Link>
          <Link to="/files" className={styles.linkNav}>Archivos</Link>
          <Button variant="light">
              LOGOUT
          </Button>
      </nav>
    </header>
  );
};

export default Header;
