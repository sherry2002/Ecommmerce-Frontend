import React, {useState, useEffect} from 'react';
import CategoryItem from '../component/CategoryItem';
import FeaturedProducts from '../component/FeaturedProducts';
import {axiosReq} from '../lib/axios';
import Slider from '../component/Slider';
import { userCustomHook } from '../helpers/GlobalApis';
import { useSelector } from 'react-redux';

const Home = () => {
  const {loadUserApi} = userCustomHook();
  const productsByCategory = useSelector((state) => state.product.value.productByCategory);
  const categories = useSelector((state)=> state.category.value.category)
  console.log("abcd5",productsByCategory);

  useEffect(()=>{
    loadUserApi()
  },[])
  
  const handleClick = () =>{
    const formData = new FormData();
    formData.append('name', category.name);
    formData.append('description', category.desc);

    const url = "/api/variation/new-variation";

    axiosReq.post(url,formData).then((res) => {
      console.log("abcd44",res);
    });
  }

  const isLoading = false;
  const products = [
    { id: 1, name: 'Product 1', imageUrl: '/product1.jpg', price: 19.99 },
    { id: 2, name: 'Product 2', imageUrl: '/product2.jpg', price: 24.99 },
    { id: 4, name: 'Product 4', imageUrl: '/product1.jpg', price: 19.99 },
    { id: 5, name: 'Product 5', imageUrl: '/product2.jpg', price: 24.99 },
    { id: 3, name: 'Product 3', imageUrl: '/product3.jpg', price: 15.99 },]
  return (
    <div className="position-relative min-vh-100 text-white overflow-hidden">
        <div>
          <Slider />
        </div>
        <div className="position-relative z-index-10 container py-5">
          <h1 className="text-center display-4 fw-bold text-success mb-4">
            Explore Our Categories
          </h1>
          <p className="text-center h5 mb-4">
            Discover the latest trends in eco-friendly fashion
          </p>

          <div className="d-flex overflow-auto gap-3 pb-2" style={{ scrollSnapType: 'x mandatory' }}>
            {categories && categories.map((category) => (
              productsByCategory[category.name] && <CategoryItem category={category} key={category.name} />
            ))}
          </div>

          {!isLoading && productsByCategory && Object.keys(productsByCategory).length > 0 && Object.keys(productsByCategory).map((category)=>{
            return (
                <div className="row g-4 mt-2">
                  {Object.keys(productsByCategory).map((category) => (
                    <FeaturedProducts featuredProducts={productsByCategory[category]} category={category} key={category} />
                  ))}
                </div>
              )
            })
          }

          {/* {!isLoading && products.length > 0 && <FeaturedProducts featuredProducts={products} />} */}
        </div>
    </div>
  )
}

export default Home