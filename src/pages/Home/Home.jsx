// import { Helmet } from 'react-helmet-async';
import CreatePostForm from '../../components/Posts/CreatePostForm';
import { LuBookmark, LuNewspaper } from 'react-icons/lu';
import { MdOutlinePublic } from 'react-icons/md';
import { NavLink, Outlet } from 'react-router-dom';
import Suggestions from '../../components/Suggestions/Suggestions';

export default function Home() {
  return (
    <>
      {/* <Helmet>
        <title>SocialHub | Home </title>
        <meta
          name="description"
          content="Home Page to be connected to your community"
        />
      </Helmet> */}
      <div className="mx-auto max-w-325 p-6 xl:p-0">
        <div className="flex flex-col justify-between  xl:flex-row gap-5 xl:pt-6">
          <aside className="xl:sticky xl:top-20 h-fit xl:w-[18rem]">
            <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
              <NavLink to={""}
                className={
                  ({ isActive }) =>
                    `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left font-bold transition ` +
                    (isActive
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-600 hover:bg-slate-100') 
                }
              >
                <LuNewspaper />
                Feed
              </NavLink>
              <NavLink to={"community"}
                className={
                  ({ isActive }) =>
                    `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left font-bold transition ` +
                    (isActive
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-600 hover:bg-slate-100')
                }
              >
                <MdOutlinePublic />
                Community
              </NavLink>
              <NavLink to={"saved"}
                className={
                  ({ isActive }) =>
                    `flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left font-bold transition ` +
                    (isActive
                      ? 'bg-blue-50 text-blue-600' 
                      : 'text-slate-600 hover:bg-slate-100') 
                }
              >
                <LuBookmark />
                Saved
              </NavLink>
            </div>
          </aside>

          <main className="w-full xl:max-w-180 flex-1 order-last xl:order-2">
            <div className="flex flex-col gap-6">
              {/* <create post form /> */}
              <CreatePostForm queryKey={['all-posts']} />

              <Outlet />
            </div>
          </main>

          <aside className="order-2 xl:sticky xl:top-20 h-fit xl:w-[18rem] ">
            <Suggestions/>
          </aside>
        </div>
      </div>
    </>
  );
}
