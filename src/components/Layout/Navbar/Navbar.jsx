import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Button,
  Dropdown,
  DropdownTrigger,
  Avatar,
  DropdownItem,
  DropdownMenu,
} from '@heroui/react';
import { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../../context/AuthContext';
import { FiHome, FiUser } from 'react-icons/fi';
import { PiGearSixBold } from 'react-icons/pi';
import { FaRegComment } from 'react-icons/fa';

export default function App() {
  const { userToken, removeUserToken, userInfo } =
    useContext(AuthContext);
  // console.log('hiii', userInfo);

  const navigate = useNavigate();

  function logoutHandler() {
    console.log('clicked');
    removeUserToken();
    navigate('/login');
  }
  const normalStyle = "flex items-center gap-1 text-slate-600 hover:bg-white/90 hover:text-slate-900 rounded-2xl py-2 px-3 font-bold"
  return (
    <Navbar
      isBordered
      classNames={{
        wrapper: 'max-w-none w-full p-6 xl:px-0', 
      }}
       className='py-1'
    >
      <div className="mx-auto flex w-full max-w-325 items-center justify-between h-full">
      <NavbarBrand as={Link} to={'/'}>
        <span className="size-12 text-lg font-bold flex justify-center items-center bg-blue-800 border border-white/30 rounded-xl text-white me-3">
          S
        </span>
        <p className="font-black text-inherit text-xl ">
          SocialHub
        </p>
      </NavbarBrand>

        {userToken &&<NavbarContent className="hidden sm:flex gap-2 bg-slate-100 py-6 px-4 rounded-2xl border border-slate-200" justify="center">
        <NavbarItem>
          <NavLink color="foreground" to={"/"} className={({isActive}) => isActive ? 'flex items-center gap-1 bg-white text-blue-500 py-2 px-3 rounded-2xl font-bold' : normalStyle}>
          <FiHome />
            <span>Feed</span>
          </NavLink>
        </NavbarItem>
        <NavbarItem >
          <NavLink aria-current="page" to={`/profile/${userInfo?._id}`} className={({isActive}) => isActive ? 'flex items-center gap-1 bg-white text-blue-500 py-2 px-3 rounded-2xl font-bold' : normalStyle}>
          <FiUser />
            Profile
          </NavLink>
        </NavbarItem>
        <NavbarItem>
          <NavLink color="foreground" to={"/notifications"} className={({isActive}) => isActive ? 'flex items-center gap-1 bg-white text-blue-500 py-2 px-3 rounded-2xl font-bold' : normalStyle}>
          <FaRegComment />
            Notifications
          </NavLink>
        </NavbarItem>
      </NavbarContent>}


      <NavbarContent justify="end">
        {userToken ? (
          <Dropdown
            placement="bottom-end"
            className="shadow-sm"
          >
            <DropdownTrigger>
              <Avatar
                isBordered
                as="button"
                className="transition-transform"
                color="secondary"
                name={userInfo?.name}
                size="sm"
                src={userInfo?.photo}
              />
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Profile Actions"
              variant="flat"
            >
              <DropdownItem
                key="profile"
                className="h-14 gap-2"
              >
                <p className="font-semibold">
                  Signed in as
                </p>
                <p className="font-semibold">
                  {userInfo?.email}
                </p>
              </DropdownItem>

              <DropdownItem
                key="user_profile"
                as={Link}
                to={`/profile/${userInfo?._id}`}
              >
                <FiUser className="inline-flex me-2 text-xl" />
                My Profile
              </DropdownItem>
              <DropdownItem
                key="settings"
                as={Link}
                to={'/settings'}
              >
                <PiGearSixBold className="inline-flex me-2 text-xl" />
                Settings
              </DropdownItem>

              <DropdownItem
                key="logout"
                color="danger"
                onClick={logoutHandler}
              >
                Log Out
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        ) : (
          <>
            <NavbarItem>
              <Link to={'/login'} className="text-rose-600">
                Login
              </Link>
            </NavbarItem>
            <NavbarItem>
              <Button
                as={Link}
                color="primary"
                to={'/register'}
                variant="flat"
              >
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
      </div>
    </Navbar>
  );
}
