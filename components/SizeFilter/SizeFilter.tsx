import styles from "./SizeFilter.module.css";

const SizeFilter =()=>{
    return (
        <div className={styles.size}>
            <h3 className={styles.subtitle}>Size</h3>
            <div className={styles['sizes-section']}>
                {['XX-Small', 'X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large', '3X-Large', '4X-Large'].map(
                    (size) => (
                        <button
                            className={styles['btn-size']}
                            key={size}
                            onClick={() => console.log('Выбран размер:', size)}
                        >
                            {size}
                        </button>
                    ))}
            </div>
        </div>
    )
}
export default SizeFilter;