import styles from './Stars.module.css'

interface StarsProps {
    rating: string
}
const Stars = ({rating}:StarsProps) =>{
    return (
        <div className={styles.rating}>
            <span className={styles.icons}>★★★★★</span>
            <span className={styles.value}>{rating}/5</span>
        </div>
    )
}
export default Stars