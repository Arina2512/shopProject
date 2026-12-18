import styles from './Button.module.css'
import React from 'react';

interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    className?: string
}
const Button = (props: BtnProps)=>{
    const {
        className = '',
        type='button',
        onClick,
        children
    } = props

    return (
        <button
            className={`${styles.button} ${className}`}
            type={type}
            onClick={onClick}
        >
            {children}
        </button>
    )
}
export default Button;

