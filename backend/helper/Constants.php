<?php
    class ApiResponse {
        public static function respond(bool $success, string $message, int $code, ?array $data = null): never
        {
            http_response_code($code);
            header('Content-Type: application/json; charset=utf-8');
            echo json_encode(['success' => $success, 'message' => $message, 'data' => $data]);
            exit;
        }
    }


    class Requests {
        public static function getContents(): array
        {
            $data = file_get_contents('php://input');
            $json = json_decode($data, true);
            
            if (json_last_error() !== JSON_ERROR_NONE || !is_array($json)) {
                ApiResponse::respond(false, "Invalid JSON received.", 400);
            }
            return $json;
        }
    }



    