import { useState } from 'react';

function CheckoutPage({ plant, onBack }) {
  const [quantity, setQuantity] = useState(1);
  const [includeCareKit, setIncludeCareKit] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const careKitPrice = 8;
  const totalPrice = plant.price * quantity + (includeCareKit ? careKitPrice : 0);

  const handleCheckout = () => {
    setOrderPlaced(true);
  };

  return (
    <div className="checkoutWrapper">
      <div className="checkoutCard">
        <button type="button" className="backBtn" onClick={onBack}>
          ← Back to Store
        </button>

        <img src={plant.image} alt={plant.name} className="checkoutImage" />
        <h2 className="checkoutTitle">{plant.name}</h2>
        <p className="checkoutUnitPrice">Unit Price: ${plant.price}</p>

        <ul className="checkoutFeatures">
          {(plant.features || []).map((item) => (
            <li key={item}>✓ {item}</li>
          ))}
        </ul>

        {/* Quantity Selector */}
        <div className="qtyRow">
          <span>Quantity:</span>
          <div className="qtyControls">
            <button
              type="button"
              className="qtyBtn"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            >
              −
            </button>
            <span className="qtyVal">{quantity}</span>
            <button
              type="button"
              className="qtyBtn"
              onClick={() => setQuantity((q) => q + 1)}
            >
              +
            </button>
          </div>
        </div>

        {/* Optional Care Kit */}
        <label className="addonRow">
          <input
            type="checkbox"
            checked={includeCareKit}
            onChange={(e) => setIncludeCareKit(e.target.checked)}
          />
          <span>Add Pruning & Soil Care Kit (+${careKitPrice})</span>
        </label>

        <div className="checkoutTotalRow">
          <span>Total Payable:</span>
          <strong>${totalPrice}</strong>
        </div>

        {orderPlaced ? (
          <div className="orderSuccessBox">
            ✅ Order confirmed for <strong>{quantity}x {plant.name}</strong> (${totalPrice})!
          </div>
        ) : (
          <button type="button" className="checkoutBtn" onClick={handleCheckout}>
            Proceed to Checkout (${totalPrice})
          </button>
        )}
      </div>
    </div>
  );
}

export default CheckoutPage;
