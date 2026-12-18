import { Link } from 'react-router-dom'
import styles from './StyleCard.module.css';

interface StyleCardProps{
    name:string
    category: string
}

const StyleCard = ({name, category}:StyleCardProps) => {
    return (
        <Link to={`/categories/${category}`} className={`${styles['product-section']} ${styles[`product-section--${category}`]}`}>
            <div className={styles["product-name"]}>{name}</div>
        </Link>
    )
}
export default StyleCard;
