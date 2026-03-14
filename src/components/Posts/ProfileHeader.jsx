import React, { useContext, useState } from 'react';
import { FiUsers } from 'react-icons/fi';
import { IoCameraOutline } from 'react-icons/io5';
import { LuMail, LuUserPlus } from 'react-icons/lu';
import { AuthContext } from '../../context/AuthContext';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { useRef } from 'react';
import { toast } from 'react-toastify';
import ChnageProfileModal from '../Modals/ChnageProfileModal';
import {
  followUser,
  uploadProfilePhoto,
} from '../../services/auth.services';
import { useParams } from 'react-router-dom';
import AppButton from '../Shared/AppButton/AppButton';
import { FaCheck } from 'react-icons/fa';

export default function ProfileHeader({ anyUserInfo }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const { userInfo, myInfo } = useContext(AuthContext);
//   console.log(userInfo);

  const user = anyUserInfo?.user;
  const { userId } = useParams();
  //   console.log(userId);

  const inputFileRef = useRef();

  const queryClient = useQueryClient();

  function handleClickIcon() {
    inputFileRef.current.click();
  }

  function onChnageProfile() {
    if (inputFileRef.current.files[0]) {
      const reader = new FileReader();
      reader.onload = () => setSelectedImage(reader.result);
      reader.readAsDataURL(inputFileRef.current.files[0]);
    }
  }

  async function handleUploadPhoto(imageFile) {
    console.log('uploaded', imageFile);
    const formData = new FormData();
    formData.append('photo', imageFile);
    return await uploadProfilePhoto(formData);
  }
  const { mutate, isPending } = useMutation({
    mutationFn: handleUploadPhoto,
    onSuccess: function (data) {
      toast.success('Photo changed successfully');
      setSelectedImage(null);
      queryClient.invalidateQueries([
        'user-profile',
        userId,
      ]);
    },
    onError: function (error) {
      toast.error(error?.response?.data.message);
    },
  });

  const {
    mutate: handleFollowUser,
    isPending: isFollowing,
  } = useMutation({
    mutationFn: () => followUser(userId),
    onSuccess: function (data) {
        queryClient.invalidateQueries(['user-profile',userId])
   
    }
  });

  const isProcessing = isFollowing ;
  const isFollowed = anyUserInfo?.isFollowing
//   console.log(anyUserInfo);
  

  

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(15,23,42,.06)] sm:rounded-[28px] my-10 max-w-7xl mx-auto">
      <div className="group/cover relative h-44 bg-[linear-gradient(112deg,#0f172a_0%,#1e3a5f_36%,#2b5178_72%,#5f8fb8_100%)] sm:h-52 lg:h-60">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_24%,rgba(255,255,255,.14)_0%,rgba(255,255,255,0)_36%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_86%_12%,rgba(186,230,253,.22)_0%,rgba(186,230,253,0)_44%)]"></div>
      </div>
      <div className="relative -mt-12 px-3 pb-5 sm:-mt-16 sm:px-8 sm:pb-6">
        <div className="rounded-3xl border border-white/60 bg-white/92 p-5 flex justify-between backdrop-blur-xl sm:p-7  flex-col lg:flex-row gap-3">
          <div className="flex  items-center gap-4">
            <div className="group/avatar relative shrink-0">
              <button className="cursor-pointer rounded-full">
                <img
                  src={user?.photo}
                  alt={user?.name}
                  className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-[#dbeafe]"
                />
                {userInfo?._id === user?._id && (
                  <div
                    onClick={handleClickIcon}
                    className="absolute bottom-1 right-1 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#1877f2] text-white opacity-100 shadow-sm transition duration-200 hover:bg-[#166fe5] sm:opacity-0 sm:group-hover/avatar:opacity-100 sm:group-focus-within/avatar:opacity-100"
                  >
                    <IoCameraOutline />
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  ref={inputFileRef}
                  onChange={onChnageProfile}
                />
                <ChnageProfileModal
                  imageSrc={selectedImage}
                  onClose={() => setSelectedImage(null)}
                  isUploading={isPending}
                  onUpload={(file) => mutate(file)}
                />
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight truncate text-slate-900 sm:text-4xl">
                {user?.name}
              </h2>
              {user?.username && (
                <p className="mt-1 text-lg font-semibold text-slate-500 sm:text-xl">
                  @{user?.username}
                </p>
              )}
            </div>
          </div>
          <div className="w-full flex justify-between gap-3 lg:w-130 items-end">
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 text-center ">
              <p className="text-[10px] md:text-sm font-bold uppercase  text-slate-500 sm:text-xs">
                FOLLOWERS
              </p>
              <p className="mt-1 text-xl md:text-2xl font-black text-slate-900 sm:text-3xl">
                {user?.followersCount}
              </p>
            </div>
            <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 text-center ">
              <p className="text-[10px] md:text-sm font-bold uppercase  text-slate-500 sm:text-xs">
                FOLLOWING
              </p>
              <p className="mt-1 text-xl md:text-2xl font-black text-slate-900 sm:text-3xl">
                {user?.followingCount}
              </p>
            </div>
            {userInfo?._id === user?._id && (
              <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-4 text-center ">
                <p className="text-[10px] md:text-sm font-bold uppercase  text-slate-500 sm:text-xs">
                  bookmarks
                </p>
                <p className="mt-1 text-xl md:text-2xl font-black text-slate-900 sm:text-3xl">
                  {userInfo?.bookmarksCount}
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4 lg:flex-row">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 md:flex-8/12">
            <h3 className="text-sm font-extrabold text-slate-800">
              About
            </h3>
            <div className="flex justify-between">
              <div className="mt-3 space-y-2 text-sm text-slate-600 ">
                <p className="flex items-center gap-2 mb-3">
                  <LuMail />
                  {user?.email}
                </p>
                <p className="flex items-center gap-2">
                  <FiUsers />
                  Active on SocialHub Posts
                </p>
              </div>
              {userInfo?._id !== user?._id && (
                <AppButton
                  isLoading={isProcessing}
                  onClick={handleFollowUser}
                  color={isFollowed ? 'default' : 'primary'}
                  className={`font-bold transition-all ${isFollowed ? ' bg-white border border-slate-200 hover:bg-slate-200' : ''}`}
                >
                  {isFollowed ? (
                    <>
                    <FaCheck /> 
                    <span>Following</span>                  
                    </>
                  ) : (
                    <>
                    <LuUserPlus className="text-xl" />
                    <span>Follow</span>
                    </>
                  )}
                </AppButton>
              )}
            </div>
          </div>
          {userInfo?._id === user?._id && (
            <div className="flex flex-col gap-4 md:flex-row lg:flex-col md:flex-4/12">
              <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3 md:w-1/2 lg:w-full">
                <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                  my posts
                </p>
                <p className="mt-1 text-2xl font-black text-slate-900">
                  {myInfo?.data?.data?.posts.length}
                </p>
              </div>
              <div className="rounded-2xl border border-[#dbeafe] bg-[#f6faff] px-4 py-3 md:w-1/2 lg:w-full">
                <p className="text-xs font-bold uppercase tracking-wide text-[#1f4f96]">
                  saved posts
                </p>
                <p className="mt-1 text-2xl font-black text-slate-900">
                  {userInfo?.bookmarksCount}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
