import Styles from './login.module.css';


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
                <p>Don't have an account? Signup</p>
            </form>
        </div>
    );
}

export default Login;