<?php 
require_once 'Database.php';
require_once '../Entitys/Persona.php';

class DAOPersona{
    private $conn;

    public function __construct($persona, $conn){
        $this->conn = $conn;
    }

    public function getPersona($email): Persona{
        
    }
}
?>