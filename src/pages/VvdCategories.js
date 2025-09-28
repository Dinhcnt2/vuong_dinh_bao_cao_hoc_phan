import React, { useEffect, useState } from 'react'
import axios from 'axios';
export default function VvdCategories() {
    const Vvd_api = "https://68d72ef4c2a1754b426cc8fd.mockapi.io/K22CNT_VuongVanDinh_2210900012"
    const [categories, setCategories] = useState([]);
    useEffect(()=>{
        axios
            .get(Vvd_api)
            .then((response) => {
                setCategories(response.data); // Lưu dữ liệu vào state
            })
        .catch((error) => {
            console.error("Có lỗi khi gọi API:", error);
        })
    },[])
  return (
    <div>
      Danh sách loại sản phẩm
      <hr/>
      <ul>
        {
            categories.map((item,index)=>{
                return <li>{item.title}</li>
            })
        }
      </ul>
    </div>
  )
}