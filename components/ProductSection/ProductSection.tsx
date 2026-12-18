import Button from "../Button/Button";
import ProductList from "../ProductList/ProductList";
import styles from  './ProductSection.module.css'
import { useNavigate } from 'react-router-dom'

interface Product {
    id: number
    image: string
    productName: string
    rating: string
    price: string
    oldPrice?: string
    sale?: string
}

interface ProductSectionProps {
    title?: string;
    products: Product[];
}

const ProductSection = (props:ProductSectionProps) => {
    const {
        title,
        products
    } = props

    const navigate = useNavigate()

    const handleViewAllClick = () => {
        navigate('/catalog')
        alert('новые товары')
    }
    return (
        <div className={styles['product-section']}>
            <div className="container">
                <div className={styles.content}>
                    <h2 className={styles.subtitle}>{title}</h2>
                    <ProductList products={products} />
                    <Button className={styles['product-section__btn']} onClick={handleViewAllClick}>View All</Button>
                </div>
            </div>
        </div>
    )
}
export default ProductSection;