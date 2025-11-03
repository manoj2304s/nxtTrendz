import {Component} from 'react'
import CartContext from '../../context/CartContext'

import './index.css'

class CartSummary extends Component {
  calculateSummaryPrice = cartList =>
    cartList.reduce((sum, item) => sum + item.price * item.quantity, 0)

  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value
          const totalAmount = this.calculateSummaryPrice(cartList)

          return (
            <div className="cart-summary-container">
              <h1 className="cart-summary-order-total">
                Order Total:{' '}
                <span className="cart-summary-rs-style">
                  Rs {totalAmount}/-
                </span>
              </h1>
              <p className="cart-summary-order-items">
                {cartList.length} items in cart
              </p>
              <button className="cart-summary-checkout-btn" type="button">
                Checkout
              </button>
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}
export default CartSummary
