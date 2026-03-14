import { RouterProvider } from 'react-router-dom';
import './App.css';
import { router } from './routing/AppRoutes';
import AuthProvider from './context/AuthContext';
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';
// import { Alert } from '@heroui/react';
// import { Offline, Online } from 'react-detect-offline';

const queryClient = new QueryClient();
function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </QueryClientProvider>
      <ToastContainer position='bottom-center' theme='colored'/>

      {/* <Online>
        <Alert className='fixed top-20 end-4 w-auto' color={'success'} title={"You are connected now"} />
      </Online> */}
      {/* <Offline>
        <Alert className='fixed top-20 end-4 w-auto' color={'danger'} title={"You are now Offline"} />
      </Offline> */}
{/* <Offline>Only shown offline (surprise!)</Offline> */}
    </>
  );
}

export default App;
