"use strict";
function renderNotification(notification) {
    if (notification.type === "like") {
        return `${notification.fromUser} liked your post.`;
    }
    else {
        let msg = `System: ${notification.message}`;
        if (notification.actionUrl) {
            msg += "(Tap to View)";
        }
        return msg;
    }
}
console.log(renderNotification({ type: "like", fromUser: "Aisha" }));
console.log(renderNotification({ type: "system", message: "Maintenance complete." }));
console.log(renderNotification({ type: "system", message: "Your subscription is expiring soon.", actionUrl: "/billing" }));
