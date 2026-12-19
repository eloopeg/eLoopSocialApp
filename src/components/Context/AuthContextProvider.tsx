import React, { useState } from "react";
import { authContext } from './AuthContext';

//* THE TYPE OF THE CONTEXT
// type AuthContextType = {
//   token: string | null,
//   setToken: React.Dispatch<SetStateAction<string | null>>
// }
//* CREATE CONTEXT OUT OF COMPONENT


export default function AuthContextProvider({children}: {children: React.ReactNode;}) {
  const [token, setToken] = useState(localStorage.getItem("eloop.currentUser"));
return (
  <>
    <authContext.Provider value={{ token, setToken }}>
      {children}
    </authContext.Provider>
  </>
);
}
