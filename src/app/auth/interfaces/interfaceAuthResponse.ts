export interface AuthResponse{
    usuario: objUsuario;
    token:string;
}


interface objUsuario {
    rol: string;
    estado?: boolean;
    google?:boolean;
    nombre?: string;
    correo?: string; 
    uid?: string;
}

export interface Usuario{
    uid: string ;
    name: string;
}; 

export interface AuthValidate{
    ok: boolean;
    nombre:string;
    id:string;
    token:string;
}
/**
 *TODO:  queda pendeiente agrefar la propiedad de email, se realizara mas adelante. 
 */