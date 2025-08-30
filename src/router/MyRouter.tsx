import React from "react";
import { useRoutes } from "react-router-dom";
import { Show } from "../pages/Show";
import { AddDev } from "../pages/AddDev";
import { AddSkill } from "../pages/AddSkill";
import { MyError } from "../pages/MyError";
import { See } from "../pages/See";

export const MyRouters=()=>{
    const router=useRoutes([
        {path:'/',element:<Show/>},
        {path:'adddev',element:<AddDev/>},
        {path:'addskill',element:<AddSkill/>},
        {path:'see/:id',element:<See/>},
        {path:'*',element:<MyError/>}

    ])
  return router
}