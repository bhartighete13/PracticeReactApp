import logo from './logo.svg';
import './App.css';
import BookList from './BookList';
import { BookList2 } from './BookList2';
import { BookLIst3 } from './BookLIst3';
import { UseStateData } from './UseState/UseStateData';
import { UseStateData01 } from './UseState/UseStateData01';
import { UseStateArrayOfObjects } from './UseState/UseStateArrayOfObjects';
import { UseEffectData } from './UseEffect/UseEffectData';
import { UseEffectGitHubUserData } from './UseEffect/UseEffectGitHubUserData';
import { ControlInputForm } from './Forms/ControlInputForm';
import { MultiInputForm } from './Forms/MultiInputForm';
import { UseRefDemo } from './UseREfHook/UseRefDemo';
import { PropDrillingDemo } from './PropDrilling/PropDrillingDemo';
import { UseContextDemo } from './PropDrilling/UseContextDemo';
import { ReducerCounter } from './Reducer/ReducerCounter';
import { BrowserRouter } from 'react-router-dom';
import { Route } from 'react-router-dom';
import { Routes } from 'react-router-dom';
import { Home } from './Rounting/Home';
import { About } from './Rounting/About';
import { Main } from './Rounting/Main';
import { Products } from './Rounting/Products';
import { SingleProduct } from './Rounting/SingleProduct';
import { AllProducts } from './ShopingCart/AllProducts';
import { useState } from 'react';
import { Cart } from './ShopingCart/Cart';

function App() {
  var [cart,setCart]=useState([])
  return (
    <div >
      {/* <BrowserRouter>
      <Routes> */}
        {/* // <Route path='/' element={<h1>This is Main Component</h1>} />
        // <Route path='/home' element={<h1>This is Home Componeent</h1>}/>
        // <Route path='/about' element={<h1>This is about Comopnent</h1>}/> */}
        {/* <Route path='/'  element={<Main/>}>
            <Route path='/home'  element={<Home/>}/>
            <Route path='/about'  element={<About/>}/>
            <Route path='/products'  element={<Products/>}/>
            <Route path='/products/:productId' element={<SingleProduct/>}/>
            <Route path='/allproducts' element={<AllProducts cart={cart} setCart={setCart}/>}/>
            <Route path='/cart' element={<Cart cart={cart} setCart={setCart}/>}/>
        </Route>

      </Routes>
      </BrowserRouter> */}
      {/* <h1>Hello World</h1>
      <h3>Welcome to react class</h3> */}
      {/* <Greet></Greet> */}
      {/* <Greet/> */}
      {/* <Greeting/> */}
      {/* <Greeting2></Greeting2> */}
      {/* <BookList></BookList> */}
      {/* < BookList2></BookList2> */}
      {/* < BookLIst3></BookLIst3> */}
      {/* <UseStateData></UseStateData> */}
      {/* <UseStateData01></UseStateData01> */}
      {/* <UseStateArrayOfObjects></UseStateArrayOfObjects> */}
      {/* <UseEffectData></UseEffectData> */}
      {/* <UseEffectGitHubUserData></UseEffectGitHubUserData> */}
      {/* <ControlInputForm></ControlInputForm> */}
      {/* <MultiInputForm></MultiInputForm> */}
      {/* <UseRefDemo></UseRefDemo> */}
      <PropDrillingDemo></PropDrillingDemo>
      {/* <UseContextDemo></UseContextDemo> */}
      {/* <ReducerCounter></ReducerCounter> */}

    </div>
  );
}
function Greet()
{
  return (<div><h3>Good Morning students this is from greet function</h3>
          <h4>This is heading</h4></div>
  )
}
//Anonymous function
var Greeting=function()
{
return (<div><h3>Anonymous function</h3></div>)  
}
//Arrow function
var Greeting2=()=>{
  return (<div style={{color:'red',backgroundColor:'lightgray'}}><h3>Arrow Function</h3></div>)
}
export default App;
