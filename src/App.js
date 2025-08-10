import React from "react";
import Navbar from "./components/navbar";
import AppCard from "./components/AppCard";
import { getByTitle } from "@testing-library/dom";

function App() {
  const apps = [
    {
      title: 'Fleet Management System',
      description: 'Request for vehicles',
      image: 'https://telecel.com.gh/static/Mobile_Money-1fd49ab5808f51cf244fa2e16ee9cf95.webp'
    },
    {
      title: 'AskHR’s Digital Assistant',
      description: 'Get quick HR help',
      image: 'https://telecel.com.gh/static/one_family-9e526028048211a6dc7f9b1035ba1cc2.webp'
    },
    {
      title: 'Identity Access Management',
      description: 'Control access to digital resources',
      image: 'https://telecel.com.gh/static/ready_loan_tall-6a79f314c35b35dde204b147909f8107.webp'
    },
    {
      title: 'Identity Access Management',
      description: 'Control access to digital resources',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJMfrNHJROh54qamMngL_gb8iieomGys7OnQ&s'
    },
    {
      title: 'Identity Access Management',
      description: 'Control access to digital resources',
      image: 'https://telecel.com.gh/static/data-voice-sms-9cc00b2a40fc03b41f5055c435cc76f9.webp'
    },
    {
      title: 'Identity Access Management',
      description: 'Control access to digital resources',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrImy53rb8ZqjlfbFhrAgNYrEJ5tqcpHnudw&s'
    }
  ];

  return(
    <div>
      <Navbar />
      <div className="container mt-4">
      <h2 className="mb-4">Applications Dashboard</h2>
      <div className="row">
        {apps.map((app, index) =>(
          <AppCard
          key={index}
          title={app.title}
          description={app.description}
          image={app.image}
          />
        ))}
      </div>
    </div>
  </div>
  );
}

export default App;


/*import logo from './logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );
}

export default App;*/