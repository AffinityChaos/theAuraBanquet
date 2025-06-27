<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Include PHPMailer files
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';
require 'PHPMailer/src/Exception.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['Name']);
    $email = htmlspecialchars($_POST['Email']);
    $mobile = htmlspecialchars($_POST['Mobile']);
    $eventType = htmlspecialchars($_POST['EventType']);
    $preferredDate = htmlspecialchars($_POST['PrefferedDate']);
    $message = htmlspecialchars($_POST['Message']);

    // Recipient Email
    $to = "theaurahotelbanquets@gmail.com"; // Replace with the owner's email address
    $mail = new PHPMailer(true);

    try{
        $mail -> isSMTP();
        $mail -> Host = "smtp.gmail.com";
        $mail -> SMTPAuth = true;
        $mail -> Username = "12311971manjimehta@gmail.com";
        $mail -> password = "jzsb nxew ddil elea";
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = 587;

        // Sender and Recipient Settings
        $mail->setFrom($email, $name); // Sender's email and name
        $mail->addAddress($to, 'Banquet Owner'); // Recipient's email and name
    
        // Email Content
        $mail->isHTML(false); // Use plain text format
        $mail->Subject = "New Event Enquiry: $eventType";
        $mail->Body = "You have received a new enquiry. Here are the details:\n\n";
        $mail->Body .= "Name: $name\n";
        $mail->Body .= "Email: $email\n";
        $mail->Body .= "Mobile: $mobile\n";
        $mail->Body .= "Event Type: $eventType\n";
        $mail->Body .= "Preferred Date: $preferredDate\n";
        $mail->Body .= "Message: $message\n";
        // Send Email
        
        // Send the email
        if ($mail->send()) {
            echo "Your enquiry has been sent successfully.";
        } else {
            echo "Sorry, there was an error sending your enquiry. Please try again later.";
        }
    }catch (Exception $e) {
        echo "Sorry, there was an error sending your enquiry. Mailer Error: {$mail->ErrorInfo}";
    }
} else {
    echo "Invalid request method.";
}
?>
