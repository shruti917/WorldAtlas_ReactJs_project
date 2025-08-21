
import './App.css'

import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import Country from './Pages/Country'
import AppLayout from './Components/Layout/AppLayout'
import Error from './Pages/Error'
import CountryDetails from './Components/Layout/CountryDetails'

const router= createBrowserRouter([
    {path:'/',
        element: <AppLayout/>,
        errorElement:<Error/>,
        children:([
          {path: '/',
            element: <Home/>
          },
            {path:'about',
                element: <About/>
            },
             {path:'country',
                element: <Country/>
            },
            {
              path:'country/:id',
              element: <CountryDetails/>
            },
             {path:'contact',
                element: <Contact/>
            }
        ])
    }
])



function App() {
  
  return (
    <>
    <RouterProvider router={router}/>   
    </>
  )
}

export default App
