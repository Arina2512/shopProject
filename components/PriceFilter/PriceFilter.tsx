import styles from "../../pages/CategoryPage.module.css";
import Field from "../Field/Field.tsx";
import {useState} from "react";

const PriceFilter =()=>{
    const [priceMax, setPriceMax] = useState(100);

    return (
        <div className={styles.price}>
            <h3 className={styles.subtitle}>Price</h3>
            <Field
                type="range"
                min={0}
                max={500}
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value))}
            />
        </div>
    )
}
export default PriceFilter;