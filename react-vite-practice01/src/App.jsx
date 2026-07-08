import reactLogo from "./assets/react-core-concepts.png";
import {CoreConcepts} from "./components/CoreConcepts.jsx";
import Footer from "./components/Footer.jsx";
import TabButton from "./components/TabButtons.jsx"

import {useState} from 'react';


function App() {
  const [selectedtopic , setSelectedTopic ]= useState('please click a button');
 
  function handleSelect(selectedButton){
    console.log(selectedButton);
    setSelectedTopic(selectedButton);
    // select button componnet jsx or state or props 

  }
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
          <CoreConcept
             {...CoreConcepts[0]}
          />
 <CoreConcept
             {...CoreConcepts[1]}
          />
          <CoreConcept
             {...CoreConcepts[2]}
          />
 <CoreConcept
             {...CoreConcepts[3]}
          />
          
        </ul>
        
        </section>

        <section id="examples">
        <h2> Examples </h2>
        <menu>
        <TabButton onSelect={() => handleSelect('componetns') }>Components  </TabButton>
        <TabButton onSelect={() => handleSelect('jsx') }>JSX </TabButton>
        <TabButton onSelect={() => handleSelect('props') }>Props </TabButton>
        <TabButton onSelect={() => handleSelect('stage') }>State </TabButton> </menu>
        </section>
        
        {selectedtopic}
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

function CoreConcept({image , title , description}) {
  return (
    <li>
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>{description}</p>
    </li>
  );
}

export default App;