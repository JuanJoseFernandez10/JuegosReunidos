export class Usuario {
    private nombre: string;
    private edad: number;   
    private email: string;
    private contraseña: string;
    private fechaNacimiento: Date;
    private gustos: string[];
    private nacionalidad: string;
    private esAdmin: boolean;

    constructor(
        nombre: string,
        edad: number,
        email: string,
        contraseña: string,
        fechaNacimiento: Date,
        gustos: string[],
        nacionalidad: string,
        esAdmin: boolean
    ) {
        this.nombre = nombre;
        this.edad = edad;
        this.email = email;
        this.contraseña = contraseña;
        this.fechaNacimiento = fechaNacimiento;
        this.gustos = gustos;
        this.nacionalidad = nacionalidad;
        this.esAdmin = esAdmin;
    }
    getNombre(): string {
        return this.nombre;
    }

    getEdad(): number {
        return this.edad;
    }
    getEmail(): string {
        return this.email;
    }
    getContraseña(): string {
        return this.contraseña;
    }   
    getFechaNacimiento(): Date {
        return this.fechaNacimiento;
    }
    getGustos(): string[] {
        return this.gustos;
    }
    getNacionalidad(): string {
        return this.nacionalidad;
    }
    getEsAdmin(): boolean {
        return this.esAdmin;
    }
    
}