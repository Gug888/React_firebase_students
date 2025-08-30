import React from "react";
import { useForm } from "react-hook-form";
import { Dev, MyCollection } from "../../firebase/type";
import { addData } from "../../firebase/firestore";
import { ADDForms, MyForm } from "../../style";

export const AddDev:React.FC=React.memo(():JSX.Element=>{
    const {register,reset,handleSubmit}=useForm<Dev>()
   const save=(data:Dev):void=>{
    addData(MyCollection.DEV,data).then(()=>reset()).catch(console.warn)
   }
   const colection=['JS','C++','C#']
    return(<div>
        <ADDForms onSubmit={handleSubmit(save)}>
            <input type="text" placeholder="name..." {...register('name')}/>
            <input type="text" placeholder="surname..."  {...register('surname')}/>
            <input type="text" placeholder="email..."  {...register('email')}/>
            <input type="text" placeholder="salary..."  {...register('salary')}/>
            <button>Save</button>
        </ADDForms>
        
    </div>)
})