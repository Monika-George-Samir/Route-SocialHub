import { Avatar, Button, Card, CardFooter, CardHeader, Input } from '@heroui/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { FiUserPlus, FiUsers } from 'react-icons/fi';
import { followUser, getSuggestedUsers } from '../../services/auth.services';
import { useMemo, useState } from 'react';
import Loader from '../Shared/Loader/Loader';
import Error from '../Shared/Error/Error';
import { Link, useParams } from 'react-router-dom';

export default function Suggestions() {
  const [searchContent, setSearchContent] = useState("");
  const {userId} = useParams();
  const queryClient = useQueryClient();

  const { data, isLoading, error, isError } = useQuery({
    queryKey:["suggestions"],
    queryFn:getSuggestedUsers,
    select:(data) => data.data.data.suggestions
    
  });
//   console.log(data);


  const filteredUsers = useMemo(() => {
    if(!searchContent.trim()) return data;

    return data.filter((user)=>
    user.name.toLowerCase().includes(searchContent.toLowerCase() )  || 
    user.username?.toLowerCase(searchContent.toLowerCase()) )
  }, [searchContent, data]);



  if (isError) return <Error message={error ? error.response.data.errors : error.message} />
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-4 font-bold text-slate-800 flex items-center">
        <FiUsers className="me-2 text-blue-600" />
        Suggested Friends
      </h3>
      <Input
        label={"Search friends..."}
        type="text"
        variant="bordered"
        size={"sm"}
        radius='lg'
        className='bg-slate-100 text-sm rounded-2xl focus:bg-white focus:border-[#1877f2]'
        value={searchContent}
        onValueChange={setSearchContent}
      />


    {isLoading && <Loader/>}
    

    {filteredUsers?.length >0 && filteredUsers.map((user) => (<Card key={user._id} className="mt-4 shadow-none border border-slate-200">
      <CardHeader className="justify-between">
        <div className="flex gap-3">
          <Avatar
            isBordered
            radius="full"
            size="md"
            src={user.photo}
          />
          <div className="flex flex-col gap-1 items-start justify-center">
            <h4 className="leading-none font-bold truncate">
                <Link to={`/profile/${user._id}`}>
                {user.name}
                </Link>
            </h4>
            {user.username && <h5 className="text-small tracking-tight text-default-400 truncate">@{user.username}</h5>}
          </div>
        </div>
        <Button
          color="primary"
          radius="full"
          size="sm"
          variant={"solid"}
        >
            <FiUserPlus className='text-sm'/>
          Follow
        </Button>
      </CardHeader>

      <CardFooter className="gap-3 text-[11px]">
        <div className="flex gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-slate-700">
          <p>{user.followersCount}</p>
          <p>followers</p>
        </div>
        {user.mutualFollowersCount &&<div className="flex gap-1 rounded-full bg-[#edf4ff] px-2 py-0.5 text-[#1877f2]">
          <p>{user.mutualFollowersCount}</p>
          <p>mutual</p>
        </div>}
      </CardFooter>
    </Card>))}
    </div>
  );
}
