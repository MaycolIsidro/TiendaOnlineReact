import { useState } from "react";

import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";

import products from "../data/products";

function Home({
    addToCart,
    openModal,
    favorites,
    toggleFavorite
}) {

    const [searchTerm, setSearchTerm] =
        useState("");

    const [selectedCategory,
        setSelectedCategory] =
        useState("Todos");

    const filteredProducts =
        products.filter(product => {

            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(
                        searchTerm.toLowerCase()
                    );

            const matchesCategory =
                selectedCategory === "Todos"
                ||
                product.category ===
                selectedCategory;

            return (
                matchesSearch &&
                matchesCategory
            );
        });

    return (
        <div className="home">

            <h1>Productos</h1>

            <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />

            <CategoryFilter
                selectedCategory={
                    selectedCategory
                }
                setSelectedCategory={
                    setSelectedCategory
                }
            />

            <div className="products-container">

                {filteredProducts.map(
                    product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                            openModal={openModal}
                            favorites={favorites}
                            toggleFavorite={toggleFavorite}
                        />
                    )
                )}

            </div>
        </div>
    );
}

export default Home;