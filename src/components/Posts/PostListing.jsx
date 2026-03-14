import React, {
  useContext,
  useEffect,
  useState,
} from 'react';
import PostCard from './PostCard';
import { AuthContext } from './../../context/AuthContext';
import Loader from '../Shared/Loader/Loader';
import Error from '../Shared/Error/Error';
import { useQuery } from '@tanstack/react-query';
import { getAllPosts, getFeedPosts, getSavedPosts } from '../../services/posts.services';
import { getUserPosts } from '../../services/profile.services';
import { useParams } from 'react-router-dom';



export default function PostListing({isHome=true, view="feed"}) {
  // const {userId} = useContext(AuthContext);
  const {userId} = useParams()

  const mode = isHome ? view : "user";

  const queryKeys = {
    feed: ["feed-posts"],
    community: ["all-posts"],
    saved: ["saved-posts"],
    user: ["user-posts", userId],
  }

  const queryFns = {
    feed: getFeedPosts,
    community: getAllPosts,
    saved: getSavedPosts,
    user: ()=> getUserPosts(userId),
  }


  const {data, error, isError, isLoading} = useQuery({
    queryKey:queryKeys[mode],
    queryFn: queryFns[mode],
    select: (data) => view === "saved" ?  data.data.data.bookmarks : data.data.data.posts
  })
  // const {data, error, isError, isLoading} = useQuery({
  //   queryKey: isHome ?  ['all-posts'] : [`user-posts`, userId],
  //   queryFn: isHome ? getAllPosts : () => getUserPosts(userId),
  // });


    if (isLoading) return <Loader />;

    if (isError) return <Error message={error ? error.response.data.errors : error.message} />;

  return (
    <section >
      <div className="w-full xl:max-w-7xl space-y-6">
        {data &&
          data.map((post) => (
            <PostCard key={post.id} post={post} isDetails={false} isHome={isHome} activeKey={queryKeys[mode]}/>
          ))}

          {data?.length === 0 && (
        <div className='rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm'>
          <p className="text-center">No posts yet.</p>
        </div>
      )}
      </div>
    </section>
  );
}
