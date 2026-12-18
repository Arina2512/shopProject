import styles from "../../pages/CategoryPage.module.css";
import { useNavigate, useParams } from 'react-router-dom';

const DressStyle = () => {
    const { style } = useParams();
    const navigate = useNavigate();
    const stylesArr = ['Casual', 'Formal', 'Party', 'Gym'];

    return (
        <div className={styles['dress-style']}>
            <h3 className={styles.subtitle}>Dress Style</h3>
            <div className={styles.dressStyle}>
                {stylesArr.map((s) => (
                    <button
                        key={s}
                        className={`${styles.item} ${style === s.toLowerCase() ? styles.active : ''}`}
                        onClick={() => navigate(`/category/${s.toLowerCase()}`)}
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>
    );
};
export default DressStyle;