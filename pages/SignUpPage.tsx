import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/AuthStore.ts";
import Button from "../components/Button/Button.tsx";
import styles from "./SignUpPage.module.css";

const SignUpPage = () => {
    const login = useAuthStore((s) => s.login);
    const navigate = useNavigate();

    const handleSignUp = (role: 'customer' | 'manager') => {
        const name = role === 'customer' ? 'Покупатель' : 'Менеджер';
        login(name, role);
        navigate('/dashboard');
    };

    return (
        <div className={styles.signup}>
            <div className="container">
                <div className={styles.content}>
                    <h1 className={styles.title}>Вход в аккаунт</h1>
                    <p className={styles.text}>Выберите роль для входа:</p>
                    <div className={styles.buttons}>
                        <Button
                            onClick={() => handleSignUp('customer')}
                        >
                            Войти как покупатель
                        </Button>
                        <Button
                            onClick={() => handleSignUp('manager')}
                        >
                            Войти как менеджер
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default SignUpPage;