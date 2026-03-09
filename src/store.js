import { createStore, combineReducers, applyMiddleware, compose } from 'redux';
import { thunk } from 'redux-thunk';
import { ROLE } from './constants';
import {
	appReducer,
	userReducer,
	homeCardsReducer,
	transactionsReducer,
	accountsReducer,
	categoriesReducer,
} from './reducers';

const USER_STORAGE_KEY = 'expense_tracker_user';

const reducer = combineReducers({
	app: appReducer,
	user: userReducer,
	homeCards: homeCardsReducer,
	transactions: transactionsReducer,
	accounts: accountsReducer,
	categories: categoriesReducer,
});

const loadPersistedUser = () => {
	try {
		const rawUser = localStorage.getItem(USER_STORAGE_KEY);
		if (!rawUser) return null;

		const parsedUser = JSON.parse(rawUser);
		if (!parsedUser || typeof parsedUser !== 'object') return null;
		if (!parsedUser.id || parsedUser.roleId === ROLE.GUEST) return null;

		return {
			id: parsedUser.id,
			login: parsedUser.login ?? null,
			roleId: parsedUser.roleId,
			session: parsedUser.session ?? null,
		};
	} catch {
		return null;
	}
};

const preloadedUser = loadPersistedUser();
const preloadedState = preloadedUser ? { user: preloadedUser } : undefined;

const composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export const store = createStore(
	reducer,
	preloadedState,
	composeEnhancers(applyMiddleware(thunk)),
);

store.subscribe(() => {
	try {
		const { user } = store.getState();

		if (!user?.id || user.roleId === ROLE.GUEST) {
			localStorage.removeItem(USER_STORAGE_KEY);
			return;
		}

		localStorage.setItem(
			USER_STORAGE_KEY,
			JSON.stringify({
				id: user.id,
				login: user.login,
				roleId: user.roleId,
				session: user.session,
			}),
		);
	} catch {
		// Ignore localStorage errors (private mode, quota, etc.)
	}
});
