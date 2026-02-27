// client/app.js

const socket = io("http://localhost:3000");
const notificationsContainer = document.getElementById("notifications");

socket.on('new_order', (data) => {
	const notification = document.createElement("div");
	notification.classList.add("toast");
	notification.innerHTML = `Nouvelle commande #${data.id} - ${data.price}€`
	notificationsContainer.appendChild(notification);

	setTimeout(() => {
		notification.remove();
	}, 10000);
});
