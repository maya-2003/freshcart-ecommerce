import axios from "axios";
import { createContext, useEffect, useState } from "react";
export const authContext = createContext();
export default function AuthContextProvider({children}){
    const [isLoggedin, setIsLoggedIn]= useState(false)
    const [isLoading, setIsLoading]=useState(true)
    const [userId, setUserID] = useState("");

    useEffect(() => {
        if(localStorage.getItem("token")){
            verifyUserToken();
        }
        
      }, []);
      
      function verifyUserToken() {
        setIsLoading(true)
        axios.get("https://ecommerce.routemisr.com/api/v1/auth/verifyToken", {
            headers: {
              token: localStorage.getItem("token"),
            },
          })
          .then((res) => {
            setUserID(res.data.decoded.id)
            console.log(res);
            setIsLoggedIn(true)
          })
          .catch((err) => {
            localStorage.removeItem("token")
            setIsLoggedIn(false)
          })
          .finally(()=> {
            setIsLoading(false)
          })
          ;
      }
      
    return <authContext.Provider value={{isLoggedin, setIsLoggedIn, userId}}>
        {children}
    </authContext.Provider>
}