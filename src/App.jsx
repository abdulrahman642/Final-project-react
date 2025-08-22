import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './App.css'
import Navbar from './components/navbar/nav';
import { Route, Routes } from 'react-router-dom';
import Homepagesections from './components/homepagesections';
import Navbar2 from './components/nav/Navbar2';
import Shoppage from './components/shoppage/shoppage';
import HeroSection from './components/herosection/hero';
import Footer from './components/footer/Footer';
import Productpagedetails from './components/product/productpagedetails';
import Cardproduct from './components/card/card';
import ShoppingCartPage from './components/card/card';
import LoginPage from './components/navbar/loginpage';
import Checkout from './components/card/checkout';
function App() {
  return (
    <>
      <div>
        <Navbar2 />
      </div>
      <Navbar />
      <HeroSection />
      <ShoppingCartPage/>
      <Routes>
        <Route path='/' element={<Homepagesections />} />
        <Route path='/shoppage' element={<Shoppage />} />
        <Route path='/productdetails/:id' element={<Productpagedetails />} />
        <Route path='/cardproduct' element={<Cardproduct />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<LoginPage />} />
        <Route path='/checkout' element={<Checkout />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App
