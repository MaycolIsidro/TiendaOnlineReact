function ProductCard({
    product,
    addToCart,
    openModal,
    favorites,
    toggleFavorite
}) {

    const isFavorite =
        favorites.includes(product.id);

    return (
        <div
            className="card"
            onClick={() =>
                openModal(product)
            }
        >

            <button
                className="favorite-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(
                        product.id
                    );
                }}
            >
                {isFavorite ? "❤️" : "🤍"}
            </button>

            <img
                src={product.image}
                alt={product.name}
            />

            <h3>{product.name}</h3>

            <p>
                S/ {product.price}
            </p>

            <button
                className="add-cart-btn"
                onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                }}
            >
                Agregar al carrito
            </button>

        </div>
    );
}

export default ProductCard;