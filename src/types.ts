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

export type addTaskProps = {
    onDelete: (title: string) => void;
}
