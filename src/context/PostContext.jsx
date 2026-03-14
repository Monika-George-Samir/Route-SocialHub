import { createContext } from "react";

export const PostContext = createContext();


export default function PostProvider({children,postOwnerId, postId}) {
  return (
    <PostContext.Provider value={{postOwnerId,postId}}>
        {children}
    </PostContext.Provider>
  )
}

