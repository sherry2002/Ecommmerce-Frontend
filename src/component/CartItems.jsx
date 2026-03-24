import React from "react";
import { Minus, Plus, Trash } from "lucide-react";

const CartItem = ({ item }) => {
  const { removeFromCart, updateQuantity } = null;

  return (
    <div className="card rounded-lg border p-4 shadow-sm border-gray-700 bg-gray-800">
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div className="shrink-0">
          <img
            className="img-fluid rounded object-cover" 
            style={{ height: '5rem', width: 'auto' }} 
            src={item.image} 
            alt={item.name} 
          />
        </div>
        
        <div className="d-flex flex-column flex-md-row align-items-center justify-content-between mt-4 mt-md-0">
          <div className="d-flex align-items-center gap-2">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => updateQuantity(item._id, item.quantity - 1)}
            >
              <Minus className="text-gray-300" />
            </button>
            <span>{item.quantity}</span>
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => updateQuantity(item._id, item.quantity + 1)}
            >
              <Plus className="text-gray-300" />
            </button>
          </div>

          <div className="text-end mt-3 mt-md-0">
            <p className="mb-0 text-base font-bold text-emerald-400">${item.price}</p>
          </div>
        </div>

        <div className="flex-grow-1 mt-4 mt-md-0">
          <p className="mb-2 text-base font-medium text-white hover:text-emerald-400 hover:underline">
            {item.name}
          </p>
          <p className="text-sm text-gray-400">{item.description}</p>

          <div className="d-flex align-items-center gap-4 mt-3">
            <button
              className="btn btn-sm btn-link text-danger font-medium hover:text-danger"
              onClick={() => removeFromCart(item._id)}
            >
              <Trash />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
