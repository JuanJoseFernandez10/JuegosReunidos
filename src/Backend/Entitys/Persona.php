<?php 


class Persona
{
    private $nombre;
    private $email;
    private $contraseña;

    public function __construct($nombre, $email, $contraseña) 
    {
        $this->nombre = $nombre;
        $this->email = $email;
        $this->contraseña = $contraseña;
    }

    public function getNombre(): string
    {
        return $this->nombre;
    }

    public function getEmail(): string
    {
        return $this->email;
    }

    public function getContraseña(): string
    {
        return $this->contraseña;
    }

    public function setNombre(string $nombre): void
    {
        $this->nombre = $nombre;
    }

    public function setEmail(string $email): void
    {
        $this->email = $email;
    }

    public function setContraseña(string $contraseña): void
    {
        $this->contraseña = $contraseña;
    }
}
?>