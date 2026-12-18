import styles from './ProductCard.module.css'
import Stars from '../Stars/Stars'

interface Product {
    id: number
    image: string
    productName: string
    rating: string
    price: string
    oldPrice?: string
    sale?: string
}
type ProductCardProps = Omit<Product, 'id'>

const ProductCard = (props:ProductCardProps) => {
    const {
        image,
        productName,
        price,
        rating,
        oldPrice,
        sale
    } = props

    return (
        <div className={styles["product-card"]}>
            <div className={styles.image}>
                <img src={image} alt="#"/>
            </div>
            <h3 className={styles.name}>{productName}</h3>
            <Stars rating={rating}/>
            <div className={styles.price}>
                {price}
                {oldPrice && <span className={styles['old-price']}>{oldPrice}</span>}
                {sale && <span className={styles.sale}>{sale}</span>}
            </div>
        </div>
    )
}
export default ProductCard;