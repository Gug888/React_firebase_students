import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, query, updateDoc, where } from "firebase/firestore";
import { MyCollection, MyWhere, Skill } from "./type";
import { db } from "./firebase";
import { Dev } from "./type";
export const addData = async<T>(name: MyCollection, obj: T | any): Promise<string> => {
    const call = collection(db, name);
    const val = await addDoc(call, obj);
    return val.id
}

export const getAllData = async<T>(name: MyCollection): Promise<T[]> => {
    const call = collection(db, name);
    const val = await getDocs(call);
    const arr = val.docs.map(el => ({ ...el.data(), id: el.id } as T))
    // console.log(arr);
    return arr
}

export const getDataById = async<T>(name: MyCollection, id: string): Promise<T> => {
    const call = collection(db, name)
    const val = await getDoc(doc(call, id))

    return {...val.data(), id: val.id } as T
}

export const delDataById = async<T>(name: MyCollection, id: string): Promise<string> => {
    const call = collection(db, name);
    await deleteDoc(doc(call, id))
    return id + "deleted";
}

export const changeById = async<T>(name: MyCollection, id: string, obj: T | any): Promise<string> => {
    const call = collection(db, name)
    await updateDoc(doc(call, id), obj)    
    return id
}
export const searchData = async <T>(name: MyCollection, action: MyWhere, key: string, val: string): Promise<T[]> => {
    const call = collection(db, name);
    const data = query(call, where(key, action, val))
    const arr = await getDocs(data)
    const vall = arr.docs.map(el => ({ ...el.data(), id: el.id } as T))
    console.log(vall);
    
    return vall
}
export const searchDataSkillsData=async<T>(name:MyCollection,action:MyWhere,key:any,val:string):Promise<T[]>=>{
    const call=collection(db,name)
    const data=query(call,where(key,action,val))
    const arr = await getDocs(data)
    const valle = arr.docs.map(el=>({...el.data(),id:el.id}as T))
   console.log(valle)
   return valle
}