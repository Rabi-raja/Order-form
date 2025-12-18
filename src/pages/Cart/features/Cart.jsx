import React from 'react'
import './Cart.css'

const Cart = ({ thumbnail, id, Name, price, onAddCart }) => {
  return (
    <div className='items'>
     
      <div className="allproducts">
        <img src={thumbnail} alt="Product" />
        <h2 className='ID'>{id}</h2>
        <h2 className='Name'>{Name}</h2>
        <h2 className='Price'>{price}</h2>

        <button className='cartBtn' onClick={() => onAddCart({ id, Name, price, thumbnail })}>
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default Cart
