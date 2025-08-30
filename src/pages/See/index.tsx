import React, { useEffect, useState } from "react";
import { useNavigate, useParams} from "react-router-dom";
import { Dev, MyCollection } from "../../firebase/type";
import { changeById, getDataById } from "../../firebase/firestore";
import { error } from "console";
import { useForm } from "react-hook-form";
import { MyDivs, MyForm } from "../../style";

export const See:React.FC=React.memo(():JSX.Element=>{
    const {register,reset,handleSubmit}=useForm<Dev>()
    const [use,setUse]=useState<any>([])
    const params=useParams() 
    const navigate=useNavigate()
    useEffect(()=>{
        if(params.id){
            getDataById<Dev>(MyCollection.DEV,params.id).then((res)=>{
                setUse(res)
            }).catch(console.warn)
        }
        else{
            navigate('/')
        }
    },[params])
    const onSubmit=(data:Dev)=>{
        console.log(data)
        const x:any={...data}
        const obj:any={}
        for (let key in x){
            if(x[key]!=''){
                obj[key]=x[key]
            }
        }
        console.log(obj);
        changeById(MyCollection.DEV,use.id,obj)
        
        .then((res:any)=>{
            reset()
            getDataById<Dev>(MyCollection.DEV,use.id).then((rest)=>{
                setUse(rest)
            }).catch(console.warn)
            
        }).catch((error)=>{
            console.error('error updaing',error)
        })
    }
    return(<MyDivs>
        <h1 style={{letterSpacing:'4px'}}>See</h1>
        <h2>{use?.name+' '+use?.surname}</h2>
        <p>{use.email}</p>
        <p>Salary {use.salary}</p>
        <MyForm onSubmit={handleSubmit(onSubmit)}>
        <input type="text" placeholder="change name..." {...register('name')}/>
        <input type="text" placeholder="change surname..." {...register('surname')}/>
        <input type="text"  placeholder="salary..." {...register('salary')}/>
        <button>Change</button>
        </MyForm>

    </MyDivs>)
})