import reactLogo from "./assets/react-core-concepts.png";
import componentImage from "./assets/components.png";

import propsImg from "./assets/config.png";
import jsxImg from "./assets/jsx-ui.png";
import stateImg from "./assets/state-mgmt.png";

import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div>
      <header>
        <Header />
        <Body />
      </header>

      <main>
        <section id="core-concepts">
        <h2>Core Concepts </h2>

        <ul>
          <CoreConcepts
            title="Components"
            description="The core UI building blocks."
            image={componentImage}
          />

          <CoreConcepts
            title="JSX"
            description="HTML-like syntax in JavaScript."
            image={jsxImg}
          />

          <CoreConcepts
            title="Props"
            description="Pass data between components."
            image={propsImg}
          />

          <CoreConcepts
            title="State"
            description="Manage dynamic data."
            image={stateImg}
          />
        </ul>
        
        </section>
        <Footer />
      </main>

     
    </div>
  );
}

function Body() {
  return <p>Hello Suresh</p>;
}

const readDesc = ["Fundamentals", "Crucial", "Core"];

function genRandoInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

const desc = readDesc[genRandoInt(2)];

function Header() {
  return (
    <div>
      <img src={reactLogo} alt="React Logo" />

      <h1>React Essentials</h1>

      <p>{desc} React concepts you will need for almost any app you are going to build!</p>
    </div>
  );
}

function CoreConcepts(props) {
  return (
    <li>
      <img src={props.image} alt={props.title} />

      <h3>{props.title}</h3>

      <p>{props.description}</p>
    </li>
  );
}

export default App;