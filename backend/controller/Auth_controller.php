<?php
    class AuthController {
        public mysqli $connection;
        public function __construct()
        {
            $this->connection = (new Database())->connection();
        }

        public function Register() 
        {
            $data = Requests::getContents();

            if (empty($data)) {
                ApiResponse::respond(false, "No data received.", 404);
            }

            $email = $data['email'] ?? null;
            $name = $data['name'] ?? null;
            $password = $data['password'] ?? null;
            $terms = $data['terms'] ?? null;

            if (empty($email) || empty($name) || empty($password)) {
                ApiResponse::respond(false, "All fields are required to proceed.", 404);
            }

            if ($terms === 'false' || !$terms) {
                ApiResponse::respond(false, "Please agree to the Terms of Service and Privacy Policy to continues.", 400);
            }

            try {
                $verify = $this->connection->prepare("SELECT email FROM users WHERE email = ?");
                $verify->bind_param('s', $email);
                $verify->execute();
                $result = $verify->get_result();

                if ($result->num_rows > 0) {
                    ApiResponse::respond(false, "An account with this email address already exists. Please sign in or use a different email address.", 409);
                }
            }

            catch (Exception $e) {
                ApiResponse::respond(false, "Internal server error. Please try again later.", 500);
            }
        }
    }