import { useState } from 'react';
import Styles from './login.module.css';
import { Link } from 'react-router';

const Login = () => {
    const userDetails = {
        userName : "",
        password : ""
    }

    const [formData, setFormData] = useState();
    const handleChange = (e) => {

    }
    return (
        <div className={Styles.loginContainer}>
            <h2>Login</h2>
            <form>
                <div className={Styles.formGroup}>
                    <label htmlFor="username">Username:</label>
                    <input 
                    type="text" 
                    name="userName" 
                    onChange={handleChange}
                    placeholder='Enter your username'
                    required 
                    />
                </div>
                <div className={Styles.formGroup}>
                    <label htmlFor="password">Password:</label>
                    <input 
                    type="password" 
                    name="password" 
                    required 
                    />
                </div>
                <button type="submit">Login</button>                
                <Link to="/signup">Click here to register</Link>
            </form>
        </div>
    );
}

export default Login;