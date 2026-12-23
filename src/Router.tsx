import { createBrowserRouter } from "react-router"
import Home from "@/pages/Home"
import Rooms from "@/pages/Rooms"
import Booking from "@/pages/Booking"
import Contact from "@/pages/Contact"
import RoomDetails from "@/pages/RoomDetails"

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/rooms", element: <Rooms /> },
  { path: "/rooms/:id", element: <RoomDetails /> },
  { path: "/booking", element: <Booking /> },
  { path: "/contact", element: <Contact /> },
])

export default router