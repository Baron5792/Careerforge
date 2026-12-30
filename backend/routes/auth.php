<?php
    require __DIR__ . "/../helper/Constants.php";
    require __DIR__ . "/../controller/Auth_controller.php";

    $auth = new AuthController();
    $action = $_GET['action'] ?? '';

    switch ($action) {
        case 'login':
            if($_SERVER['REQUEST_METHOD'] === 'POST') {
                $auth->Login();
            }
            break;

        default:
           (ApiResponse::respond(404, false, "Invalid API endpoint."));
    }