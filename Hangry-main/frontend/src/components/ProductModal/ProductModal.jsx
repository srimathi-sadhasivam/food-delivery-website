import React, { useContext } from 'react'
import './ProductModal.css'
import { StoreContext } from '../../context/StoreContext'
import { assets } from '../../assets/assets'

const ProductModal = ({ product, onClose }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)

  if (!product) return null

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="product-modal-close" onClick={onClose}>
          <img src={assets.cross_icon} alt="close" />
        </button>
        
        <div className="product-modal-body">
          <div className="product-modal-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-modal-info">
            <h2 className="product-modal-title">{product.name}</h2>
            <p className="product-modal-category">{product.category}</p>
            <p className="product-modal-description">{product.description}</p>
            <div className="product-modal-price">${product.price}</div>
            
            <div className="product-modal-actions">
              {!cartItems[product._id] ? (
                <button 
                  className="product-modal-add-btn"
                  onClick={() => addToCart(product._id)}
                >
                  <img src={assets.add_icon_white} alt="add" />
                  Add to Cart
                </button>
              ) : (
                <div className="product-modal-counter">
                  <button 
                    className="product-modal-counter-btn"
                    onClick={() => removeFromCart(product._id)}
                  >
                    <img src={assets.remove_icon_red} alt="remove" />
                  </button>
                  <span className="product-modal-quantity">{cartItems[product._id]}</span>
                  <button 
                    className="product-modal-counter-btn"
                    onClick={() => addToCart(product._id)}
                  >
                    <img src={assets.add_icon_green} alt="add" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
