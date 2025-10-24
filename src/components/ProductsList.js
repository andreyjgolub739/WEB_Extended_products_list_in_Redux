import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, deleteProduct, searchProduct, updateQuantity, toggleProductInWishList } from '../store/actions/productActions';

const ProductsList = () => {
    const { filteredProducts } = useSelector((state) => state);
    const dispatch = useDispatch();

    const [productName, setProductName] = useState('');
    const [quantity, setQuantity] = useState('');
    const [searchProd, setSearchProduct] = useState('');

    const handleAddProduct = () => {
        if (productName && quantity) {
            const newProduct = {
                id: Date.now(),
                name: productName,
                quantity: parseInt(quantity),
                inWishList: false
            };
            dispatch(addProduct(newProduct));
            setProductName('');
            setQuantity('');
        }
    };

    const handleSearchProduct = () => {
        dispatch(searchProduct(searchProd));
    };

    const handleDeleteProduct = (productID) => {
        dispatch(deleteProduct(productID));
    };

    const handleUpdateQuantity = (productID, quantity) => {
        dispatch(updateQuantity(productID, quantity));
    };

    const handleToggleInWishList = (productID, inWishList) => {
        dispatch(toggleProductInWishList(productID, inWishList));
    };

    return (
        <div>
            <fieldset>
                <input type="text"
                    placeholder="Product name"
                    value={productName}
                    onChange={(product) => setProductName(product.target.value)}
                    required
                />
                <input type="number"
                    placeholder="Quantity"
                    value={quantity}
                    onChange={(product) => setQuantity(product.target.value)}
                    required
                />
                <button onClick={handleAddProduct}>Add Product in list</button>
            </fieldset>
            <fieldset>
                <input type="text"
                    placeholder="Search item"
                    value={searchProd}
                    onChange={(product) =>setSearchProduct(product.target.value)}
                />
                <button onClick={handleSearchProduct}>Search Product in list</button>
            </fieldset>

            <ul>
                {filteredProducts.map((product) => (
                    <li key={product.id}>
                        {product.name} - Кількість: {product.quantity}
                        <br></br>
                        <button onClick={() => handleDeleteProduct(product.id)}>
                            Delete Product in list
                        </button>
                        <button onClick={() => {
                            const newQuantity = prompt("Enter new quantity:", product.quantity);
                            if (newQuantity !== null) {
                                handleUpdateQuantity(product.id, parseInt(newQuantity));
                            }
                        }}>
                            Update Quantity
                        </button>
                        <input type="checkbox"
                            checked={product.inWishList || false}
                            onChange={() => handleToggleInWishList(product.id, product.inWishList)}
                        />
                        <label>In Wish List</label>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ProductsList;