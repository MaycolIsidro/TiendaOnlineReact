function Navbar({
    cartCount,
    toggleCart
}) {

    return (
        <nav className="navbar">

            <h2>Mi Tienda</h2>

            <button
                className="cart-button"
                onClick={toggleCart}
            >
                🛒 {cartCount}
            </button>

        </nav>
    );
}

export default Navbar;