export default class Auth {

    constructor() {}

    obtenerUsuarioLogueado() {
        if (typeof window === "undefined") return null;

        const datos = sessionStorage.getItem("usuario");
        if (!datos) return null;

        try {
            return JSON.parse(datos);
        } catch {
            return null;
        }
    }

    estaLogueado() {
        return !!this.obtenerUsuarioLogueado();
    }

    esAdmin() {
        const usuario = this.obtenerUsuarioLogueado();
        return usuario ? !!usuario.esAdmin : false;
    }

    logout() {
        if (typeof window === "undefined") return;

        sessionStorage.removeItem("usuario");
        window.location.href = "/index";
    }
}
