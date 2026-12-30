<?php
    require __DIR__ . "/../config/database.php";
    require __DIR__ . "/../helper/Constants.php";
    require __DIR__ . "/../controller/Auth_controller.php";

    $auth = new AuthController();
    $action = $_GET['action'] ?? '';

    switch ($action) {
        case 'register':
            if($_SERVER['REQUEST_METHOD'] === 'POST') {
                $auth->Register();
            }
            break;

        default:
           (ApiResponse::respond(404, false, "Invalid API endpoint."));
    }