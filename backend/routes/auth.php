<?php
    require __DIR__ . "/../config/database.php";
    require __DIR__ . "/../helper/Constants.php";
    require __DIR__ . "/../controller/Auth_controller.php";

    $action = $_GET['action'] ?? '';

    switch ($action) {
        case 'register':
            if($_SERVER['REQUEST_METHOD'] === 'POST') {
                (new AuthController())->Register();
            }
            break;

        case 'login':
            if ($_SERVER['REQUEST_METHOD'] === 'POST') {
                (new AuthController())->Login();
            }
            break;

        default:
           ApiResponse::respond(false, "Invalid API endpoint.", 404);
    }