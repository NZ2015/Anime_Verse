```javascript
/* =========================================
   ANIMEVERSE - NOTIFICATION MANAGER
   Gestion des notifications
========================================= */

(function () {
    "use strict";

    const STORAGE_KEY = "animeverse_notifications";

    function getNotifications() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
        } catch (error) {
            console.error("Erreur notifications :", error);
            return [];
        }
    }

    function saveNotifications(notifications) {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(notifications)
        );
    }

    const NotificationManager = {

        // Ajouter une notification
        add(message, type = "info") {
            if (!message) return null;

            const notifications = getNotifications();

            const notification = {
                id: crypto.randomUUID(),
                message,
                type,
                read: false,
                createdAt: new Date().toISOString()
            };

            notifications.unshift(notification);

            saveNotifications(notifications.slice(0, 100));

            this.show(notification);

            return notification;
        },

        // Afficher une notification à l'écran
        show(notification) {
            const container =
                document.getElementById("notification-container");

            if (!container) return;

            const element = document.createElement("div");
            element.className =
                `notification notification-${notification.type}`;

            element.textContent = notification.message;

            container.appendChild(element);

            setTimeout(() => {
                element.remove();
            }, 5000);
        },

        // Récupérer toutes les notifications
        getAll() {
            return getNotifications();
        },

        // Récupérer les notifications non lues
        getUnread() {
            return getNotifications().filter(item => !item.read);
        },

        // Marquer une notification comme lue
        markAsRead(notificationId) {
            const notifications = getNotifications();

            const notification = notifications.find(item =>
                item.id === notificationId
            );

            if (!notification) return false;

            notification.read = true;
            saveNotifications(notifications);

            return true;
        },

        // Tout marquer comme lu
        markAllAsRead() {
            const notifications = getNotifications();

            notifications.forEach(item => {
                item.read = true;
            });

            saveNotifications(notifications);

            return true;
        },

        // Supprimer une notification
        delete(notificationId) {
            const notifications = getNotifications();

            const updated = notifications.filter(item =>
                item.id !== notificationId
            );

            saveNotifications(updated);

            return updated.length !== notifications.length;
        },

        // Tout supprimer
        clear() {
            saveNotifications([]);
            return true;
        }
    };

    window.NotificationManager = NotificationManager;

})();
```
