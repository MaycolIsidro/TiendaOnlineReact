function Cart({
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    isCartOpen,
    toggleCart
}) {

    const total = cartItems.reduce(
        (sum, item) =>
            sum + item.price * item.quantity,
        0
    );

    return (
        <>
            {isCartOpen && (
                <div
                    className="overlay"
                    onClick={toggleCart}
                />
            )}

            <div
                className={`cart-sidebar ${
                    isCartOpen
                        ? "open"
                        : ""
                }`}
            >
                <div className="cart-header">
                    <h2>Carrito</h2>

                    <button
                        onClick={toggleCart}
                    >
                        X
                    </button>
                </div>

                {cartItems.length === 0 ? (
                    <p>
                        Tu carrito está vacío
                    </p>
                ) : (
                    <>
                        {cartItems.map(item => (

                            <div
                                key={item.id}
                                className="cart-item"
                            >
                                <h4>
                                    {item.name}
                                </h4>

                                <p>
                                    S/ {item.price}
                                </p>

                                <div className="quantity-controls">

                                    <button
                                        onClick={() =>
                                            decreaseQuantity(item.id)
                                        }
                                    >
                                        -
                                    </button>

                                    <span>
                                        {item.quantity}
                                    </span>

                                    <button
                                        onClick={() =>
                                            increaseQuantity(item.id)
                                        }
                                    >
                                        +
                                    </button>

                                </div>
                            </div>
                        ))}

                        <h3>
                            Total: S/ {total}
                        </h3>
                    </>
                )}
            </div>
        </>
    );
}

export default Cart;