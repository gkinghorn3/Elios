import { useInView } from "react-intersection-observer";

import CocktailElement from "./CocktailElement";
import { BtnMain } from '../../components';

import "./menu.scss";

const cocktails = [
  {
    name: "A Walk on the Wild Side",
    price: "£12.00",
    specs:
      "Monkey 47 Sloe Gin, Absolut Wild Berry, Sugar, Lemon Juice, Raspberry Purée, a Dash of Aquafaba",
  },
  {
    name: "Irish Espresso Martini",
    price: "£12.00",
    specs:
      "Kraken, Cazcabel Coffee, Homemade Guinness Syrup, Espresso, Guinness Float",
  },
  {
    name: "Peach Iced Tea",
    price: "£12.00",
    specs:
      "Grey Goose Peach & Rosemary, Archers, Homemade Earl Grey Syrup, Lemon Juice, topped with London Essence White Peach & Jasmine",
  },
  {
    name: "Mango Tiki",
    price: "£12.00",
    specs:
      "Langs Mango & Ginger, Absolut Mango, Pineapple Juice, Mango Shotta, Lime Juice, Sugar Syrup, Passionfruit Purée",
  },
  {
    name: "Junebug",
    price: "£12.00",
    specs:
      "Midori, Malibu, Crème de Banane, Pineapple Juice, Sugar Syrup, Lime Juice, a Dash of Aquafaba",
  },
  {
    name: "Pick n’ Mix",
    price: "£12.00",
    specs:
      "Blackberry Whitley Neill, Kwai Feh, Cranberry Juice, Sugar Syrup, Lime Juice, Raspberry & Passionfruit Purée",
  },
  {
    name: "Honeydew Sour",
    price: "£12.00",
    specs:
      "Muddled Honeydew Melon & Honey, Grey Goose Watermelon & Basil, Lemon Juice, Sugar Syrup, a Dash of Aquafaba",
  },
  {
    name: "Old Barbados",
    price: "£12.00",
    specs:
      "Bumbu Rum, Lime Juice, Angostura Bitters, Sugar Syrup, topped with Prosecco",
  },
  {
    name: "Honey Old Fashioned",
    price: "£12.00",
    specs:
      "Monkey Shoulder, Jack Daniel’s Honey, Angostura Bitters, Brown Sugar, Extra Honey",
  },
  {
    name: "Raspberry Ripple",
    price: "£12.00",
    specs:
      "Bacardi Raspberry, Beefeater Pink, Lemon Juice, Pineapple Juice, Grenadine, Raspberry Purée",
  },
];

const Menu = () => {
  const [ref, inView] = useInView({ triggerOnce: true });
  const [ref2, inView2] = useInView({ triggerOnce: true });

  return (
    <section id='menu' className="menu-container">
      <div className="section-titles">
        <h3>Menu</h3>
        <h2>- Signature Cocktails -</h2>
      </div>
      <div className="menu-image-container">
        <img
          ref={ref2}
          src="/images/negroni1.webp"
          className={`second-img ${inView2 ? "second-img-animation" : ""}`}
        />
        <img
          ref={ref}
          src="/images/espressoMartini.webp"
          className={`first-img ${inView ? "first-img-animation" : ""}`}
        />
      </div>
      <div className="menu-cocktails-container">
        {cocktails.map((cocktail) => (
          <CocktailElement
            price={cocktail.price}
            name={cocktail.name}
            flavourProfile={cocktail.flavourProfile}
            specs={cocktail.specs}
            key={cocktail.name}
          />
        ))}
      </div>
    <BtnMain btnText="See full menu" link="/assets/elios-drinks-menu.pdf" />
    </section>
  );
};

export default Menu;
