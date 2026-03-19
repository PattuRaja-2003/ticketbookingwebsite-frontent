import { createContext, useState } from 'react';

export const SelectedMovieContext = createContext();

export const SelectedMovieContextProvider = ({ children }) => {
    const [user,setUser]=useState(null)
    const [SignUp,setSignup]=useState(false)
     const[isLogin,setisLogin]=useState(false)
    return (
        <SelectedMovieContext.Provider value={{user,setUser , SignUp,setSignup ,isLogin,setisLogin}}>
            {children}
        </SelectedMovieContext.Provider>  
    );
};