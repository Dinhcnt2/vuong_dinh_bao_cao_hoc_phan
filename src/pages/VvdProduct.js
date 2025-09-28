import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function VvdProduct() {
    const products = [
        {
            id:1, 
            name:"giày em bé", 
            img:"https://phuongstore.vn/uploads/products/2806/gallery/giay-bup-be-gai-tu-3-12-tuoi-mau-trang-1-1658.jpg"
        },
        {
            id:2, 
            name:"giày thượng đình",
            img:"https://salt.tikicdn.com/cache/550x550/ts/product/73/bd/f6/9eef56e8df28962e3019290045842b1f.jpg"
        },
        {
            id:3, 
            name:"Giày con voi", 
            img:"https://cdn.hstatic.net/products/1000277647/ws_14_036df1ff4ffb46dea2a79e39b3656b87_master.jpg"
        },
    ];

    return (
        <div>
            <h2>Danh sách sản phẩm</h2>
            <hr/>
            <ul>
                {
                    products.map((p) => (
                        <li key={p.id}>
                            <Link to={`${p.id}`}>{p.name}</Link>
                        </li>
                    ))
                }
            </ul>
            <hr/>
            <Outlet />
        </div>
    );
}
