import React from "react";
import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import styles from "./Card.module.css"
import shared from "../Shared/Common.module.css"
interface CardEntityProps {
  title: string;
  description: string;
  buttonLabel?: string;
  path: string;
}

const Card: React.FC<CardEntityProps> = ({
  title,
  description,
  buttonLabel,
  path,
}) => {

  return (
    <div className={styles.cardEntity}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardEntityDescription}>
        {description}
      </p>
      <Link to={path}>
        <Button variant="light" className={shared.buttonEntityLight}>
          {buttonLabel || `Gestionar ${title}`}
        </Button>
      </Link>
    </div>
  );
};

export default Card;
