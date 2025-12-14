import { useState } from 'react';
import { sweetAPI } from '../services/api';

const SweetCard = ({ sweet, onPurchase, onDelete, onRestock, isAdmin }) => {
  const [quantity, setQuantity] = useState(1);
  const [restockAmount, setRestockAmount] = useState(10);
  const [showRestock, setShowRestock] = useState(false);

  const handlePurchase = () => {
  if (quantity > sweet.quantity) {
    alert('Not enough quantity available');
    return;
  }
  
  // Add confirmation
  if (window.confirm(`Purchase ${quantity} ${sweet.name} for ₹${sweet.price * quantity}?`)) {
    onPurchase(sweet.id, quantity);
    setQuantity(1);
    alert('Purchase successful! 🎉'); // Success message
  }
};

  const handleRestock = async () => {
    try {
      await sweetAPI.restock(sweet.id, restockAmount);
      setShowRestock(false);
      onRestock();
    } catch (error) {
      alert('Restock failed');
    }
  };

  return (
    <div className="sweet-card">
      <h3 className="sweet-name">{sweet.name}</h3>
      
      <div>
        <span className="sweet-category">{sweet.category}</span>
      </div>

      <p className="sweet-description">{sweet.description || 'No description'}</p>

      <div>
        <p className="sweet-price">₹{sweet.price}</p>
        <p className={sweet.quantity > 0 ? 'sweet-stock' : 'sweet-stock out-of-stock'}>
          Stock: {sweet.quantity} units
        </p>
      </div>

      <div className="purchase-section">
        <input
          type="number"
          min="1"
          max={sweet.quantity}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="quantity-input"
          disabled={sweet.quantity === 0}
        />
        <button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0}
          className="btn-purchase"
        >
          {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>
      </div>

      {isAdmin && (
        <div className="admin-actions">
          {!showRestock ? (
            <>
              <button onClick={() => setShowRestock(true)} className="btn-restock">
                Restock
              </button>
              <button onClick={() => onDelete(sweet.id)} className="btn-delete">
                Delete
              </button>
            </>
          ) : (
            <div>
              <input
                type="number"
                min="1"
                value={restockAmount}
                onChange={(e) => setRestockAmount(Number(e.target.value))}
                className="restock-input"
                placeholder="Restock amount"
              />
              <div className="restock-buttons">
                <button onClick={handleRestock} className="btn-confirm">
                  Confirm
                </button>
                <button onClick={() => setShowRestock(false)} className="btn-cancel">
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SweetCard;
