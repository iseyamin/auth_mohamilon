import React from 'react';
import { AuthContext2 } from './Authontext';

const AuthProvider = ({children}) => {

    const userinfo2={
        mail:'hjk@mail.com'
    }
    
    return (
       <AuthContext2 value={userinfo2}>
         {children}
       </AuthContext2>
    );
};

export default AuthProvider;