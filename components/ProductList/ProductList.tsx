import ProductCard from "../ProductCard/ProductCard";
import styles from './ProductList.module.css'
import {Link} from "react-router-dom";

interface Product {
    id: number
    image: string
    productName: string
    rating: string
    price: string
    oldPrice?: string
    sale?: string
}

interface ProductList{
    products: Product[]
}
const ProductList = ({products}:ProductList) => {
    return (
        <div className={styles['product-list']}>
            {products.map((item) => (
                <Link to={`/products/${item.id}`} key={item.id}>
                    <ProductCard
                        image={item.image}
                        productName = {item.productName}
                        rating={item.rating}
                        price={item.price}
                        oldPrice={item.oldPrice}
                        sale={item.sale}
                    />
                </Link>
            ))}
        </div>
    )
}
export default ProductList;