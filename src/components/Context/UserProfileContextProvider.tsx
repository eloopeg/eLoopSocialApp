import { useContext, useEffect, useState } from "react";
import { userProfileContext } from "./UserProfileContext";
import type { MyProfileI } from "../../Types/myProfile";
import { getMyProfile } from "../../services/profile.services";
import { authContext } from "./AuthContext";
export default function UserProfileContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [userData, setUserData] = useState<MyProfileI | null>(null);
  const { token } = useContext(authContext)!;

  useEffect(() => {
    async function getProfileData() {
      try {
        const { data } = await getMyProfile();
        const user: MyProfileI = data.data.user;
        setUserData(user);
      } catch (error) {
        console.error("Could not load the local profile.", error);
      }
    }

    if (token) {
      getProfileData();
    }
  }, [token]);

  return (
    <userProfileContext.Provider value={{ userData }}>
      {children}
    </userProfileContext.Provider>
  );
}
