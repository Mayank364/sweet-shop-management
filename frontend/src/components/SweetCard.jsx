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
    onPurchase(sweet.id, quantity);
    setQuantity(1);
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
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{sweet.name}</h3>
      
      <div className="mb-4">
        <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
          {sweet.category}
        </span>
      </div>

      <p className="text-gray-600 mb-4">{sweet.description || 'No description'}</p>

      <div className="mb-4">
        <p className="text-2xl font-bold text-green-600">₹{sweet.price}</p>
        <p className={`text-sm ${sweet.quantity > 0 ? 'text-gray-600' : 'text-red-600'}`}>
          Stock: {sweet.quantity} units
        </p>
      </div>

      {/* Purchase Section */}
      <div className="flex gap-2 mb-3">
        <input
          type="number"
          min="1"
          max={sweet.quantity}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-20 px-2 py-1 border border-gray-300 rounded"
          disabled={sweet.quantity === 0}
        />
        <button
          onClick={handlePurchase}
          disabled={sweet.quantity === 0}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {sweet.quantity === 0 ? 'Out of Stock' : 'Purchase'}
        </button>
      </div>

      {/* Admin Actions */}
      {isAdmin && (
        <div className="border-t pt-3 mt-3 space-y-2">
          {!showRestock ? (
            <>
              <button
                onClick={() => setShowRestock(true)}
                className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 text-sm"
              >
                Restock
              </button>
              <button
                onClick={() => onDelete(sweet.id)}
                className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 text-sm"
              >
                Delete
              </button>
            </>
          ) : (
            <div className="space-y-2">
              <input
                type="number"
                min="1"
                value={restockAmount}
                onChange={(e) => setRestockAmount(Number(e.target.value))}
                className="w-full px-2 py-1 border border-gray-300 rounded"
                placeholder="Restock amount"
              />
              <div className="flex gap-2">
                <button
                  onClick={handleRestock}
                  className="flex-1 bg-green-600 text-white py-1 rounded hover:bg-green-700 text-sm"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setShowRestock(false)}
                  className="flex-1 bg-gray-400 text-white py-1 rounded hover:bg-gray-500 text-sm"
                >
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
