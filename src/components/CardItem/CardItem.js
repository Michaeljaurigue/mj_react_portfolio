import React from "react";
import { Link } from "react-router-dom";

const isExternal = (path) => /^https?:\/\//i.test(path || "");

function CardItem(props) {
  const content = (
    <>
      <figure className="cards__item__pic-wrap" data-category={props.label}>
        {props.src ? (
          <img
            src={props.src}
            alt={props.label || "Project"}
            className="cards__item__img"
          />
        ) : (
          <div className="cards__item__img cards__item__placeholder">
            <span>{props.label}</span>
          </div>
        )}
      </figure>
      <div className="cards__item__info">
        <h5 className="cards__item__text">{props.text}</h5>
      </div>
    </>
  );

  return (
    <li className="cards__item">
      {isExternal(props.path) ? (
        <a
          className="cards__item__link"
          href={props.path}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      ) : props.path ? (
        <Link className="cards__item__link" to={props.path}>
          {content}
        </Link>
      ) : (
        <div className="cards__item__link">{content}</div>
      )}
    </li>
  );
}

export default CardItem;
