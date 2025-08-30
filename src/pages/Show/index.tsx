import React, { useEffect, useState } from "react";
import { delDataById, getAllData, getDataById, searchData,searchDataSkillsData } from "../../firebase/firestore";
import { MyCollection, MyWhere } from "../../firebase/type";
import { Link, useParams } from "react-router-dom";
import { MyTab } from "../../style";
import { get } from "http";

export const Show: React.FC = React.memo((): JSX.Element => {
    const [devop, setDevop] = useState<any>([])
    const [skiler,setSkiler]=useState<any>([])
    useEffect(() => {
        getAllData(MyCollection.DEV).then(res => {
            setDevop([...res])
        }).catch(console.warn)
    }, [])
    useEffect(()=>{
        getAllData(MyCollection.SKILL).then(obj=>{
            setSkiler([...obj])
        }).catch(console.warn)
    },[])
  
    return (<div className="send">
        <input type="text" placeholder="searchByName..." onChange={(e) => {
            if (e.target.value.length) {
                searchData(MyCollection.DEV, MyWhere.EQUI,'name', e.target.value).then((res) => {
                    setDevop(res)
                }).catch(console.warn)
            }
            else {
                getAllData(MyCollection.DEV).then(res => {
                    setDevop(res)
                }).catch(console.warn)
            }
        }} />
        <input type="text" placeholder="searchbyskills" onChange={(e)=>{
            if(e.target.value){
                searchDataSkillsData(MyCollection.DEV,MyWhere.ARRAY,'skills',e.target.value).then((res)=>{
                    setDevop(res)
                }).catch(console.warn)
            }
            else{
                getAllData(MyCollection.DEV).then(rese=>{
                    setDevop(rese)
                })
            }
        } } />
        <input type="text" placeholder="search by salary" onChange={(e)=>{
            if(e.target.value){
                searchData(MyCollection.DEV,MyWhere.GREATHER,'salary',e.target.value).then(res=>{
                    setDevop(res)
                }).catch(console.warn)
            }
            else{
                getAllData(MyCollection.DEV).then(rese=>{
                    setDevop(rese)
                })
            }
        }}/>
        <MyTab>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>SurName</th>
                    <th>email</th>
                    <th>salary</th>
                    <th>Skills</th>
                    <th>Delete</th>
                </tr>
            </thead>
            <tbody>
                {devop.map((el: any) => {
                    return (<tr key={el.id}>
                        <td><Link to={'see/' + el.id}>{el.name}</Link></td>
                        <td>{el.surname}</td>
                        <td>{el.email}</td>
                        <td>{el.salary}</td>
                        <td><ul>

                            {skiler.map((ele:any)=>{
                              
                                if(ele.userId==el.id){
                                    return(<li key={ele.id}>{ele.name}</li>)
                                }
                            }
                            )}
                            </ul>
                            </td>
                        <td><button onClick={() => delDataById(MyCollection.DEV, el.id).then(() => getAllData(MyCollection.DEV).then(res => {
                            setDevop([...res])
                        }).catch(console.warn))}>Delete</button></td>
                    </tr>)
                })}
            </tbody>
        </MyTab>
        <MyTab>
        <thead>
                <tr>
                    <th>Name</th>
                    <th>UserId</th>

                    </tr>
                    </thead>
                    <tbody>
                    {skiler.map((ele:any)=>{
                        return(<tr key={ele.id}>
                            <td>{ele.name}</td>
                            <td>{ele.userId}</td>
                        </tr>)
                    })}
                    </tbody>
            
        </MyTab>
    </div>)
})