import React, { useEffect }  from "react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import Cookies from "js-cookie";

const Traitement = () => {
    const dispatch = useDispatch();
    const shoesCart = useSelector(store => store.shoesCart);
    // const isAuthenticated = useSelector(store => store.isAuthenticated);
    // const user = useSelector(store => store.user);

    useEffect(()=>{
        document.cookie = `cookie_name=cookie_value; SameSite=None; Secure`;

        const token = Cookies.get('token') || window.localStorage.getItem('token');
        const userStr = window.localStorage.getItem('user');

        if(token && !userStr){
            console.warn('Token exists but user not in localStorage. Logging out.');
            Cookies.remove('token');
            Cookies.remove('token', { path: '/' });
            window.localStorage.removeItem('token'); // Ensure token is removed from localStorage too
            dispatch( {type:'setIsAuthenticated', payload:{case: false}} )
        } else {
            dispatch( {type:'setIsAuthenticated', payload:{case: !!token}} )
        }
        // console.log(!!token);

        // shoes
        console.log("Fetching shoes...");
        axios.get('http://localhost:8080/api/shoes')
        .then(res => {
            console.log("Shoes fetched successfully:", res.data.length);
            dispatch({type:'setShoes', payload:{shoes:res.data}}) 
        })
        .catch(err => console.error("Error fetching shoes:", err))
        
        //brands
        axios.get('http://localhost:8080/api/brands')
        .then(res => dispatch({type:'setBrands', payload:{brands:res.data}}) )
        .catch(err => console.error(err))

        //categories
        axios.get('http://localhost:8080/api/categories')
        .then(res => dispatch({type:'setCategories', payload:{categories:res.data}}) )
        .catch(err => console.error(err))

        // shoesCart persistence handled in store.js
    }, [dispatch])

    useEffect(()=>{
        // user
        const userStr = window.localStorage.getItem('user');
        const userObj = userStr ? JSON.parse(userStr) : null;
        
        if(userObj) dispatch( {type:'setUser', payload:{user: userObj}} );
        else dispatch( {type:'setUser', payload:{user: null}} );
    }, [dispatch])

    useEffect(()=>{
        // savesShoes
        const userStr = window.localStorage.getItem('user');
        const userObj = userStr ? JSON.parse(userStr) : null;

        if(userObj && userObj.id){
            axios.get(`http://localhost:8080/api/savedShoes/${userObj.id}`)
            .then(res => dispatch({type:'setSavedShoes', payload:{data:res.data}}))
            .catch(err => console.error(err))
        }
    }, [dispatch])
}

export default Traitement;