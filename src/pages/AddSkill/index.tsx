import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { MyCollection, Skill } from "../../firebase/type";
import { addData, getAllData } from "../../firebase/firestore";
import { ADDForms, MyForm } from "../../style";

export const AddSkill:React.FC=React.memo(():JSX.Element=>{
    const {register,handleSubmit,reset}=useForm<any>()
    const createSkill=(obj:Skill):void=>{
        addData(MyCollection.SKILL,obj).then(()=>reset()).catch(console.warn)
    }
    const [devop, setDevop] = useState<any>([])

    useEffect(() => {
        getAllData(MyCollection.DEV).then(res => {
            setDevop([...res])
        }).catch(console.warn)
    }, [])
    return(<div>
        <p>AddSkill</p>
        <ADDForms onSubmit={handleSubmit(createSkill)}>
            <input type="text" {...register('name')}/>
            <select multiple {...register('userId',{required:'chose Developer'})} >
            {devop.map((el:any)=>{
                return(<option key={el.id} value={el.id}>{el.name}</option>)
            })}
            </select>
            <button>CreateSkill</button>
        </ADDForms>
    </div>)
})