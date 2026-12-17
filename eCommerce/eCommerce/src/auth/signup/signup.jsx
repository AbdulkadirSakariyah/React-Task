import Styles from './login.module.css';
const SignUp = () => {
  return (
    <div>
        <h2>Signup</h2>
        <form>
            <div className= {Styles.formGroup}>
                <label htmlFor="username">Username:</label>
                <input type="text" id="username" name="username" required />
            </div>
            <div className= {Styles.formGroup}>
                <label htmlFor="email">Email:</label>
                <input type="email" id="email" name="email" required />
            </div>
            <div className= {Styles.formGroup}>
                <label htmlFor="password">Password:</label>
                <input type="password" id="password" name="password" required />
            </div>
            <button type="submit">Signup</button>
        </form>
    </div>
  );
}

export default SignUp;