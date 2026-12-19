import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { authContext } from "../Context/AuthContext";

export default function AuthProtectedRoutes({children}:{children:React.ReactNode}){
const {token} = useContext(authContext)!
 const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate("/"); // REDIRECT TO HOME PAGE (FEED)
    }
  }, [token, navigate]);
  //RUNS IF THE TOKEN NOT STORED(RUN THE (LOGIN & REGISTER) )
  return <>{children}</>;
}
