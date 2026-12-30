<?php
    class AuthController {
        public function Login() 
        {
            $data = Requests::getContents();

            if (empty($data)) {
                ApiResponse::respond(400, false, "No data received.");
            }

            $email = $data['email'] ?? null;
            $name = $data['name'] ?? null;
            $password = $data['password'] ?? null;

            if (empty($email) || empty($name) || empty($password)) {
                ApiResponse::respond(400, false, "All fields are required to proceed.");
            }

            try {
                
            }

            catch (Exception $e) {
                ApiResponse::respond(500, false, "Internal server error. Please try again later.");
            }
        }
    }