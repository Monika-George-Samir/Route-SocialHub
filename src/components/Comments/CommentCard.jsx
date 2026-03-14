import { Button, CardBody, Image } from '@heroui/react';
import AppCardHeader from '../Shared/AppCardHeader/AppCardHeader';
import { Link } from 'react-router-dom';
import CommentForm from './CommentForm';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import {
  getCommentReplies,
  likeComment,
} from '../../services/comments.services';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import CommentList from './commentList';


export default function CommentCard({
  topComment,
  setIsCommentList,
  isEditingComment,
  setEditingCommentId,
  postId,
  parentCommentId,
  currentQueryKey
}) {
  const { userId } = useContext(AuthContext);
  const queryClient = useQueryClient();
  // console.log(topComment);
  const isLikeComment = topComment.likes.includes(userId);

  const [showReplies, setShowReplies] = useState(false);


  const {
    mutate: handleLikeComment,
    isPending: isPendingLike,
  } = useMutation({
    mutationFn: () => likeComment(postId, topComment._id),
    onSuccess: function () {
      queryClient.invalidateQueries({
        queryKey: currentQueryKey,
      });
    },
  });

  return (
    <div className="bg-[#F0F2F5] rounded-2xl mx-4 mb-4 border border-slate-200 p-2 ">
      <AppCardHeader
        user={{
          ...topComment?.commentCreator,
          createdAt: topComment?.createdAt,
        }}
        topComment={topComment}
        commentId={topComment?._id}
        onEditClick={() =>
          setEditingCommentId(topComment?._id)
        }
        parentCommentId={parentCommentId}
        currentQueryKey={currentQueryKey}
      />

      <CardBody className=" p-2 rounded-2xl">
        {isEditingComment ? (
          <CommentForm
            postId={postId}
            initialData={topComment}
            onCancel={() => setEditingCommentId(null)}
            commentId={topComment._id}
            parentCommentId={parentCommentId}
          />
        ) : (
          <>
            <p className="mb-2  text-slate-800">
              {topComment?.content}
            </p>

            {topComment?.image && (
              <Image
                alt={topComment.body}
                height={400}
                radius="md"
                src={topComment.image}
                // width={'100%'}
                className="mt-2 max-h-52 w-full rounded-lg object-cover"
              />
            )}
          </>
        )}
        {!setIsCommentList && (
          <div className="text-sm flex gap-3 mt-2">
            <Button
              onPress={handleLikeComment}
              isLoading={isPendingLike}
              className={`cursor-pointer p-0 bg-transparent min-w-fit ${isLikeComment ? 'text-blue-500' : 'text-slate-500'}`}
            >
              Like({topComment.likes.length})
            </Button>

            {!parentCommentId && (
              <>
                {showReplies ? (
                  <Button
                    onPress={() => setShowReplies(false)}
                    className="cursor-pointer text-blue-500 p-0 bg-transparent min-w-fit"
                  >
                    Hide Reply
                    {/* {replies.length > 0 && !showReplies && <span onClick={()=>setShowReplies(true)}>({replies.length}) Replies</span>} */}
                  </Button>
                ) : (
                  <Button
                    onPress={() => setShowReplies(true)}
                    className="cursor-pointer text-slate-500 p-0 gap-0 bg-transparent min-w-fit"
                  >
                    Reply
                    {topComment?.repliesCount > 0 && (
                      <span className="text-slate-400 font-normal">
                        ({topComment.repliesCount})
                      </span>
                    )}
                  </Button>
                )}
              </>
            )}
          </div>
        )}
      </CardBody>

    

      {showReplies && (
        <CommentList
          postId={postId}
          parentCommentId={topComment._id}
        />
      )}

      {setIsCommentList && !showReplies && (
        <Link
          className="mt-2 text-xs font-bold text-[#1877f2] hover:underline"
          onClick={() => setIsCommentList(true)}
        >
          View All Comments
        </Link>
      )}
    </div>
  );
}
