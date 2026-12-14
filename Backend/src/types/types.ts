export interface userInterface {
    id:number,
    name:string,
    email:string,
    password:string,
    phone:string,
    avatar:string,
    address:null,
    orders:null,
    created_at: Date,
    updated_at:Date
}

export interface tokenInterface {
    id:number,
    email: string, 
    iat: number, 
    exp: number 
}