import {useGetAllProductsQuery} from '../apis/dummyDataApi'
import React from 'react'
import styles from './products.module.css'
const Products = () => {
    const {data} = useGetAllProductsQuery();
    console.log(data);

  return (
    <div> 
        {
            data?.products?.map((product) => (
                <div className={styles.products}>
                    <img src = {product.images[0]} alt = "" />
                    <h5>{product.description}</h5>
                    <p>{product.price}</p>
                </div>
            ))
        }
    </div>
  )
}

export default Products
