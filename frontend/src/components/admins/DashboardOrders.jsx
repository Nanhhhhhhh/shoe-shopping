import React, { useEffect, useState } from "react";
import DashboardLeftSide from "./DashboardLeftSide";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Cookies from "js-cookie";

const DashboardOrders = () => {
    const user = useSelector(store => store.user);
    const isAuthenticated = useSelector(store => store.isAuthenticated)
    const navigate = useNavigate();
    const [carts, setCarts] = useState([]);
    const [activeTab, setActiveTab] = useState('NEW'); // NEW, PENDING, DELIVERED, REJECTED

    useEffect(() => {
        if(!isAuthenticated || user.role !== 'admin') navigate('/users/login');

        const fetchOrders = async () => {
            try {
                const token = window.localStorage.getItem('token') || Cookies.get('token');
                // Fetch by status instead of all
                const res = await axios.get(`http://localhost:8080/api/carts/status/${activeTab}`, {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setCarts(res.data);
            } catch (error) {
                console.error("Error fetching orders:", error);
            }
        };
        fetchOrders();
    }, [activeTab, isAuthenticated, user, navigate]); // Re-fetch when tab changes

    const handleStatusChange = async (id, action) => {
        try {
            const token = window.localStorage.getItem('token') || Cookies.get('token');
            await axios.put(`http://localhost:8080/api/carts/${id}/${action}`, {}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            // Refresh list
            const res = await axios.get(`http://localhost:8080/api/carts/status/${activeTab}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setCarts(res.data);
            alert(`Order ${action}ed successfully!`);
        } catch (error) {
            console.error(`Error ${action}ing order:`, error);
            alert(`Failed to ${action} order.`);
        }
    };

    return (
        <div className="content dashboardOrders">
            <DashboardLeftSide />
            <div className="rightSide">
                <div className="container mt-4">
                    <h2>Manage Orders</h2>
                    
                    <ul className="nav nav-tabs mb-3">
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'NEW' ? 'active' : ''}`} onClick={() => setActiveTab('NEW')}>New Orders</button>
                        </li>
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'PENDING' ? 'active' : ''}`} onClick={() => setActiveTab('PENDING')}>Pending</button>
                        </li>
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'DELIVERED' ? 'active' : ''}`} onClick={() => setActiveTab('DELIVERED')}>Delivered</button>
                        </li>
                        <li className="nav-item">
                            <button className={`nav-link ${activeTab === 'REJECTED' ? 'active' : ''}`} onClick={() => setActiveTab('REJECTED')}>Rejected</button>
                        </li>
                    </ul>

                    <table style={{width: '95%'}} className="table table-striped table-hover mx-auto my-5">
                        <thead className="text-muted">
                            <tr>
                                <td>#</td>
                                <td>Fullname</td>
                                <td>Address</td>
                                <td>Phone</td>
                                <td>Payment</td>
                                <td>Total</td>
                                <td>Date</td>
                                <td>Status</td>
                                <td>Actions</td>
                            </tr>
                        </thead>
                        <tbody>
                            {carts.map((cart) => (
                                <tr key={cart.id}>
                                    <td>{cart.id}</td>
                                    <td>{cart.fullname}</td>
                                    <td>{cart.adresse}</td>
                                    <td>{cart.phone}</td>
                                    <td>{cart.paymentMethod}</td>
                                    <td>{cart.total} DH</td>
                                    <td>{new Date(cart.createdAt).toLocaleDateString()}</td>
                                    <td><span className={`badge bg-${cart.status === 'NEW' ? 'primary' : cart.status === 'PENDING' ? 'warning' : cart.status === 'DELIVERED' ? 'success' : 'danger'}`}>{cart.status}</span></td>
                                    <td>
                                        {activeTab === 'NEW' && (
                                            <>
                                                <button className="btn btn-sm btn-success me-2" onClick={() => handleStatusChange(cart.id, 'confirm')}>Confirm</button>
                                                <button className="btn btn-sm btn-danger" onClick={() => handleStatusChange(cart.id, 'reject')}>Reject</button>
                                            </>
                                        )}
                                        {activeTab === 'PENDING' && (
                                            <button className="btn btn-sm btn-info" onClick={() => handleStatusChange(cart.id, 'deliver')}>Mark Delivered</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default DashboardOrders;
