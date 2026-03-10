import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../feature/productSlice";
import './product.css'

const Products = () => {

    const dispatch = useDispatch();
    const { items } = useSelector((state) => state.products);

    // here it fetches data from state where we stored 'api data'
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    return (
        <div className="products-page">
            <div className="products-container">
                <h2>-- Welcome back, Admin --</h2>
                <h2 className="products-title">Product List</h2>
                <table className="products-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Price</th>
                        </tr>
                    </thead>

                    <tbody>
                        {items.map((product) => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td>{product.title}</td>
                                <td>${product.price}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Products;