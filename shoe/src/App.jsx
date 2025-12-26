import Home from "./components/home";
import Men from "./components/men";
import Women from "./components/women";
import Login from "./components/login";
import Loginmobile from "./components/loginmobile";
import Signin from "./components/signin";
import Shoe1 from "./components/shoe1";
import Shoe2 from "./components/shoe2";
import Shoe3 from "./components/shoe3";
import Shoe4 from "./components/shoe4";
import Shoe5 from "./components/shoe5";
import Shoe6 from "./components/shoe6";
import Shoe7 from "./components/shoe7";
import Shoe8 from "./components/shoe8";
import Shoe9 from "./components/shoe9";
import Cloth from "./components/cloth";
import Cloth1 from "./components/cloth1";
import Cloth2 from "./components/cloth2";
import Cloth3 from "./components/cloth3";
import Cloth4 from "./components/cloth4";
import Cloth5 from "./components/cloth5";
import Kid1 from "./components/kid1";
import Kid2 from "./components/kid2";
import Kid3 from "./components/kid3";

import Cart from "./components/cart";

import "./App.css";
import "./index.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Pages */}
        <Route path="/men" element={<Men />} />
        <Route path="/women" element={<Women />} />
        <Route path="/log" element={<Login />} />
        <Route path="/mobile" element={<Loginmobile />} />
        <Route path="/sign" element={<Signin />} />

        {/* Shoe Details */}
        <Route path="/shoe1" element={<Shoe1 />} />
        <Route path="/shoe2" element={<Shoe2 />} />
        <Route path="/shoe3" element={<Shoe3 />} />
        <Route path="/shoe4" element={<Shoe4 />} />
        <Route path="/shoe5" element={<Shoe5 />} />
        <Route path="/shoe6" element={<Shoe6 />} />
        <Route path="/shoe7" element={<Shoe7 />} /> 
        <Route path="/shoe8" element={<Shoe8 />} />
        <Route path="/shoe9" element={<Shoe9 />} />
        <Route path="/cloth" element={<Cloth />} />
        <Route path="/cloth1" element={<Cloth1 />} />
        <Route path="/cloth2" element={<Cloth2 />} />
        <Route path="/cloth3" element={<Cloth3 />} />
        <Route path="/cloth4" element={<Cloth4 />} />
        <Route path="/cloth5" element={<Cloth5 />} />
        <Route path="/kid1" element={<Kid1 />} />
        <Route path="/kid2" element={<Kid2 />} />
        <Route path="/kid3" element={<Kid3 />} />


        {/* Cart */}
        <Route path="/cart" element={<Cart />} />

      </Routes>
    </BrowserRouter>
  );
}
