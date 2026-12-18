// import styles from "../../pages/CategoryPage.module.css";
import styles from "./FiltersSidebar.module.css";
import icon from "../../assets/icons/Frame.svg";
import Button from "../Button/Button.tsx";
import DressStyle from "../DressStyle/DressStyle.tsx";
import PriceFilter from "../PriceFilter/PriceFilter.tsx";
import ColorFilter from "../ColorFilter/ColorFilter.tsx";
import SizeFilter from "../SizeFilter/SizeFilter.tsx";
import CategoryFilter from "../CategoryFilter/CategoryFilter.tsx";

const FiltersSidebar = () => {
    return (
        <div className={styles.filters}>
            <div className={styles.header}>
                <h3 className={styles.subtitle}>Filters</h3>
                <img className={styles.icon} src={icon} alt=""/>
            </div>

            <DressStyle/>
            <CategoryFilter/>
            <PriceFilter/>

            <ColorFilter/>

            <SizeFilter/>

            <Button
                // className={styles.btn}
                // onClick={onApply}
            >Apply Filter</Button>
        </div>

    )
}
export default FiltersSidebar;