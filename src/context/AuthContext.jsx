import { createContext, useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useQuery } from '@tanstack/react-query';
import { getMyProfile, getUserPosts } from '../services/profile.services';

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [userToken, setUserToken] = useState(() =>
    localStorage.getItem('user_token'),
  );

  // const [userToken, setUserToken] = useState(null);
  // useEffect(() => {
  //   const storedToken = localStorage.getItem("user_token");
  //   if (storedToken) {
  //     setUserToken(storedToken)
  //   }
  // }, [])

  const [userId, setUserId] = useState("");


  function saveUserToken(token) {
    setUserToken(token);
    localStorage.setItem('user_token', token);
  }
  // console.log(userToken);
  function removeUserToken() {
    setUserToken(null);
    localStorage.removeItem('user_token');
  }

  useEffect(() => {
    if (userToken) {
      const decoded = jwtDecode(userToken);
      // console.log(decoded);
      setUserId(decoded.user)
    }
  }, [userToken]);


  const {data} = useQuery({
    queryKey: ['my-profile'],
    queryFn: () => getMyProfile(),
    select: (data) => data?.data.data.user
  });
  
  const {data:userData} = useQuery({
    queryKey: ['user-posts'],
    queryFn: () => getUserPosts(userId),
    enabled: !!userId,
    // select: (data) => data?.data.data.user
  });

  // const {data} = useQuery({
  //   queryKey: ['user-profile',userId],
  //   queryFn: () => getProfileInfo(userId),
  //   enabled: !!userId,
  //   select: (data) => data?.data.data.user
  // });
// console.log("hi auth", data, userId);

  return (
    <AuthContext.Provider
      value={{
        userToken,
        saveUserToken,
        removeUserToken,
        userId,
        userInfo: data,
        myInfo:userData
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
