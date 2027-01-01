import { createContext, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layouts/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Login from './Components/Login/Login.jsx';
import Signup from './Components/Signup/Signup.jsx';
import AuthProvider from './Context/AuthProvider.jsx';

export const AuthContext= createContext(null);

const userInfo={
  email: 'abc@getMultiFactorResolver.com'
}

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
      {index: true,
        Component: Home
      },
      {path: 'login',
        Component: Login
      },
      {
        path: 'signup',
        Component: Signup
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)
