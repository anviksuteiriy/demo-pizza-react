import React from "react";
import ReactDOM from "react-dom/client";
import './index.css';

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
    return (
        <div className="container" >
            <Header />
            <Menu />
            <Footer />
            <button className="btn">Order Now</button>
        </div>
    );
}

function Header() {
    return (
        <header className="header">
            <h1>
                Desi React Pizza Co.
            </h1>
        </header>
    );
}

function Menu() {
    const pizzas = pizzaData;
    const numPizza = pizzas.length;
    return (
        <main className="menu">
            <h2>Our Menu</h2>
            {
                numPizza > 0 ? (
                    <>
                        <p>Authentic italian cusinie pizza is world famous try our menu</p>
                        <ul className="pizzas">
                            {
                                pizzaData.map(pizza => <Pizza pizza={pizza} key={pizza.name} />)
                            }
                        </ul>
                    </>
                ) : "We are still working on menu please come back later."
            }
        </main>
    )
}

function Pizza({pizza}) { // props desstructuring
    return (
        <div className={`pizza ${pizza.soldOut ? 'sold-out': ''}`} >
            <img src={pizza.photoName} alt={pizza.name} />
            <div>
                <h3>{pizza.name}</h3>
                <p>{pizza.ingredients}</p>
                <span>{pizza.soldOut ? "SOLD OUT" : pizza.price + 3}</span>
            </div>
        </div>
    );
}

function Footer() {
    const hour = new Date().getHours();
    const openHour = 12;
    const closeHour = 22;
    const isOpen = hour >= openHour && hour <= closeHour;

    // if (hour > openHour && hour <= closeHour) {
    //     alert("we are currently open");
    // } else {
    //     alert("sorry we are closed");
    // }

    return <footer className="footer">{ isOpen ? <OrderMessage closeHour={closeHour} />  : <div>We are happy to welcome you between {openHour}:00 to {closeHour}:00. :)</div>}</footer>
    // return React.createElement('footer', null, "We are currently open");
}

function OrderMessage(props) {
    return <div className="order"><p>we are open until {props.closeHour}:00. Come Visit or order online</p></div>
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<React.StrictMode> <App /></React.StrictMode>); // good idea to use strict mode so debugging easy