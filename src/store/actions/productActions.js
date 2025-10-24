export const addProduct = (product) => ({
    type: 'ADD_PRODUCT',
    payload: product
});
export const searchProduct = (searchProduct) => ({
    type: 'SEARCH_PRODUCT',
    payload: searchProduct
});
export const deleteProduct = (productID) => ({
    type: 'DELETE_PRODUCT',
    payload: productID
});
export const updateQuantity = (productID, quantity) => ({
    type: 'UPDATE_QUANTITY',
    payload: { productID, quantity }
});
export const toggleProductInWishList = (productID, inWishList) => ({
    type: 'TOGGLE_PRODUCT_IN_WISH_LIST',
    payload: { productID, inWishList }
});
