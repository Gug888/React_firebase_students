import { type } from "os"

export type Skill={
    id:string
    name:string
    userId:string
}
export type Dev={
    id:string
    name:string
    surname:string
    email:string
    salary:number
    skills:Skill[]
}
export enum MyCollection{
    DEV='developer',
    SKILL='skills',
}
export enum  MyWhere{
    EQUI='==',
    ARRAY='array-contains',
    GREATHER='>'
}