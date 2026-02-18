export const getUser = async (emailToFind) =>
	fetch(`http://localhost:3005/users?email=${encodeURIComponent(emailToFind)}`)
		.then((loadedUser) => loadedUser.json())
		.then(([loadedUser]) => loadedUser);
