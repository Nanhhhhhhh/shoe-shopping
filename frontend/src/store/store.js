import React from "react";
import {legacy_createStore} from "redux";

const userFromStorage = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
const cartFromStorage = localStorage.getItem('shoesCart') ? JSON.parse(localStorage.getItem('shoesCart')) : [];

const init_State = {
    isAuthenticated : !!userFromStorage,
    brands : null,
    categories: null,
    shoes : null,
    shoesCart : cartFromStorage,
    total : 0,
    user : userFromStorage,
    savedShoes : []
}

const reducer = (state = init_State, action) => {
    switch (action.type) {
        case 'setIsAuthenticated' :
            localStorage.setItem('isAuthenticated', action.payload.case);
            return {...state, isAuthenticated : action.payload.case}

        case 'logout' :
            localStorage.removeItem('shoesCart');
            localStorage.removeItem('user');
            localStorage.removeItem('isAuthenticated');
            return {...state, isAuthenticated :false , user :null, savedShoes :[], shoesCart: []}

        case 'setSavedShoes' :
            return {...state, savedShoes : action.payload.data}

        case 'setUser' :
            localStorage.setItem('user', JSON.stringify(action.payload.user));
            return {...state, user : action.payload.user}

        case 'setBrands' :
            return {...state, brands : action.payload.brands};

        case 'setCategories' :
            return {...state, categories : action.payload.categories};

        case 'setShoes' :
            return {...state, shoes : action.payload.shoes};

        case 'setShoesCart' :
            localStorage.setItem('shoesCart', JSON.stringify(action.payload.data));
            return {...state, shoesCart : action.payload.data};

        case 'setTotal' :
            let total = 0;
            state.shoesCart.forEach(shoe => total += shoe.total )
            return {...state, total : total};
            
        case 'addShoeToCart' :
            const shoe1 = action.payload.shoe;
            const exists = state.shoesCart.some((e) => e.id === shoe1.id);
            if(!exists){
                shoe1.quantity = 1;
                shoe1.total = shoe1.price;
                alert('Shoe successfully added ✅');
                const newCart = [...state.shoesCart, shoe1];
                localStorage.setItem('shoesCart', JSON.stringify(newCart));
                return {...state, shoesCart : newCart }
            }else{
                alert('Shoe already exists !!');
                return state
            }

        case 'deleteShoeFromCart' :
            const T = state.shoesCart.filter( e => e.id !== action.payload.id);
            localStorage.setItem('shoesCart', JSON.stringify(T));
            return {...state, shoesCart : T};

        case 'increment' :
            const T2 = state.shoesCart;
            const shoe2 = action.payload.shoe;
            T2.forEach( e => {
                if(e.id === shoe2.id && shoe2.quantity < 10){
                    e.quantity++;
                    e.total = e.price * e.quantity
                }
            });
            localStorage.setItem('shoesCart', JSON.stringify([...T2]));
            return {...state, shoesCart : [...T2] };
            
        case 'decrement' :
            const T3 = state.shoesCart;
            const shoe3 = action.payload.shoe;
            T3.forEach( e => {
                if(e.id === shoe3.id && shoe3.quantity > 1){
                    e.quantity--;
                    e.total = e.price * e.quantity
                }
            });
            localStorage.setItem('shoesCart', JSON.stringify([...T3]));
            return {...state, shoesCart : [...T3] };

        default :
            return state;
    }
}

const store = legacy_createStore(reducer);
export default store;