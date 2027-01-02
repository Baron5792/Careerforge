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

            if ($terms === false || !$terms) {
                ApiResponse::respond(false, "Please agree to the Terms of Service and Privacy Policy to continues.", 400);
            }

            if (strlen($password) < 6) {
                ApiResponse::respond(false, "Passowrd length must exceed 6 charaters.", 400);
            }

            try {
                $verify = $this->connection->prepare("SELECT id FROM users WHERE email = ?");
                $verify->bind_param('s', $email);
                $verify->execute();
                $result = $verify->get_result();

                if ($result->num_rows > 0) {
                    ApiResponse::respond(false, "An account with this email address already exists. Please sign in or use a different email address.", 409);
                }

                $result->close();
                $hashedPassword = password_hash($password, PASSWORD_DEFAULT);

                $stmt = $this->connection->prepare("INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)");
                $stmt->bind_param('sss', $name, $email, $hashedPassword);
                if (!$stmt->execute()) {
                    ApiResponse::respond(false, "We couldn't create your account. Please try again later.", 500);
                }

                ApiResponse::respond(true, "Your account has been created successfully. Please sign in to continue.", 201);
            }

            catch (Exception $e) {
                error_log($e);
                ApiResponse::respond(false, "Internal server error. Please try again later.", 500);
            }
        }



        public function Login()
        {
            $data = Requests::getContents();

            if (empty($data)) {
                ApiResponse::respond(false, "No data received. Please try again.", 400);
            }

            $email = $data['email'] ?? null;
            $password = $data['password'] ?? null;

            if (empty($email) || empty($password)) {
                ApiResponse::respond(false, "All fields are required to proceed.", 400);
            }

            try {
                $verify = $this->connection->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
                $verify->bind_param('s', $email);
                $verify->execute();
                $result = $verify->get_result();

                if ($result->num_rows === 0) {
                    ApiResponse::respond(false, "Invalid email address or password.", 404);
                }

                $usersInfo = $result->fetch_assoc();
                $dbPass = $usersInfo['password'] ?? null;

                if (!password_verify($password, $dbPass)) {
                    ApiResponse::respond(false, "Invalid email address or password.", 400);
                }

                $_SESSION['user'] = $usersInfo;
                ApiResponse::respond(true, "Login successful.", 200);
            }

            catch (Exception $e) {
                ApiResponse::respond(false, "Internal server error. Please try again later.", 500);
            }
        }
    }