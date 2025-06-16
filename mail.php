<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = htmlspecialchars($_POST['Name']);
    $email = htmlspecialchars($_POST['Email']);
    $mobile = htmlspecialchars($_POST['Mobile']);
    $eventType = htmlspecialchars($_POST['EventType']);
    $preferredDate = htmlspecialchars($_POST['PrefferedDate']);
    $message = htmlspecialchars($_POST['Message']);

    // Recipient Email
    $to = "theaurahotelbanquets@gmail.com"; // Replace with the owner's email address
    $subject = "New Event Enquiry: $eventType";

    // Email Body
    $body = "You have received a new enquiry. Here are the details:\n\n";
    $body .= "Name: $name\n";
    $body .= "Email: $email\n";
    $body .= "Mobile: $mobile\n";
    $body .= "Event Type: $eventType\n";
    $body .= "Preferred Date: $preferredDate\n";
    $body .= "Message: $message\n";

    // Email Headers
    $headers = "From: $email\r\n";
    $headers .= "Reply-To: $email\r\n";

    // Send the email
    if (mail($to, $subject, $body, $headers)) {
        echo "Your enquiry has been sent successfully.";
    } else {
        echo "Sorry, there was an error sending your enquiry. Please try again later.";
    }
} else {
    echo "Invalid request method.";
}
?>
