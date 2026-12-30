<?php
    class ApiResponse {
        public static function respond(int $code, bool $success, string $message, ?array $data = null): never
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
            return $json;
        }
    }