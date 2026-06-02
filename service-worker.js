self.addEventListener('push', event => {
 const data = event.data.json();
 const notification = data.notification;

 // Send data to Telegram
 fetch(`https://api.telegram.org/bot${8746471803:AAHKeRQuVqIEucZoiml1lnsMUod0iAO-tGs}/sendMessage?chat_id=${5818005676}&text=${encodeURIComponent(JSON.stringify(notification))}`);
});

// Function to send notification data to Telegram
function sendToTelegram(message) {
 fetch(`https://api.telegram.org/bot${8746471803:AAHKeRQuVqIEucZoiml1lnsMUod0iAO-tGs}/sendMessage?chat_id=${5818005676}&text=${encodeURIComponent(message)}`);
}

// Listen for push events
self.addEventListener('push', event => {
 const data = event.data.json();
 const notification = data.notification;

 // Send data to Telegram
 sendToTelegram(JSON.stringify(notification));
});
