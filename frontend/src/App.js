import React from 'react'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Main from './components/web/Main';
import Login from './components/Auth/Login';
import ForgetPass from './components/Auth/ForgetPass';
import Register from './components/Auth/Register';
import Mainweb from './components/Auth/Mainweb';
import Heros from './components/Auth/Heros';
import Product from './components/Product';
import ProductDetail from './components/ProductDetails';
// import Contact from './components/Auth/Contact';
import './App.css';
import './md.css';
import './sm.css';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Mainweb />}>
          <Route index element={<Heros />} />
          <Route path="login" element={<Login />} />
          <Route path="heros" element={<Heros />} />
        </Route>
        {/* <Route path="/" element={<Mainweb />}>
          <Route index element={<Heros />} />
          <Route path="/heros" element={<Heros />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forgetpass" element={<ForgetPass />} />
          <Route path="/register" element={<Register />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path='/productdet' element={<ProductDetail />}/>
        </Route>
        <Route path="/main" element={<Main />}>
          <Route index element={<Main />} />
        </Route> */}
      </Routes>
    </Router>
  )
}

export default App