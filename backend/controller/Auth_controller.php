<?php
    require "";
    class AuthController {
        public function Login() 
        {
            $data = Requests::getContents();

            if (empty($data)) {
                ApiResponse::respond(400, false, "No data received.");
            }

            $email = $data['email'] ?? null;
            
        }
    }