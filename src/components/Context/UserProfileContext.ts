import { createContext } from "react";
import type { MyProfileI } from "../../Types/myProfile";


type userContextType = {
  userData: MyProfileI | null ,
};

export const userProfileContext = createContext<userContextType | null>(null);
