import React, {useEffect, useRef } from "react";
import ShoesInCart from "./ShoesInCart";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const isAuthenticated = useSelector(store => store.isAuthenticated);
    const user = useSelector(store => store.user);
    const shoesCart = useSelector(store => store.shoesCart);
    const total = useSelector(store => store.total);

    const cart = useRef({fullname:'', adresse:'', phone:'', paymentMethod:'cash on delivery'})
    
    useEffect(()=>{
        dispatch( {type:'setTotal'} );
    }, [shoesCart, dispatch]);

    const handleInput = (input) => {
        cart.current[input.name] = input.value;
    }

    const handleCart = async (event) => {
        event.preventDefault();
        if(isAuthenticated){
            const { fullname, adresse, phone, paymentMethod } = cart.current;
            if (paymentMethod && fullname && adresse && phone) {
                if(shoesCart.length > 0){
                    try{
                        const token = window.localStorage.getItem('token') || Cookies.get('token');
                        
                        if (!token) {
                            alert('Please login to place an order.');
                            navigate('/users/login', { state: { from: '/cart' } });
                            return;
                        }

                        if (!user || !user.id) {
                            alert('User not authenticated or invalid user data.');
                            navigate('/users/login', { state: { from: '/cart' } });
                            return;
                        }

                        const data = {
                            ...cart.current, 
                            total, 
                            user_id : user.id,
                            cart_items: shoesCart
                        }

                        console.log('Token being sent:', token);
                        console.log('Data being sent:', JSON.stringify(data)); // Stringify to see all fields

                        const res = await fetch('http://localhost:8080/api/carts/store', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'Authorization': `Bearer ${token}`
                            },
                            body: JSON.stringify(data)
                        });

                        if(res.status === 200){
                            dispatch( {type:'setShoesCart', payload:{data:[]}} );
                            navigate('/order-success');
                        } else if (res.status === 401) {
                            console.error('Authentication failed (401). Token might be expired.');
                            alert('Session expired. Please login again.');
                            window.localStorage.removeItem('token');
                            window.localStorage.removeItem('user');
                            Cookies.remove('token');
                            dispatch({type: 'setIsAuthenticated', payload: {case: false}});
                            navigate('/users/login', { state: { from: '/cart' } });
                        } else {
                            const contentType = res.headers.get("content-type");
                            let errorMessage = 'Unknown error';
                            if (contentType && contentType.indexOf("application/json") !== -1) {
                                const errorData = await res.json();
                                errorMessage = errorData.message || errorMessage;
                            } else {
                                errorMessage = await res.text();
                            }
                            console.error('Order failed status:', res.status, 'Message:', errorMessage);
                            alert('Order failed: ' + errorMessage);
                        }
                    }catch(error){
                        console.error("Order error:", error);
                        alert('Order error: ' + error.message);
                    }
                }else{
                    alert('the cart is empty');
                }
            }else{
                alert('all fields are required');
            }
        }else{
            navigate('/users/login');
        }
    }

    return(
        <div className="content">
            <div className="shopCart">
                    <div className="left">
                    <h2 className='my-2'>Orders</h2>
                    <hr className='my-4 text-dark'/>
                        <div className="carts">
                            {
                                shoesCart.length > 0
                                ?   <ShoesInCart />
                                :   <p className='emprty'>No Shoes Order Yet</p>
                            }
                        </div>
                    </div>
                    <div className="right p-4">
                        <h4 className='my-3 ps-2'>Order Summary</h4>
                        <hr className='my-3' />
                        <div className="form-container">
                            <p className='m-0'>Payment method</p>
                            <select onChange={(event)=>handleInput(event.target)} name="paymentMethod" className="form-select">
                                <option value='cash on delivery' className="text-capitalize">cash on delivery</option>
                                <option value='credit card' className="text-capitalize" disabled>credit card payment('not available for now')</option>
                            </select>
                            <p className='m-0 mt-2'>Full Name</p>
                            <input onChange={(event)=>handleInput(event.target)} name='fullname' type='text' className='form-control' placeholder='user' />
                            <p className='m-0 mt-2'>Adresse</p>
                            <input onChange={(event)=>handleInput(event.target)} name='adresse' type='text' className='form-control' placeholder='adresse' />
                            <p className='m-0 mt-2'>Phone Number</p>
                            <input onChange={(event)=>handleInput(event.target)} name='phone' type='tel' className='form-control' placeholder='+212-6..' />
                            <p className='my-4 fw-semibold'>Total : {total} DH</p>
                            <button className="btn btn-primary" onClick={handleCart}>Order</button>
                        </div>
                    </div>
                </div>
        </div>
    )
}

export default Cart;