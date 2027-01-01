import { createUserWithEmailAndPassword } from 'firebase/auth';
import React from 'react';
import { Link } from 'react-router';
import { auth } from '../../firebase.init';

const Signup = () => {

    const handleSignup= e=>{
     e.preventDefault();
     
     const email= e.target.email.value;
     const pass= e.target.password.value;
     const name= e.target.name.value;

     console.log(email, pass, name)
     //create user
     createUserWithEmailAndPassword(auth, email, pass)
     .then(res=>{
        console.log(res)
     })
     .catch(error=>{
        console.log(error)
     })
    }
    return (
        <div>
           
    <div className="card bg-base-100 w-full max-w-sm mx-auto shrink-0 shadow-2xl mt-10">
      <div className="card-body">
        <h3 className='text-2xl text-center'>Register here</h3>
        <form className="fieldset" onSubmit={handleSignup}>
             <label className="label">Name</label>
          <input type="text" name='name' className="input" placeholder="name" />
          <label className="label">Email</label>
          <input type="email" name='email' className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input type="password" name='password' className="input" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Sign up</button>
        </form>
        <p>Already have an account? <Link to={'/login'} className='text-blue-700'>Log in</Link></p>
      </div>
   
</div>
        </div>
    );
};

export default Signup;