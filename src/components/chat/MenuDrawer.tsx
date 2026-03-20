"use client"

import {
 User,
 Settings,
 Users,
 Ban,
 Flame,
 Info,
 LogOut,
 X
} from "lucide-react"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface Props {
 open: boolean
 onClose: () => void
}

type UserData = {
 username: string
 userId: string
 avatar?: string
}

export default function MenuDrawer({ open, onClose }: Props) {

 const router = useRouter()

 const [user, setUser] = useState<UserData | null>(null)



/* =================================================
 LOAD USER
================================================= */

 useEffect(() => {

  const username = localStorage.getItem("username")
  const userId = localStorage.getItem("userId")
  const avatar = localStorage.getItem("avatar")

  if (username && userId) {

   setUser({
    username,
    userId,
    avatar: avatar || undefined
   })

  }

 }, [])



/* =================================================
 LOGOUT
================================================= */

 function handleLogout() {

  localStorage.removeItem("accessToken")
  localStorage.removeItem("username")
  localStorage.removeItem("userId")
  localStorage.removeItem("avatar")

  router.push("/login")

 }



 if (!open) return null



 return (

  <div className="fixed inset-0 z-50">

   {/* BACKDROP */}

   <div
    className="absolute inset-0 bg-black/40"
    onClick={onClose}
   />



   {/* DRAWER */}

   <div
    className="
    absolute left-0 top-0
    h-full w-[300px]
    bg-white
    shadow-xl
    flex flex-col
    "
   >



{/* HEADER */}

    <div className="flex items-center justify-between p-4 border-b">

     <span className="font-semibold text-gray-700">
      Menu
     </span>

     <button
      onClick={onClose}
      className="p-2 rounded hover:bg-gray-100"
     >
      <X size={18}/>
     </button>

    </div>



{/* PROFILE */}

    <div className="p-4 border-b">

     <div className="flex items-center gap-3">

      {/* AVATAR */}

      <div className="w-12 h-12 rounded-full bg-[#3390ec] text-white flex items-center justify-center font-bold">

       {user?.avatar ? (
        <img
         src={user.avatar}
         className="w-full h-full rounded-full object-cover"
        />
       ) : (
        user?.username?.charAt(0).toUpperCase()
       )}

      </div>



      {/* USER INFO */}

      <div>

       <p className="font-semibold text-gray-900">
        {user?.username || "User"}
       </p>

       <p className="text-xs text-gray-500">
        @{user?.userId || "userid"}
       </p>

      </div>

     </div>

    </div>



{/* MENU ITEMS */}

    <div className="flex-1 overflow-y-auto">

     {menuItem(User,"My Profile","Coming Soon")}
     {menuItem(Settings,"Settings","Coming Soon")}
     {menuItem(Users,"Friends","Coming Soon")}
     {menuItem(Ban,"Blocked Users","Coming Soon")}
     {menuItem(Flame,"Trending","Coming Soon")}
     {menuItem(Info,"About","Coming Soon")}
     {menuItem(Settings,"Preferences","Coming Soon")}

    </div>



{/* LOGOUT */}

    <button
     onClick={handleLogout}
     className="
     flex items-center gap-3
     px-4 py-3
     text-red-500
     border-t
     hover:bg-red-50
     "
    >
     <LogOut size={18}/>
     Logout
    </button>

   </div>

  </div>

 )

}



/* =================================================
 MENU ITEM
================================================= */

function menuItem(
 Icon: any,
 label: string,
 badge?: string
){

 return(

  <div
   className="
   flex items-center justify-between
   px-4 py-3
   hover:bg-[#f4f4f5]
   cursor-pointer
   "
  >

   <div className="flex items-center gap-3">

    <Icon size={18}/>
    {label}

   </div>

   {badge && (
    <span className="text-xs text-gray-400">
     {badge}
    </span>
   )}

  </div>

 )

}