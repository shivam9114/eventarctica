<?php

function handleContact()
{
    $data = json_decode(file_get_contents("php://input"), true);

    $name    = trim($data["name"] ?? "");
    $email   = filter_var(trim($data["email"] ?? ""), FILTER_SANITIZE_EMAIL);
    $subject = trim($data["subject"] ?? "");
    $message = trim($data["message"] ?? "");

    // Validation
    if (
        empty($name) ||
        empty($email) ||
        empty($subject) ||
        empty($message) ||
        !filter_var($email, FILTER_VALIDATE_EMAIL)
    ) {
        http_response_code(400);
        return ["success" => false, "message" => "Invalid input"];
    }

    $recipient = "shivams9114@gmail.com";

    $emailSubject = "New Contact: $subject";

    $emailContent  = "New contact form submission:\n\n";
    $emailContent .= "Name: $name\n";
    $emailContent .= "Email: $email\n";
    $emailContent .= "Subject: $subject\n\n";
    $emailContent .= "Message:\n$message\n";

    $headers  = "From: $name <$email>\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    if (mail($recipient, $emailSubject, $emailContent, $headers)) {
        return ["success" => true];
    }

    http_response_code(500);
    return ["success" => false, "message" => "Mail sending failed"];
}
