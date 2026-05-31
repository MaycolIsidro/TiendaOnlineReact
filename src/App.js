import "./App.css";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Home from "./pages/Home";
import ProductModal from "./components/ProductModal";

function App() {

    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);

    const [selectedProduct, setSelectedProduct] =
    useState(null);

    const [favorites, setFavorites] =
    useState([]);

    const openModal = (product) => {
        setSelectedProduct(product);
    };

    const closeModal = () => {
        setSelectedProduct(null);
    };

    const toggleCart = () => {
        setIsCartOpen(!isCartOpen);
    };

    const [toastMessage, setToastMessage] =
    useState("");

    const addToCart = (product) => {

      setToastMessage(
          `${product.name} agregado al carrito`
      );

      setTimeout(() => {
          setToastMessage("");
      }, 2000);

        const existingProduct = cartItems.find(
            item => item.id === product.id
        );

        if (existingProduct) {

            const updatedCart = cartItems.map(item =>
                item.id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            );

            setCartItems(updatedCart);
            return;
        }

        setCartItems([
            ...cartItems,
            {
                ...product,
                quantity: 1
            }
        ]);
    };

    const increaseQuantity = (id) => {

        setCartItems(prev =>
            prev.map(item =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            )
        );
    };

    const decreaseQuantity = (id) => {

        setCartItems(prev =>
            prev
                .map(item =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity - 1
                        }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    };

    const toggleFavorite = (productId) => {

        const exists =
            favorites.includes(productId);

        if (exists) {

            setFavorites(
                favorites.filter(
                    id => id !== productId
                )
            );

            return;
        }

        setFavorites([
            ...favorites,
            productId
        ]);
    };

    return (
        <div>

            <Navbar
                cartCount={cartItems.length}
                toggleCart={toggleCart}
            />

            <Home
                addToCart={addToCart}
                openModal={openModal}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
            />

            <Cart
                cartItems={cartItems}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                isCartOpen={isCartOpen}
                toggleCart={toggleCart}
            />

            {
                toastMessage && (
                    <div className="toast">
                        {toastMessage}
                    </div>
                )
            }

            <ProductModal
                product={selectedProduct}
                closeModal={closeModal}
                addToCart={addToCart}
            />

        </div>
    );
}

export default App;