import { createContext, type SetStateAction } from "react";
//! FAST REFRESH - TO PREVENT THE RELOAD OF THE CONTEXT WHEN WE CHANGE THE COMPONENTS 
// TO PROVIDE THE TOKEN TO THE WHOLE APP WE NEED TO CREATE A CONTEXT AND PROVIDE IT TO THE WHOLE APP

type AuthContextType = {
  token: string | null;
  setToken: React.Dispatch<SetStateAction<string | null>>;

};



export const authContext = createContext<AuthContextType | null>(null);
