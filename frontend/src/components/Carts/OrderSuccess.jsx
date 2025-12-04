import React from 'react';
import { Link } from 'react-router-dom';

const OrderSuccess = () => {
    return (
        <div className="container text-center my-5" style={{paddingTop: '100px'}}>
            <div className="card shadow-lg p-5 mx-auto" style={{maxWidth: '600px', borderRadius: '15px'}}>
                <div className="mb-4">
                    <i className="fas fa-check-circle text-success" style={{fontSize: '5rem'}}></i>
                </div>
                <h2 className="mb-3 fw-bold text-dark">Order Placed Successfully!</h2>
                <p className="text-muted mb-4">
                    Thank you for your purchase. Your order has been received and is being processed.
                </p>
                <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
                    <Link to="/" className="btn btn-primary btn-lg px-4 gap-3">
                        Continue Shopping
                    </Link>
                    <Link to="/cart" className="btn btn-outline-secondary btn-lg px-4">
                        View Cart
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess;
