import styles from "../Pagination/Pagination.module.css";
import Button from "../Button/Button.tsx";
// import {useState} from "react";

interface PaginationProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

const Pagination =(props:PaginationProps)=>{
    const {
        page,
        totalPages,
        onPageChange
    } = props;

    return (
        <div className={styles.way}>
            <Button
                className={`${styles.btn} ${styles.left}`}
                onClick={() => onPageChange(Math.max(1, page - 1 ))}
            >Previous</Button>
            <div className={styles.numbers}>
                { [1, 2, 3, 4, 5 ].map((num) => (
                    <button
                        key={num}
                        onClick={() => onPageChange(num)}
                        className={styles['num-btn']}
                    >
                        {num}
                    </button>
                )) }
            </div>
            <Button
                className={`${styles.btn} ${styles.right}`}
                onClick={() => onPageChange(Math.min(totalPages, page + 1))}
            >Next</Button>
        </div>
    )
}
export default Pagination;