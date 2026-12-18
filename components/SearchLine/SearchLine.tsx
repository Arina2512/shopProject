import Field from "../Field/Field";
import styles from './SearchLine.module.css'
import React from 'react'
import {useState} from "react";
import { useNavigate } from "react-router-dom";

const SearchLine =()=>{
    const [query, setQuery] = useState("");
    // added 11.12
    const navigate = useNavigate()

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (query.trim()) {
            navigate(`/search?query=${encodeURIComponent(query)}`)
        }
    }
    return (
        <form className={styles["search-line"]} onSubmit={handleSearch}>
            <i id='header__search-icon' className='fa-solid fa-magnifying-glass'></i>
            <Field
                className={styles["search-input"]}
                type="text"
                placeholder="Search for products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
        </form>
    )
}
export default SearchLine;