function ProductModal({
    product,
    closeModal,
    addToCart
}) {

    if (!product) return null;

    return (
        <div
            className="modal-overlay"
            onClick={closeModal}
        >
            <div
                className="product-modal"
                onClick={(e) =>
                    e.stopPropagation()
                }
            >
                <button
                    className="close-btn"
                    onClick={closeModal}
                >
                    X
                </button>

                <img
                    src={product.image}
                    alt={product.name}
                />

                <h2>{product.name}</h2>

                <p>
                    {product.description}
                </p>

                <h3>
                    S/ {product.price}
                </h3>

                <p>
                    Stock: {product.stock}
                </p>

                <button
                    onClick={() =>
                        addToCart(product)
                    }
                >
                    Agregar al carrito
                </button>
            </div>
        </div>
    );
}

export default ProductModal;