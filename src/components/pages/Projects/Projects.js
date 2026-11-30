import React from "react";
import CardItem from "../../CardItem/CardItem";
import "./Projects.css";

function Cards() {
  return (
    <div className="cards">
      <h1>Web Development</h1>
      <div className="cards__container">
        <div className="cards__wrapper">
          <ul className="cards__items">
            <CardItem
              text="WordPress | Local SEO : The home of my digital marketing studio. Local SEO and websites for small businesses and nonprofits. Click to see the live site!"
              label="MapDrop Digital"
              path="https://mapdropdigital.com/"
            />
            <CardItem
              src="images/sparkysteps michael jaurigue website.PNG"
              text="Shopify | SEO : I design, manage and maintain the website for my own pet care business. Click the image to see the live site!"
              label="Sparky Steps Website"
              path="https://sparkysteps.com/"
            />
          </ul>
          <ul className="cards__items">
            <CardItem
              src="images/mj_nachicago.jpg"
              text="Wix | UI/UX | SEO : Website design, SEO and content for a nonprofit school of philosophy. Click the image to see the live site!"
              label="New Acropolis Chicago Website"
              path="https://www.nachicago.org/"
            />
            <CardItem
              src="images/cuethehumans.PNG"
              text="WordPress : A just-for-fun philosophy blog and book club I run with friends. Click the image to see the live site!"
              label="Cue The Humans Blog"
              path="https://cuethehumans.com/"
            />
            <CardItem
              text="WordPress : Hip-hop meets philosophy. Articles and community covering every element of hip-hop. Click to see the live site!"
              label="The Philosophical Cypher"
              path="https://philosophicalcypher.com/"
            />
          </ul>
          <ul className="cards__items">
            <CardItem
              src="images/se_project_aroundtheus.jpg"
              text="React | API | Node.js | Git : Allows users to add and delete cards, customize profile picture, and change the name of the user. Click the image to see the live site!"
              label="Around the US"
              path="https://aroundtheuswithmj.netlify.app/"
            />
            <CardItem
              src="images/se_project_wtwr_react.jpg"
              text="React | API | Express | MongoDB | Node.js | Git : This app uses an API to recommend an outfit based on the weather. Click the image to see the live site!"
              label="WTWR Weather Outfit App"
              path="https://wtwrapp.netlify.app/"
            />
          </ul>
          <ul className="cards__items">
            <CardItem
              src="images/se_project_coffeeshop.jpg"
              text="HTML | CSS | JavaScript | Git : Coffeeshop landing page for a fictional company. Click the image to see the live site!"
              label="Practicum CoffeeShop"
              path="https://michaeljaurigue.github.io/se_project_coffeeshop/"
            />
            <CardItem
              src="images/se_project_library.jpg"
              text="HTML | CSS : A simple landing page for a fictional company. Click the image to see the live site!"
              label="SE Project Library"
              path="https://michaeljaurigue.github.io/se_project_library/"
            />
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Cards;
