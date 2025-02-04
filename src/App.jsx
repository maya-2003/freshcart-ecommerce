import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Layout from './Layouts/Layout/Layout';
import Home from './Pages/Home/Home';
import Login from './Pages/Login/Login';
import Register from './Pages/Register/Register';
import { HeroUIProvider } from '@heroui/react'
import Brands from './Pages/Brands/Brands';
import Cart from './Pages/Cart/Cart';
import Categories from './Pages/Categories/Categories';
import Notfound from './Pages/Notfound/Notfound';
import ProtectedRoute from './Auth/ProtectedRoute/ProtectedRoute';
import CounterContextProvider from './Contexts/CounterContext';
import AuthContextProvider from './Contexts/AuthContext';
import ProtectedAuthRoute from './Auth/ProtectedAuthRoute/ProtectedAuthRoute';
import ProductDetails from './Pages/ProductDetails/ProductDetails';
import { ToastContainer } from 'react-toastify';
import Address from './Pages/Address/Address';
import Orders from './Pages/Orders/Orders';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient()
const router = createBrowserRouter([
  {
    path: '',
    element: <Layout />,
    children: [
      { index: true, element: <ProtectedRoute><Home /></ProtectedRoute> },
      { path: "login", element: <ProtectedAuthRoute><Login /></ProtectedAuthRoute> },
      { path: "register", element: <ProtectedAuthRoute><Register /></ProtectedAuthRoute> },
      { path: "categories", element: <ProtectedRoute><Categories /></ProtectedRoute> },
      { path: "cart", element: <ProtectedRoute><Cart /></ProtectedRoute> },
      { path: "product/:id", element: <ProtectedRoute><ProductDetails /></ProtectedRoute> },
      { path: "brands", element: <ProtectedRoute><Brands /></ProtectedRoute> },
      { path: "address/:cartId", element: <ProtectedRoute><Address /></ProtectedRoute> },
      { path: "allorders", element: <ProtectedRoute><Orders /></ProtectedRoute> },
      { path: "*", element: <Notfound /> },
    ]
  }
]);

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>
          <CounterContextProvider>
            <HeroUIProvider>
              <RouterProvider router={router} />
              <ToastContainer />
              <ReactQueryDevtools/>
            </HeroUIProvider>
          </CounterContextProvider>
        </AuthContextProvider>
      </QueryClientProvider>


    </>
  );
}


export default App
