import {
  Button,
  CardHeader,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Image,
} from '@heroui/react';
import { BsThreeDots } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import AppButton from './../AppButton/AppButton';
import { FiBookmark } from 'react-icons/fi';
import { GoPencil } from 'react-icons/go';
import { FaRegTrashAlt } from 'react-icons/fa';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import {
  deletePost,
  savePost,
  updatePost,
} from '../../../services/posts.services';
import { toast } from 'react-toastify';
import { useContext} from 'react';
import { AuthContext } from '../../../context/AuthContext';
import { deleteComment } from '../../../services/comments.services';
import { PostContext } from '../../../context/PostContext';
import { formDate } from '../../../utils/utils';

export default function AppCardHeader({

  user,
  isPost = false,
  queryKey,
  setIsEditing,
  isLike,
  commentId,
  onEditClick,
  post,
  parentCommentId,
  currentQueryKey
}) {
  // console.log(isLike);
  
  const queryClient = useQueryClient();
  const { userInfo } = useContext(AuthContext);
 const {postOwnerId,postId} =  useContext(PostContext);
 const isBookmarked = post?.bookmarked;



  const { mutate: handleDelete } = useMutation({
    mutationFn: () => isPost ? deletePost(postId) : deleteComment(postId,commentId),
    onSuccess: function (data) {

      toast.success(`${parentCommentId ? "Reply deleted":`${isPost ? 'Post' : 'Comment'} deleted successfully`}`);
      // queryClient.invalidateQueries({queryKey : isPost ? queryKey : ['all-comments', postId]});
      if(isPost){
        queryClient.invalidateQueries({queryKey:queryKey})
      }else{
        queryClient.invalidateQueries({queryKey:currentQueryKey})
      }
    },
    onError: function (error) {
      toast.error(
        error.response
          ? error.response.data.message
          : error.message,
      );
    },
  });



const isAuthor = userInfo?._id === user?._id;
const isPostOwner = userInfo?._id === postOwnerId;
const canDelete = isAuthor || (!isPost && isPostOwner);
const showMenu = isPost || isAuthor || canDelete;


const {mutate:handleBookmarkPost} = useMutation({
  mutationFn: () =>savePost(postId),
  onSuccess:function (data) {
    toast.success(`${isBookmarked ? "Removed from" : "Added to"} your saved posts`);
    queryClient.invalidateQueries(["saved-posts"])
  }
})
  
  return (
      <CardHeader className={isLike ? "bg-slate-100 rounded-b-2xl" : "flex justify-between gap-3"}>
        <div className="flex justify-between items-center gap-3">
          <Image
            alt={user.name}
            height={isPost ? 80 : 40}
            radius="full"
            src={user.photo}
            width={isPost ? 80 : 40}
          />
          <div className="flex flex-col">
            <p
              className={`${isPost ? 'text-lg font-bold' : 'text-md'} capitalize`}
            >
              <Link to={`/profile/${user._id}`}>
                {user.name}
              </Link>
            </p>
            {!isLike &&<p className="text-small text-default-500">
              {formDate(user.createdAt)}
            </p>}
           {isLike && user.username && <p className='text-small text-default-500'>
              @{user.username}
            </p>}
          </div>
        </div>
        {/* {comment.commentCreator._id === userInfo?._id && ( */}
       {!isLike && showMenu&&<Dropdown>
          <DropdownTrigger>
            <AppButton
              className="capitalize bg-transparent rounded-full p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-700 size-14"
              color="default"
              variant="solid"
              radius="full"
            >
              <BsThreeDots />
            </AppButton>
          </DropdownTrigger>
          <DropdownMenu
            aria-label="Dropdown Variants"
            color="default"
            variant="solid"
          >
           {isPost && <DropdownItem onClick={handleBookmarkPost} key="save">
              <div className="flex items-center gap-1.5">
                <FiBookmark />
                <span>{isBookmarked ? "Unsave" : "Save"} post</span>
              </div>
            </DropdownItem>}
              <>
                {isAuthor&& <DropdownItem
                  onClick={isPost ? () => setIsEditing(true) : onEditClick}
                  key="edit"
                >
                  <div className="flex items-center gap-1.5">
                    <GoPencil />
                    <span>Edit {parentCommentId ? "reply" :(isPost ? "post" : "comment")}</span>
                  </div>
                </DropdownItem>}
                {canDelete&&<DropdownItem
                  onClick={handleDelete}
                  key="delete"
                  className="text-danger"
                  color="danger"
                >
                  <div className="flex items-center gap-1.5">
                    <FaRegTrashAlt />
                    <span>Delete {parentCommentId? "reply" : (isPost ? "post" : "comment")}</span>
                  </div>
                </DropdownItem>}
              </>
          </DropdownMenu>
        </Dropdown>}
      </CardHeader>
  );
}
