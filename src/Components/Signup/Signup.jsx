import React from 'react';
import { Link } from 'react-router';

const Signup = () => {

    const handleSignup= e=>{
     e.preventDefault();
     
     const email= e.target.email.value;
     const pass= e.target.password.value;

     console.log(email, pass)
    }
    return (
        <div>
           
    <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl mt-10">
      <div className="card-body">
        <h3 className='text-2xl text-center'>Register here</h3>
        <form className="fieldset" onSubmit={handleSignup}>
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Login</button>
        </form>
        <p>Already have an account? <Link to={'/login'} className='text-blue-700'>Log in</Link></p>
      </div>
   
</div>
        </div>
    );
};

export default Signup;