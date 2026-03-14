import { BiCheckDouble } from 'react-icons/bi';
import AppButton from '../../components/Shared/AppButton/AppButton';
import { FaCheck } from 'react-icons/fa';
import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';
import {
  getNotifications,
  getUnreadNotificationsCount,
  markAllAsRead,
  markAsRead,
} from '../../services/notifications.services';
import { Button, Image } from '@heroui/react';
import { formatDistanceToNow } from './../../../node_modules/date-fns/formatDistanceToNow';
import { useMemo, useState } from 'react';

export default function Notifications() {
    const [filter, setFilter] = useState("all");
    const queryClient = useQueryClient();

  const { data } = useQuery({
    queryKey: ['notifications'],
    queryFn: getNotifications,
    select: (data) => data?.data?.data?.notifications,
  });
  console.log(data);

  const { data: unreadCount } = useQuery({
    queryKey: ['unread-count'],
    queryFn: getUnreadNotificationsCount,
    select: (unreadCount) =>
      unreadCount?.data?.data.unreadCount,
  });
  console.log(unreadCount);

  const notificationTypes = {
    comment_post: 'commented on your post',
    like_post: 'liked your post',
    follow_user: 'followed you',
    share_post: 'shared your post',
  };

  const filteredNotifications= useMemo(() => {
    if(filter === "unread") return data.filter((n)=> !n.isRead);
    return data;
  }, [data, filter])

  const { mutate ,isPending,variables } = useMutation({
    mutationFn: (id) => markAsRead(id),
    onSuccess:function() {
        queryClient.invalidateQueries(["notifications"]);
        queryClient.invalidateQueries(["unread-Count"]);
    }
  });
  const { mutate:handleReadAll ,isPending:isReadingAll } = useMutation({
    mutationFn: markAllAsRead,
    onSuccess:function() {
        queryClient.invalidateQueries(["notifications"]);
        queryClient.invalidateQueries(["unread-Count"]);
    }
  });

  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm sm:rounded-2xl xl:max-w-325 mx-auto mt-4">
      <div className="border-b border-slate-200 p-4 sm:p-5">
        <div className="flex justify-between items-center gap-3">
          <div>
            <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
              Notifications
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Realtime updates for likes, comments, shares,
              and follows.
            </p>
          </div>
          <AppButton onPress={handleReadAll} isLoading={isReadingAll}>
            <BiCheckDouble />
            Mark all as read
          </AppButton>
        </div>
        <div className="mt-4">
          <AppButton
            onPress={()=>setFilter("all")}
            color={'primary'}
            className="rounded-3xl text-md font-bold"
          >
            All
          </AppButton>
          <div className="inline-flex relative">
            <AppButton onPress={()=>setFilter("unread")} className="rounded-3xl text-md ms-3 font-bold">
              Unread
            </AppButton>
            {unreadCount > 0 && (
              <div className="absolute w-6 h-6 rounded-full bg-rose-500 top-0 -end-2.5 text-white flex justify-center items-center">
                {unreadCount}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="space-y-2 p-3 sm:p-4">
        {filteredNotifications?.map((notification) => (
          <article
            key={notification._id}
            className={`group relative flex gap-3 rounded-xl border p-3 transition sm:rounded-2xl sm:p-4 border-slate-200 ${notification.isRead ? "bg-white hover:bg-slate-50" : "bg-[#edf4ff]"}`}
          >
            <div>
              <button className="cursor-pointer">
                <Image
                  alt={notification.actor.name}
                  height={40}
                  radius="full"
                  src={notification.actor.photo}
                  width={40}
                />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <p>
                  <button className="cursor-pointer me-1">
                    {notification.actor.name}
                  </button>
                  {notificationTypes[notification.type]}
                </p>
                <span className="text-xs font-semibold text-slate-500">
                  {formatDistanceToNow(
                    new Date(notification.createdAt),
                  )}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                {notification.isRead ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                    <FaCheck />
                    Read
                  </span>
                ) : (
                  <Button
                    onPress={()=>mutate(notification._id)}
                    isLoading={isPending && variables === notification._id}
                    className="items-center gap-1.5 rounded-md bg-white px-2.5 py-1 text-xs font-bold text-[#1877f2] ring-1 ring-[#dbeafe] transition hover:bg-[#e7f3ff]"
                  >
                    <FaCheck />
                    Mark as read
                  </Button>
                )}
              </div>
            </div>
          </article>
        ))}
        {data?.length === 0 && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-sm font-semibold text-slate-500">
              No notifications yet.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
