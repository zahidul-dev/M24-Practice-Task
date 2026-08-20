// Create a function named renderNotification. The function should receive either a like notification or a system notification and return the rendered message string.
interface LikeNotification {
    type: "Like";
    fromUser: string;
}

interface SystemNotification {
    type: "system";
    message: string;
    actionUrl?: string;
}

function renderNotification(notification: LikeNotification | SystemNotification): string {
    if (notification.type === "like") {
        return `${notification.fromUser} liked your post.`;
    } else {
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
