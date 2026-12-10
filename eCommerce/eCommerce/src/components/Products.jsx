import {useGetAllProductsQuery} from '../apis/dummyDataApi'

const Products = () => {
    const response = useGetAllProductsQuery();
    console.log(response);

  return (
    <div>Products</div>
  )
}

export default Products
