import styles from './Field.module.css'
import React from 'react';

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string
}

const Field = (props : FieldProps) =>{
    const {
        className,
        placeholder,
        type,
        onChange,
        value,
        min=0,
        max=500
    } = props

    return (
        <input className={`${styles.field} ${className || ''}`}
               placeholder={placeholder}
               type={type}
               {...(type === 'range' ? { defaultValue: min } : { value })}
               onChange={onChange}
               min={min}
               max={max}
        />
    )
}
export default Field;