import React from "react";
import {NavLink} from 'react-router-dom'
export const Menu:React.FC=React.memo(():JSX.Element=>{
    return(<div className="shee">
    
    <ul>
        <li> <NavLink to='/' style={({ isActive, isPending }) => {
          return {
            fontWeight: isActive ? "bold" : "",
            color: isActive ? "red" : "black",
          };
        }}>show</NavLink> </li>
        <li> <NavLink to='/adddev' style={({ isActive, isPending }) => {
          return {
            fontWeight: isActive ? "bold" : "",
            color: isActive ? "red" : "black",
          };
        }}>addDev</NavLink> </li>
        <li> <NavLink to='/addskill' style={({ isActive, isPending }) => {
          return {
            fontWeight: isActive ? "bold" : "",
            color: isActive ? "red" : "black",
          };
        }}>addSkill</NavLink> </li>
      </ul>

        

    </div>)
})