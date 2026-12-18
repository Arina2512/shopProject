import ProductList from "../components/ProductList/ProductList";
import styles from './CategoryPage.module.css'
import FiltersSidebar from "../components/FiltersSidebar/FiltersSidebar.tsx";
import Pagination from "../components/Pagination/Pagination.tsx";
import {productCardForCategories} from "../data.ts";
import {useState} from "react";
import { useParams } from "react-router-dom";


const CategoryPage =()=>{
    const { style } = useParams();
    const filtered = productCardForCategories.filter(
        p => p.dressStyle === style
    );

    const [page, setPage] = useState(1);
    const productsOnPage = 8;
    const totalPages = Math.ceil(filtered.length / productsOnPage);
    const pageItems = filtered.slice((page - 1) * productsOnPage, page * productsOnPage);

    return (
        <div className={styles.category}>
            <div className="container">
                <div className={styles.content}>
                    <FiltersSidebar/>

                    <div className={styles['category-section']}>
                        <div className={styles.header}>
                            <h2 className={styles.title}>{style}</h2>
                            Showing {pageItems.length} of {filtered.length} Products
                        </div>
                        <ProductList products={pageItems} />
                        <Pagination page={page} totalPages={totalPages} onPageChange={setPage}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default CategoryPage;