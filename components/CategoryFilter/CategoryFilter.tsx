import styles from "../../pages/CategoryPage.module.css";

const CategoryFilter = () => {
    const categories = ['T-shirts', 'Shorts', 'Shirts', 'Hoodie', 'Jeans'];

    return (
        <div className={styles['category-filter']}>
            <h3 className={styles.subtitle}>Categories</h3>
            <div className={styles.categories}>
                {categories.map((c) => (
                    <button
                        key={c}
                        className={styles.item}
                        onClick={() => console.log('Выбрана категория:', c)}
                    >
                        {c}
                    </button>
                ))}
            </div>
        </div>
    );
};
export default CategoryFilter;