import Styles from './login.module.css';
import { Link } from 'react-router';

const Login = () => {
    return (
        <div className={Styles.loginContainer}>
            <h2>Login</h2>
            <form>
                <div className={Styles.formGroup}>
                    <label htmlFor="username">Username:</label>
                    <input type="text" id="username" name="username" required />
                </div>
                <div className={Styles.formGroup}>
                    <label htmlFor="password">Password:</label>
                    <input type="password" id="password" name="password" required />
                </div>
                <button type="submit">Login</button>                
                <Link to="/signup">Click here to register</Link>
            </form>
        </div>
    );
}

export default Login;