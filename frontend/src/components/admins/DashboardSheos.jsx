import React, { useEffect } from "react";
import DashboardLeftSide from "./DashboardLeftSide";
import axios from "axios";
import Spinner from "../../partials/Spinner";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

const DashboardSheos = () => {
    const dispatch = useDispatch();
    const shoes = useSelector(store=>store.shoes);
    const brands = useSelector(store=>store.brands);
    const categories = useSelector(store=>store.categories);
    const user = useSelector(store => store.user);
    const isAuthenticated = useSelector(store => store.isAuthenticated)
    const navigate = useNavigate();
    const [showForm, setShowForm] = React.useState(false);
    const [formData, setFormData] = React.useState({
        title: '', gender: 'Men', price: '', qtStock: '', color: '', rating: '', imgPath: 'shoe1.jpg', brand_id: '', category_id: ''
    });

    const checkIsAuthenticated = () => {
        if(!isAuthenticated || user.role !== 'admin') navigate('/users/login')
    }

    const handleInput = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    }

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const payload = {
                ...formData,
                brand: { id: formData.brand_id },
                category: { id: formData.category_id }
            };
            const res = await axios.post('http://localhost:8080/api/shoes/store', payload);
            const {success, shoes} = res.data;
            if(success){
                dispatch( {type:'setShoes', payload:{shoes}} )
                setShowForm(false);
                alert('Shoe created successfully!');
            }
        } catch(err) {
            console.log(err.message);
        }
    }

    const handleDelete = async (shoe_id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this shoe?');
        if(confirmDelete){
            try{
                const res = await axios.delete(`http://localhost:8080/api/shoes/destroy/${shoe_id}`);
                const {success, shoes} = res.data;
                if(success){
                    dispatch( {type:'setShoes', payload:{shoes}} )
                }
            }catch(err){
                console.log(err.message);
            }
        }
    }

    useEffect(()=>{
        checkIsAuthenticated();
    }, [])
    
    return(
        <div className="content dashboardShoes">
            <DashboardLeftSide />
            <div className="rightSide">
                <button className="btn btn-primary m-3" onClick={()=>setShowForm(!showForm)}>
                    {showForm ? 'Close Form' : 'Add New Shoe'}
                </button>

                {showForm && (
                    <form onSubmit={handleCreate} className="p-4 border rounded m-3 bg-light">
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label>Title</label>
                                <input required type="text" name="title" className="form-control" onChange={handleInput} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Gender</label>
                                <select name="gender" className="form-control" onChange={handleInput}>
                                    <option value="Men">Men</option>
                                    <option value="Women">Women</option>
                                    <option value="Kids">Kids</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Price</label>
                                <input required type="number" name="price" className="form-control" onChange={handleInput} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Stock</label>
                                <input required type="number" name="qtStock" className="form-control" onChange={handleInput} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Color</label>
                                <input required type="text" name="color" className="form-control" onChange={handleInput} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Rating</label>
                                <input required type="number" step="0.1" name="rating" className="form-control" onChange={handleInput} />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Brand</label>
                                <select required name="brand_id" className="form-control" onChange={handleInput}>
                                    <option value="">Select Brand</option>
                                    {brands && brands.map(b => <option key={b.id} value={b.id}>{b.title}</option>)}
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label>Category</label>
                                <select required name="category_id" className="form-control" onChange={handleInput}>
                                    <option value="">Select Category</option>
                                    {categories && categories.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                                </select>
                            </div>
                            <div className="col-md-12 mb-3">
                                <label>Image Filename (e.g., shoe1.jpg)</label>
                                <input required type="text" name="imgPath" className="form-control" defaultValue="shoe1.jpg" onChange={handleInput} />
                            </div>
                            <div className="col-12">
                                <button type="submit" className="btn btn-success">Create Shoe</button>
                            </div>
                        </div>
                    </form>
                )}

                <table style={{width: '95%'}} className="table table-hover mx-auto my-5">
                    <thead className="text-muted">
                        <tr>
                            <td>#</td>
                            <td>image</td>
                            <td>title</td>
                            <td>gender</td>
                            <td>price</td>
                            <td>color</td>
                            <td>brand</td>
                            <td>actions</td>
                        </tr>
                    </thead>
                    <tbody>
                        {shoes == null
                            ?   <tr><td colSpan={8}><Spinner/></td></tr>
                            :   shoes.map( shoe =>
                                <tr key={shoe.id}>
                                    <td>{shoe.id}</td>
                                    <td>
                                        {shoe.imgPath == null 
                                            ?   <i className="fa-solid fa-circle-user"></i>
                                            :   <img src={`/shoes_img/${shoe.imgPath}`} alt="shoes ima" />
                                        }
                                    </td>
                                    <td>{shoe.title}</td>
                                    <td>{shoe.gender}</td>
                                    <td>{shoe.price}</td>
                                    <td>{shoe.color}</td>
                                    <td>{shoe.brand.title}</td>
                                    <td><input onClick={()=>handleDelete(shoe.id)} className="delete" type="button" value='Delete' /></td>
                                </tr>
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default DashboardSheos;