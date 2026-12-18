import Button from '../Button/Button';
import Field from '../Field/Field';
import styles from './Form.module.css';
import {useState} from "react";
import { type FormEvent, type ChangeEvent } from 'react'

interface formProps {
    title: string
}
const Form = ({title}:formProps) =>{

    const [login, setLogin] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    function handleSubmit(e:FormEvent<HTMLFormElement>){
        e.preventDefault();

        if (password.length <= 8) {
            setError('Пароль должен быть не короче 8 символов')
            return
        }

        setError('')
        setIsLoading(true)

        setTimeout(() => {
            setIsLoading(false)
            setLogin('')
            setPassword('')
        }, 1000)
    }
    return (
        <div className={styles.form}>
            <div className="container">
                <form className={styles.content} onSubmit={handleSubmit}>
                    <h2 className={styles.subtitle}>{title}</h2>
                    <div className={styles.section}>
                        <Field
                            className='form__field'
                            placeholder="Enter your login"
                            type="text"
                            value={login}
                            onChange={(e:ChangeEvent<HTMLInputElement>) => setLogin(e.target.value)}
                        />
                        <Field
                            className='form__field'
                            placeholder="Enter your password"
                            type="password"
                            value={password}
                            onChange={(e:ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)}
                        />
                        {error && <p className="error">{error}</p>}

                        <Button
                            className={styles.form__btn}
                            type="submit"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Вход...' : 'Войти'}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default Form