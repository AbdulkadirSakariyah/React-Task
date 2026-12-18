import { useState, useNavigate} from 'react';
import Styles from './login.module.css';
import { Link } from 'react-router';
import { useLoginMutation } from '../../apis/dummyDataApi';

const Login = () => {
    const userDetails = {
        username : "",
        password : ""
    }

    const [login, {isLoading, isError}] = useLoginMutation();
    const navigate = useNavigate();
    const [formData, setFormData] = useState(userDetails);
    const handleChange = (event) => {
        const {name, value} = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    }
    console.log(formData)

    const handleSubmit = async(event) => {
        event.preventDefault();

        try {
            const response = await login(formData).unwrap();
            console.log(response);
            navigate('/products');

        }catch (error) {
            console.error(error);
        }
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
                <button type="submit" onClick={handleSubmit}>
                    Login
                </button>
                <Link to="/signup">Click here to register</Link>
            </form>
        </div>
    );
}

export default Login;