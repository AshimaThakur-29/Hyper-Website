import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Navbar from './Component/Navbar/Navbar.jsx';
import Partner from './Component/Partner/Partner.jsx';
import Product from './Component/Product/Product.jsx';
import Service from './Component/Service/Service.jsx';
import Form from './Component/Form/Form.jsx';
import Company from './Component/Company/Company.jsx';
import Career from './Component/Career/Career.jsx';
import News from './Component/News/News.jsx';
import Leader from './Component/Company/Leader.jsx';
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route path="/Product" element={<Product />}></Route>
        <Route path="/" element={<Partner />} ></Route>
          <Route path="/Partner" element={<Partner />} ></Route>
        <Route path="/Service" element={<Service />} ></Route>
        <Route path="/Form" element={<Form />} ></Route>
        <Route path="/Company" element={<Company />} ></Route>
        <Route path="/News" element={<News />} ></Route>
        <Route path="/leader" element={<Leader />} ></Route>
        <Route path="/Career" element={<Career />} ></Route>
      </Routes>

    </BrowserRouter>

  )
}

export default App
