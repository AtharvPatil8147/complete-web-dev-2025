import './App.css'
import { createBrowserRouter , RouterProvider } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About';
import Dashboard from './components/Dashboard';
import NavBar from './components/NavBar';
import ParamComp from './components/ParamComp';
import Courses from './components/Courses';
import MockTests from './components/MockTests';
import Reports from './components/Reports';
import NotFound from './components/NotFound';

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:<><NavBar/><Home/></>
    },
    {
      path:"/about",
      element: <><NavBar/><About/></>
    },
    {
      path:"/dashboard",
      element: <><NavBar/><Dashboard/></>,
      children:[
        {
          path:"courses",
          element: <Courses/>
        },
        {
          path:"mock-tests",
          element:<MockTests/>
        },
        {
          path:"reports",
          element:<Reports/>
        }
      ]
    },
    {
      path:"/student/:id",
      element: <><NavBar/><ParamComp/></>
    },
    {
      path:'*',
      element:<NotFound/>
    }
  ]
);
function App() {

  return (
    <div>
        <RouterProvider router={router}/>
    </div>
  )
}

export default App
