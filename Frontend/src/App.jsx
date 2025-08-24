import './App.css';
import AddAdmin from './components/AddAdmin';
import AdminDashbord from './components/AdminDashbord';
import Home from './components/Home';
import Login from './components/Login';
import Navbar from './components/Navbar';
import ShopRatings from "./components/ShopRatings";
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import UsersList from './components/UserList';
import AddStore from './components/AddStore';
import StoreList from './components/StoreList';
import Register from './components/Register';
import UserDashboard from './components/UserDashboard';
import RatingComponent from './components/RatingComponent';
import RateShop from './components/RateShop';   // ✅ missing import added
import ChangePassword from './components/ChangePassword';
import StoreOwnerDashboard from './components/StoreOwnerDashboard';

// Layout wrapper
const Layout = ({ children }) => {
  return (
    <>
      {/* <Navbar />   ✅ Navbar always visible */}
      {children}
    </>
  );
};

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <Layout>
          <Navbar />
        </Layout>
      ),
    },
    {
      path: "/login",
      element: (
        <Layout>
          <Login />
        </Layout>
      ),
    },
    {
      path: "/adminDashbord",
      element: (
        <Layout>
          <AdminDashbord />
        </Layout>
      ),
    },
    {
      path: "/userDashboard",
      element: (
        <Layout>
          <UserDashboard />
        </Layout>
      ),
    },
     {
      path: "/storeDashboard",
      element: (
        <Layout>
          <StoreOwnerDashboard />
        </Layout>
      ),
    },
    {
      path: "/rateShop/:id",   // ✅ route fixed
      element: (
        <Layout>
          <RateShop />
        </Layout>
      ),
    },
    {
      path: "/shopRatings",
      element: (
        <Layout>
          <ShopRatings />
        </Layout>
      ),
    },
    {
      path: "/addAdmin",
      element: (
        <Layout>
          <AddAdmin />
        </Layout>
      ),
    },
    {
      path: "/changePassword",
      element: (
        <Layout>
          <ChangePassword />
        </Layout>
      ),
    },
    {
      path: "/userList",
      element: (
        <Layout>
          <UsersList />
        </Layout>
      ),
    },
    {
      path: "/addStore",
      element: (
        <Layout>
          <AddStore />
        </Layout>
      ),
    },
    {
      path: "/getStore",
      element: (
        <Layout>
          <StoreList />
        </Layout>
      ),
    },
    {
      path: "/signUpUser",
      element: (
        <Layout>
          <Register />
        </Layout>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
