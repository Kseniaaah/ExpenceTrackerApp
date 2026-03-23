import { ACTION_TYPE } from '../actions';

const emptyCard = {
	total: '0',
	items: [],
};

const createEmptyCardsData = () => ({
	income: { ...emptyCard, items: [] },
	accounts: { ...emptyCard, items: [] },
	expense: { ...emptyCard, items: [] },
	analyticsOperations: [],
});

const initialState = {
	data: createEmptyCardsData(),
	isLoading: true,
	error: null,
};

export const homeCardsReducer = (state = initialState, action) => {
	switch (action.type) {
		case ACTION_TYPE.homeCards.REQUEST:
			return { ...state, isLoading: true, error: null };

		case ACTION_TYPE.homeCards.SUCCESS:
			return {
				...state,
				data: action.payload,
				isLoading: false,
				error: null,
			};

		case ACTION_TYPE.homeCards.FAILURE:
			return { ...state, isLoading: false, error: action.error };

		default:
			return state;
	}
};
