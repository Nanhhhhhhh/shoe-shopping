import axios from "axios";
import Cookies from "js-cookie";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";

const UserIcon = () => {
    const isAuthenticated = useSelector(store => store.isAuthenticated);
    const user = useSelector(store => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [displayDiv, setDisplayDiv] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);
    
    useEffect(() => {
        if (isAuthenticated && user && user.id) {
            const fetchNotifications = async () => {
                try {
                    const token = window.localStorage.getItem('token') || Cookies.get('token');
                    const res = await fetch(`http://localhost:8080/api/notifications/user/${user.id}`, {
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    });
                    if (res.ok) {
                        const data = await res.json();
                        setNotifications(data);
                    }
                } catch (error) {
                    console.error("Error fetching notifications:", error);
                }
            };
            fetchNotifications();
            // Poll every 10 seconds
            const interval = setInterval(fetchNotifications, 10000);
            return () => clearInterval(interval);
        }
    }, [isAuthenticated, user]);
    const routes = [
        {id:0, name:'account', route:'/users/account', isAuthenticated: true},
        {id:1, name:'saved shoes', route:'/savedShoes', isAuthenticated: true},
        {id:2, name:'login', route:'/users/login', isAuthenticated: false},
        {id:3, name:'logOut', isAuthenticated: true},
        {id:4, name:'register', route:'/users/register', isAuthenticated: false}
    ]

    const handleLogOut = async () => {
        const confirmLogout = window.confirm('Are you sure you want to logout?');
        if(confirmLogout){
            try{
                await axios.post('http://localhost:8080/api/users/logout');
            }catch(err){
                console.log(err.message);
            }finally{
                dispatch( {type:'logout'} )
                Cookies.remove('token');
                Cookies.remove('token', { path: '/' });
                Cookies.remove('token', { sameSite: 'none', secure: true });
                Cookies.remove('token', { path: '/', sameSite: 'none', secure: true });
                localStorage.removeItem('user');
                localStorage.removeItem('token');
                navigate('/');
            }
        }
    }

    const unreadCount = notifications.filter(n => !n.read).length;

    return(
        <div className="userIcon">
            <div className="icon" onClick={() => setDisplayDiv(!displayDiv)}>
                {   !isAuthenticated
                    ?   <i className="fa-solid fa-circle-user"></i>
                    :   <img src={`/users_img/${(user && user.profile && user.profile.profilePic) ? user.profile.profilePic : 'no-img.jpg'}`} alt="" />
                }
            </div>
            
            {isAuthenticated && (
                <div className="notification-icon" onClick={() => setShowNotifications(!showNotifications)} style={{position: 'relative', marginLeft: '15px', cursor: 'pointer'}}>
                    <i className="fa-regular fa-bell" style={{fontSize: '1.2rem'}}></i>
                    {unreadCount > 0 && (
                        <span className="badge bg-danger" style={{position: 'absolute', top: '-5px', right: '-10px', fontSize: '0.7rem'}}>{unreadCount}</span>
                    )}
                    
                    {showNotifications && (
                        <div className="notification-dropdown" style={{
                            position: 'absolute', 
                            top: '30px', 
                            right: '0', 
                            width: '300px', 
                            backgroundColor: 'white', 
                            boxShadow: '0 4px 8px rgba(0,0,0,0.1)', 
                            zIndex: 1000,
                            borderRadius: '5px',
                            padding: '10px'
                        }}>
                            <h6>Notifications</h6>
                            {notifications.length === 0 ? (
                                <p className="text-muted small">No notifications</p>
                            ) : (
                                <ul className="list-unstyled" style={{maxHeight: '300px', overflowY: 'auto'}}>
                                    {notifications.map(n => (
                                        <li key={n.id} className={`p-2 border-bottom ${!n.read ? 'bg-light' : ''}`}>
                                            <p className="mb-1 small">{n.message}</p>
                                            <small className="text-muted" style={{fontSize: '0.7rem'}}>{new Date(n.createdAt).toLocaleString()}</small>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                </div>
            )}

            {displayDiv && (
                <div className="user-menu">
                    {routes.map( r =>
                        (isAuthenticated === r.isAuthenticated || r.isAuthenticated == null)
                        &&
                        (
                            r.name === 'logOut'
                            ?   <span onClick={()=>handleLogOut()} key={r.id}>{r.name}</span>
                            :   <NavLink key={r.id} to={r.route} onClick={()=>setDisplayDiv(false)}>{r.name}</NavLink> 
                        ) 
                    )}
                </div>
            )}
        </div>
    )
}

export default UserIcon;