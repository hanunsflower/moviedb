import React from 'react'
import { BrowserRouter } from 'react-router-dom'

import Header from "./Component/Header/Header";
import Banner from './Component/Banner/Banner';
import DisplayRow from './Component/DisplayRow/DisplayRow';
import Footer from './Component/Footer/Footer';

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Banner />
        <DisplayRow/>
        <Footer/>
      </BrowserRouter>
    </>
  );
}

export default App