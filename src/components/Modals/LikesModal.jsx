import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
} from "@heroui/react";
import { BiLike } from "react-icons/bi";
import { FiUsers } from "react-icons/fi";
import AppCardHeader from "../Shared/AppCardHeader/AppCardHeader";
import { useQuery } from "@tanstack/react-query";
import { getPostLikes } from "../../services/posts.services";
import Loader from "../Shared/Loader/Loader";
import Error from "../Shared/Error/Error";

export default function LikesModal({postId,isOpen, onOpenChange}) {
   const {data,isLoading,isError , error} = useQuery({
        queryKey:["post-likes",postId],
        queryFn: ()=> getPostLikes(postId),
        select: (data) => data?.data?.data.likes,
        
    })
    console.log(data);
    
  return (
    <>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
            <>
              <ModalHeader className="flex items-center gap-1">
                <FiUsers className="text-blue-600 me-2"/>
                <span className="text-base font-extrabold text-slate-900">People who reacted</span>
              </ModalHeader>
              <ModalBody className="py-6">
               {data?.length ===0 && <div className="rounded-2xl border border-slate-200 bg-white px-4 py-8 text-center">
                    <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#eef3ff] text-[#1877f2]"><BiLike /></div>
                    <p className="text-lg font-extrabold text-slate-800">No likes yet</p>
                </div>}
                
                {isLoading && <Loader />}
                
                {isError && <Error message={error ? error.response.data.errors : error.message}/>}
                {data?.map((like)=> <AppCardHeader key={like._id} isLike={true} user={like}/>)}
              </ModalBody>

            </>
          {/* )} */}
        </ModalContent>
      </Modal>
    </>
  )
}
