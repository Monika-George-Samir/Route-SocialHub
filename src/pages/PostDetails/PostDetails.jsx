import { getSinglePost } from '../../services/posts.services';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import PostCard from '../../components/Posts/PostCard';
import Loader from '../../components/Shared/Loader/Loader';
import { getAllComments } from '../../services/comments.services';
// import Error from '../../components/Shared/Error/Error';

export default function PostDetails() {
  const { postId } = useParams();
  // console.log(postId);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['single-post', postId],
    queryFn: () => getSinglePost(postId),
    select: (data) => data.data.data.post,
  });

  // console.log({ data, isLoading, isError, error });
  
 const {data: comments, isLoading: commentsLoading, isError:commentsIsError, error:commentError} = useQuery({
    queryKey: ['all-comments',postId],
    queryFn: () => getAllComments(postId),
    select: (commentsData) => commentsData.data.data.comments
  })
// console.log({comments, commentsLoading, commentsIsError, commentError});

  if (isLoading) return <Loader />;

  if (isError)
    return (
      <Error
        message={
          error ? error.response.data.errors : error.message
        }
      />
    );

  return (
    <section className="py-12">
      <div className="w-full max-w-100 md:max-w-1/2 mx-auto space-y-4">
        {data && <PostCard post={data} isDetails={true} comments={comments}/>}
      </div>
    </section>
  );
}
