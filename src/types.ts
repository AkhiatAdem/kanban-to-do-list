 export type Column = {
    id: number,
    name: string
    tasks:Task[]
}

export type Color = `#${string}`

export type Tag = {
    id:number,
    name:string,
    color:Color
}

export type Task = {
    id: number,
    title:string,
    descreption: string,
    tags:number[]
}

export type editTask = {
    task:Task ,
    tags: Tag[],
    open:boolean,
    columnId:number,
    onEdit:(updatedTask:Task,columnId:number) => void,
    onDelete:(taskId:number) => void,

    onClose:()=>void;
}

export type addTaskProps = {
    onDelete: (title: string) => void;
}
