import { createContext, useState } from "react";



export const UserContext = createContext();

export default function RouterContextProvider(props) {
  const [userToken, setUserToken] = useState(localStorage.getItem('userToken'));



  return <UserContext.Provider value={{ userToken, setUserToken }}>
    {props.children}
  </UserContext.Provider>
}