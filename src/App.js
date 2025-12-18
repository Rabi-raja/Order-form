import { useState } from 'react';
import './App.css';
import OrderForm from './pages/OrderForm/features/OrderForm.jsx';
import Cart from './pages/Cart/features/Cart.jsx';
import eggshami from './assets/eggshami.jpeg';
import lapata from './assets/lapata.jpg';
import zingerwithfries from './assets/zingerwithfries.jpeg';
import doubledeckerwithfries from './assets/doubledeckerwithfries.jpeg';
import chickenshawarma from './assets/chickenshawarma.jpeg';
import zingersharwama from './assets/zingersharwama.jpeg';
import shawarmaplatter from './assets/shawarmaplatter.jpeg';
import chickenparathawithsauce from './assets/chickenparathawithsauce.jpg';
import pattyrollwithsauce from './assets/pattyrollwithsauce.jpeg';
import zingerrollparatha from './assets/zingerrollparatha.jpeg';
import seekhkababroll from './assets/seekhkababroll.jpg';
import clubsandwitchwithfries from './assets/clubsandwitchwithfries.jpeg';
import chickensandwitchwithfries from './assets/chickensandwitchwithfries.jpeg';
import plainfries from './assets/plainfries.jpeg';
import mayogarlicfries from './assets/mayogarlicfries.jpeg';
import pizzafries from './assets/pizzafries.jpeg';
import loadedfries from './assets/loadedfries.jpeg';
import chickenPanini from './assets/chickenPanini.jpeg';
import zingerpanini from './assets/zingerpanini.jpeg';
import zingerfriescoke from './assets/zingerfriescoke.jpeg';
import pattyfriescoke from './assets/pattyfriescoke.jpeg';
import twozingerfries from './assets/twozingerfries.jpg';
import twoparrtytwozingerfries from './assets/twoparrtytwozingerfries.jpg';
import latenight from './assets/latenight.jpeg';
import lemonsoda from './assets/lemonsoda.avif';
import brownie from './assets/brownie.webp';
import signature from './assets/signature.jpeg';


function App() {

  const itemData = [
// 

    {id:"1231", Name: "Egg Shami Burger" , price: "Rs 199", thumbnail:eggshami}, 
    {id:"1232", Name: "Lapata Burger" , price: "Rs 230", thumbnail:lapata },
    {id:"1233", Name: "Zinger Burger Served with Fries & Sauce" , price: "Rs 420", thumbnail: zingerwithfries}, 
    {id:"1234", Name: "Double decker burger Served with Fries & Sauce" , price: "Rs 590", thumbnail: doubledeckerwithfries},
    {id:"1235", Name: "Chicken Shawarma" , price: "Rs 250", thumbnail:chickenshawarma },
    {id:"1236", Name: "Zinger Shawarma" , price: "Rs 290", thumbnail: zingersharwama },
    {id:"1237", Name: "Shawarma Platter" , price: "Rs 450", thumbnail: shawarmaplatter },
    {id:"1238", Name: "Chicken Paratha Roll Served with Sauce" , price: "Rs 280", thumbnail: chickenparathawithsauce },
    {id:"1239", Name: "Patty Role Served with Sauce" , price: "Rs 280", thumbnail: pattyrollwithsauce },
  {id:"1240", Name: "Zinger Roll Paratha Served with Sauce" , price: "Rs 300", thumbnail: zingerrollparatha },
  {id:"1241", Name: "Seekh Kabab Roll Served with Sauce" , price: "Rs 280", thumbnail: seekhkababroll },
  {id:"1242", Name: "Club Sandwitch served with Fries & Sauce" , price: "Rs 450", thumbnail: clubsandwitchwithfries },
  {id:"1243", Name: "Chicken Sandwitch Served with Fries & Sauce" , price: "Rs 450", thumbnail: chickensandwitchwithfries},
  {id:"1244", Name: "Plain Fries" , price: "Rs 100", thumbnail: plainfries },
  {id:"1245", Name: "Mayo Garlic Fries" , price: "Rs 150", thumbnail: mayogarlicfries },
{id:"1246", Name: "Pizza Fries" , price: "Rs 400", thumbnail: pizzafries },
{id:"1248", Name: "Loaded Fries" , price: "Rs 450", thumbnail: loadedfries },
{id:"1249", Name: "Chicken Panini" , price: "Rs 499", thumbnail: chickenPanini },
{id:"1250", Name: "Zinger Panini" , price: "Rs 550", thumbnail: zingerpanini },
{id:"1252", Name: "Zinger Burger + Fries + Coke" , price: "Rs 500", thumbnail: zingerfriescoke },
{id:"1254", Name: "Crispy Patty Burger + Fries + Coke" , price: "Rs 500", thumbnail: pattyfriescoke },
{id:"1255", Name: "2 Zinger Burger + 1 Fries" , price: "Rs 849", thumbnail: twozingerfries },
{id:"1261", Name: "2 Crispy Patty Burger + 2 Zinger Burger + Fries + Small Drink" , price: "Rs 1549", thumbnail: twoparrtytwozingerfries },
{id:"1262", Name: "Late Night Lovers Deal: 2 Crispy Patty Burger + 1 Fries + 2 Cold Drinks" , price: "Rs 899", thumbnail: latenight },
{id:"1263", Name: "Friends Deal2: Zinger Burger + Crispy Patty Burger + 2 Fries + 3 Lemon Soda" , price: "Rs 1549", thumbnail: lemonsoda},
{id:"1264", Name: "Sweeto Combo: Zinger Burger + Fries + Browine" , price: "Rs 570", thumbnail: brownie },
{id:"1265", Name: "Signature Deal: Zinger Burger + Crispy Patty Burger  Moten Lava" , price: "Rs 999", thumbnail: signature },
]
  

  const [addCart, setCart] = useState([]);


const handleAddtoCart = (product) => {
  const exist = addCart.find((item) => item.id === product.id);
  if (exist) {
    setCart(
      addCart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  } else {
    setCart([...addCart, { ...product, quantity: 1 }]); // 👈 Add quantity here
  }
};



const quantityCount = (product) => {
  if (product.action === "increase") {
    setCart(
      addCart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  } else if (product.action === "decrease") {
    setCart(
      addCart.map((item) =>
        item.id === product.id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }
};

 

  return (
    <div className="App">
<div className="allproductsDis">
{itemData.map((product) =>

(
  
  <Cart 
  // {Avaiable products}
 id = {product.id}
Name = {product.Name}
price = {product.price}
thumbnail= {product.thumbnail}
onAddCart={ handleAddtoCart}
/>


 ) )}

</div>
<div className="headings">
<p>Product</p>
<p>Name</p>
<p>Price</p>
<p>Quantity</p>
</div>
{addCart.map((items) => (
  <div key={items.id} className="itemslist">
    <img src={items.thumbnail} alt={items.Name} /> 
    <p>{items.Name}</p>
    <p>{items.price}</p>
    <p>Quantity: {items.quantity}</p>

  <div className="btn2">
    <button className='plus' onClick={() => quantityCount({ ...items, action: "increase" })}>+</button>
    <button className='minus' onClick={() => quantityCount({ ...items, action: "decrease" })}>-</button>
  </div>
  </div>
))}

    
    </div>
  );
}

export default App;
