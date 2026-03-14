import React, { useState } from 'react';
import { Select, SelectItem } from '@heroui/react';
import CommentCard from './CommentCard';
import CommentForm from './CommentForm';
import { useQuery } from '@tanstack/react-query';
import Loader from '../Shared/Loader/Loader';
import Error from '../Shared/Error/Error';
import { getAllComments, getCommentReplies } from '../../services/comments.services';

export const viewOptions = [
  { key: 'most-relevant', label: 'Most relevant' },
  { key: 'newest', label: 'Newest' },
];
export default function CommentList({
  postId,
  onSuccess,
  isDetails,
  commentsCount,
  parentCommentId,

}) {
  const [editingCommentId, setEditingCommentId] =
    useState(null);

      const currentQueryKey = parentCommentId
    ? ['comment-replies', parentCommentId]
    : ['all-comments', postId];


  const { data, isLoading, isError, error } = useQuery({
    queryKey: parentCommentId?["comment-replies", parentCommentId] : ['all-comments', postId],
    queryFn: () => parentCommentId ? getCommentReplies(postId,parentCommentId) : getAllComments(postId),
  });


  
    const items = data?.data?.data?.comments || data?.data?.data?.replies || []
    console.log(items);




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
    <section className={`${parentCommentId ? "ml-8 border-l-2 border-slate-200 pl-2 mt-2" : "border-t border-slate-200 bg-[#f7f8fa] px-4 py-4"}`}>
     {!parentCommentId && <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 mx-4">
        <div className="flex items-center gap-2">
          <p className="text-sm font-extrabold  tracking-wide text-slate-700">
            Comments
          </p>
          <span className="rounded-full bg-[#e7f3ff] px-2 py-0.5 text-[11px] font-bold text-[#1877f2]">
            {commentsCount}
          </span>
        </div>
        <Select
          className="max-w-40"
          items={viewOptions}
          defaultSelectedKeys={["most-relevant"]}
        >
          {(viewOption) => (
            <SelectItem >{viewOption.label}</SelectItem>
          )}
        </Select>
      </div>}

      {postId && items.map((item) => (
          <CommentCard
            key={item._id}
            topComment={item}
            isEditingComment={
              editingCommentId === item._id
            }
            setEditingCommentId={setEditingCommentId}
            postId={postId}
            parentCommentId={parentCommentId}
            currentQueryKey={currentQueryKey}
         
          />
        ))}

      <CommentForm
        postId={postId}
        queryKey={
          isDetails
            ? ['all-comments', postId]
            : ['all-posts']
        }
        parentCommentId={parentCommentId}
        currentQueryKey={currentQueryKey}
      />

      {!parentCommentId &&<button
        className="mt-2 text-xs font-bold text-[#1877f2] hover:underline cursor-pointer"
        onClick={() => onSuccess()}
      >
        View less comments
      </button>}
    </section>
  );
}
