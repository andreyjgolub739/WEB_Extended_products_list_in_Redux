const initialState = { products: [], filteredProducts: [] };

const productReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'ADD_PRODUCT':
            const newProducts = [...state.products, action.payload];
            return { ...state,
                     products: newProducts,
                     filteredProducts: newProducts };
        case 'SEARCH_PRODUCT':
            if (!action.payload) {
                return { ...state, filteredProducts: state.products };
            }
            const searchedProducts = state.products.filter(p => 
                p.name.toLowerCase().includes(action.payload.toLowerCase())
            );
            return { ...state, filteredProducts: searchedProducts };
        case 'DELETE_PRODUCT':
            const filteredListProducts = state.products.filter(p => p.id !== action.payload);
            return { ...state,
                     products: filteredListProducts,
                     filteredProducts: filteredListProducts };
        case 'UPDATE_QUANTITY':
            const updatedProducts = state.products.map(p => {
                if (p.id === action.payload.productID) {
                    return { ...p, quantity: action.payload.quantity };
                }
                return p;
            });
            return { ...state,
                     products: updatedProducts,
                     filteredProducts: updatedProducts };
        case 'TOGGLE_PRODUCT_IN_WISH_LIST':
            const toggledProducts = state.products.map(p => {
                if (p.id === action.payload.productID) {
                    return { ...p, inWishList: !action.payload.inWishList };
                }
                return p;
            });
            return { ...state,
                     products: toggledProducts,
                     filteredProducts: toggledProducts };
        default:
            return state;
    }
};

export default productReducer;