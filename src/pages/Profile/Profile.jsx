import React, { lazy, Suspense, useContext } from 'react';
// import PostListing from '../../components/Posts/PostListing';
import CreatePostForm from '../../components/Posts/CreatePostForm';
import { useParams } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
// import { Helmet } from 'react-helmet-async';
import ProfileHeader from '../../components/Posts/ProfileHeader';
import { useQuery } from '@tanstack/react-query';
import { getProfileInfo } from '../../services/profile.services';

const PostListing = lazy(
  () => import('../../components/Posts/PostListing'),
);

export default function Profile() {
  const { userId } = useParams();
  const { userId: loggedUserId} = useContext(AuthContext);
  // console.log(userId);
  

    const {data} = useQuery({
    queryKey: ['user-profile',userId],
    queryFn: () => getProfileInfo(userId),
    enabled: !!userId,
    select: (data) => data?.data.data
  });
  // console.log(data);
  
  return (
    <div className="px-6">
      {/* <Helmet>
        <title>SocialHub | Profile</title>
      </Helmet> */}

      {/* profile info  */}
      <ProfileHeader anyUserInfo={data}/>
      <main className="flex flex-col gap-4 mx-auto max-w-7xl">
        {/* add post form  */}
        {userId === loggedUserId && (
          <CreatePostForm
            queryKey={[`user-posts`, loggedUserId]}
          />
        )}

        <div className='w-full xl:max-w-7xl mx-auto'>
        {/* post listing  */}
        <Suspense
          fallback={
            <div className=" flex justify-center items-center">
              ...Loading
            </div>
          }
        >
          <PostListing isHome={false} />
        </Suspense>
        </div>
      </main>
    </div>
  );
}
