<?php
    require __DIR__ . "/./env.php";
    require __DIR__ . "/../utils/cors.php";
    class Database {
        private string $db_host;
        private string $db_user;
        private string $password;   
        private string $db_name;

        public function __construct()
        {
            $this->db_name = $_ENV['DB_NAME'];
            $this->db_user = $_ENV['DB_USER'];
            $this->password = $_ENV['DB_PASSWORD'];
            $this->db_host = $_ENV['DB_HOST'];
        }

        public function connection(): mysqli
        {
            $connection = new mysqli(
                $this->db_host,
                $this->db_user,
                $this->password,
                $this->db_name
            );
            $connection->set_charset('utf8mb4');

            if (session_status() === PHP_SESSION_NONE) {
                session_start();
            }
            
            return $connection;
        }
    }