import React from 'react'
import { Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import Home from './pages/Home'
import Subscriptions from './pages/Subscriptions'
import MyChannel from './pages/MyChannel'
import History from './pages/History'
import WatchLater from './pages/WatchLater'
import Likedvideos from './pages/Likedvideos'
import Playlists from './pages/Playlists'
import UploadVideo from './pages/UploadVideo'
import WatchVideo from './pages/WatchVideo'
import Login from './pages/Login'
import Register from './pages/Register'
import AuthLayout from './layout/AuthLayout'
import Profile from './pages/Profile'
import {AuthProvider} from './context/AuthContext'
import ProtectedRoutes from "./layout/ProtectedRoutes"
import GuestRoutes from './layout/GuestRoutes'



const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path='/' element= {<MainLayout />} >
          <Route index element ={<Home />} />
          <Route path='/subscriptions' element= {<Subscriptions />}/>
          <Route path='/my-channel' element= {<MyChannel />} />
          <Route path='/history' element= {<History />}/>
          <Route path='/watch-later' element= {<WatchLater />}/>
          <Route path='/liked-videos' element= {<Likedvideos />}/>
          <Route path='/playlists' element= {<Playlists />}/>
          <Route path='/watch/:videoId' element= {<WatchVideo />} />
          <Route path='/upload' element= {<UploadVideo />} />
        </Route>
        <Route element={<GuestRoutes/>}>
          <Route element= {<AuthLayout />}>
            <Route path='/login' element= {<Login />} />
            <Route path='/register' element= {<Register />} />
          </Route>
        </Route>
        <Route element= {<ProtectedRoutes />}>
          <Route path='/profile' element= {<Profile />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
