import {
  Card,
  CardBody,
  CardFooter,
  Divider,
  Image,
} from '@heroui/react';
import { FaRegComment } from 'react-icons/fa';
import { BiLike } from 'react-icons/bi';

import CommentCard from '../Comments/CommentCard';
import AppCardHeader from '../Shared/AppCardHeader/AppCardHeader';
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import UpdatePostForm from './updatePostForm';
import { AiOutlineLike } from 'react-icons/ai';
import { LuRepeat2 } from 'react-icons/lu';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { FiShare2 } from 'react-icons/fi';
import CommentList from '../Comments/commentList';
import LikesModal from '../Modals/LikesModal';
import PostProvider from '../../context/PostContext';
import { likePost } from '../../services/posts.services';
import { AuthContext } from '../../context/AuthContext';
import SharePostModal from '../Modals/SharePostModal';

export default function PostCard({
  post,
  isDetails,
  comments,
  isHome,
  activeKey
}) {
  
  const user = post.user;
  // const postHasImage = !!post.image        //instead of ?.//
  // const firstComment = comments?.[comments.length -1]

  // console.log(post);
  const [isEditing, setIsEditing] = useState(false);
  const [isCommentList, setIsCommentList] = useState(false);
  const [isLikesOpen, setIsLikesOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false)
  const queryClient = useQueryClient();

  const {userId} = useContext(AuthContext)

  const {mutate} = useMutation({
    mutationFn:() => likePost(post.id),
    onSuccess:function () {
      queryClient.invalidateQueries({ queryKey: activeKey });
    }
  })

 const isLiked = post?.likes.includes(userId)
//  console.log(post);
 



  return (
    <PostProvider postOwnerId={post?.user._id} postId={post?._id} >
       <Card className='overflow-visible rounded-xl border border-slate-200 bg-white shadow-sm'>
      <AppCardHeader
        isPost={true}
        user={{ ...user, createdAt: post.createdAt }}
        postId={post.id}
        queryKey={
          isHome ? ['all-posts'] : [`user-posts`, user._id]
        }
        setIsEditing={setIsEditing}
        post={post}
      />

      <CardBody className="px-0 border-t border-slate-200">
        {isEditing ? (
          <UpdatePostForm
            postId={post._id}
            initialData={{
              body: post.body,
              image: post.image,
            }}
            // queryKey={queryKey}
            onSuccess={() => setIsEditing(false)}
          />
        ) : (
          // <CreatePostForm postId={post._id} initialData={{body:post.body, image: post.image}} onSuccess={() => setIsEditing(false)}/>
          <>
            <p className="mb-3 px-3">{post.body}</p>

            {post?.image && (
              <Image
                alt={post.body}
                height={500}
                radius="0"
                src={post.isShare? post.sharedPost.image : post.image}
                width={'100%'}
                className="object-cover"
                
              />
            )}
          </>
        )}
      </CardBody>
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:gap-3 sm:text-sm px-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#1877f2] text-white">
            <AiOutlineLike />
          </span>
          <button className=" transition cursor-default" onClick={() => setIsLikesOpen(true)}>
            <span>{post.likesCount}</span> Likes
          </button>
          {isLikesOpen &&<LikesModal postId={post._id} isOpen={isLikesOpen} onOpenChange={setIsLikesOpen} />}
        </div>
        <div className="flex flex-wrap items-center gap-2 ">
          <span className="inline-flex items-center gap-1">
            <LuRepeat2 />
            <span>{post.sharesCount}</span> Shares
          </span>
          <span>
            <span>{post.commentsCount}</span> Comments
          </span>
          <Link
            to={`/post-details/${post.id}`}
            className="text-blue-700 p-2"
          >
            View Details
          </Link>
        </div>
      </div>
      {/* <Divider /> */}
      <CardFooter className="grid grid-cols-3 gap-1 p-1 border-t border-slate-200">
        <button onClick={mutate} className={`cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm ${isLiked ? "bg-blue-100 text-blue-500" :  "text-slate-600 hover:bg-slate-100"}`}>
          <BiLike />
          Like
        </button>
        <button onClick={() => setIsCommentList(true)} className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
          <FaRegComment />
          Comment
        </button>
        <button onClick={()=> setIsShareOpen(true)} className="cursor-pointer flex items-center justify-center gap-1.5 rounded-md p-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 sm:gap-2 sm:text-sm text-slate-600 hover:bg-slate-100">
          <FiShare2 />
          Share
        </button>
        {isShareOpen && <SharePostModal postId={post._id} isOpen={isShareOpen} onOpenChange={setIsShareOpen} activeKey={activeKey}/>}
      </CardFooter>



      {post.topComment && !isCommentList && (
        <CommentCard
          topComment={post.topComment}
          setIsCommentList={setIsCommentList}
        />
      )}



      {isCommentList && (
        <CommentList
          postId={post._id}
          onSuccess={() => setIsCommentList(false)}
          isDetails={isDetails}
          commentsCount={post.commentsCount}
          postOwnerId={post.user._id}
        />
      )}
    </Card>
    </PostProvider>
  );
}
