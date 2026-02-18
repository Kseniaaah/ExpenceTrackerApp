import { getUser } from "./get-user";
import { addUser } from "./add-user";
import { sessions } from "./sessions";

export const server = {
	async logout(session) {
		sessions.remove(session);
	},
	async autorize(email, password) {
		const user = await getUser(email);

		if (!user) {
			return {
				error: 'Пользователь с таким email не найден',
				res: null,
			};
		}

		if (password !== user.password) {
			return {
				error: 'Неверный пароль',
				res: null,
			};
		}

		return {
			error: null,
			res: {
				id: user.id,
				login: user.login,
				email: user.email,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		};
	},
	async register(login, email, password) {
		const existedUser = await getUser(email);

		if (existedUser) {
			return {
				error: 'Такой email уже зарегистрирован',
				res: null,
			};
		}

		const user = await addUser(login, email, password);

		return {
			error: null,
			res: {
				id: user.id,
				login: user.login,
				email: user.email,
				roleId: user.role_id,
				session: sessions.create(user),
			},
		};
	},
};
