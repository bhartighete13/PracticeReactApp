import React from 'react'
import { OneProduct } from './OneProduct'

export const Cart = ({cart,setCart}) => {
  return (
    <div>
        {cart.map((item)=>{
            // return(<>
            //         <h3>{product.name}</h3>
            //         <h3><i>Rs.{product.price}</i></h3>
            //         <img src={product.image} alt="not found" width="150px"/>
            //         </>)
        return( <OneProduct item={item} cart={cart} setCart={setCart}/>)
        })}

    </div>
  )
}
