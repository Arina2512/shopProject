import StyleCard from "../StyleCard/StyleCard";
import styles from './BrowseStyle.module.css';

interface Category {
    id: number
    name: string
    category: string
}

interface BrowseStyleProps {
    subtitle:string
    categories:Category[]
}
const BrowseStyle = ({ subtitle, categories }:BrowseStyleProps) => {
    return (
        <div className={styles["browse-style"]}>
            <div className="container">
                <div className={styles.content}>
                    <h2 className={styles.subtitle}>{subtitle}</h2>

                    <div className={styles.categories}>
                        {categories.map((item) => (
                            <StyleCard key={item.id} name={item.name} category={item.category} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
export default BrowseStyle;