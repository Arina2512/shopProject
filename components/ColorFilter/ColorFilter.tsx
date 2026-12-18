import styles from "./ColorFilter.module.css";
import {availableColors} from "../../data.ts";

const ColorFilter = () => {
    return (
        <div className={styles.color}>
            <h3 className={styles.subtitle}>Color</h3>
            <div className={styles.palette}>
                {availableColors.map(color => (
                    <button
                        key={color.id}
                        className={styles['color-circle']}
                        style={
                            {
                                backgroundColor: color.hex,
                                borderColor: color.borderColor
                            }
                        }
                        onClick={() => console.log('Выбран цвет:', color.id)}
                    />
                ))}
            </div>
        </div>
    )
}
export default ColorFilter;