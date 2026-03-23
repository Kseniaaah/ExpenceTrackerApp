export const ANALYTICS_PERIOD = {
	MONTH: 'month',
	YEAR: 'year',
	CUSTOM: 'custom',
};

export const ANALYTICS_SERIES = {
	INCOME: 'income',
	EXPENSE: 'expense',
};

export const INITIAL_ANALYTICS_SERIES_VISIBILITY = {
	[ANALYTICS_SERIES.INCOME]: true,
	[ANALYTICS_SERIES.EXPENSE]: true,
};

export const ANALYTICS_PERIOD_OPTIONS = [
	{ value: ANALYTICS_PERIOD.MONTH, label: 'Месяц' },
	{ value: ANALYTICS_PERIOD.YEAR, label: 'Год' },
	{ value: ANALYTICS_PERIOD.CUSTOM, label: 'Период' },
];

export const ANALYTICS_CUSTOM_DAILY_LIMIT = 120;

export const ANALYTICS_MONTH_LABELS = [
	'Янв',
	'Фев',
	'Мар',
	'Апр',
	'Май',
	'Июн',
	'Июл',
	'Авг',
	'Сен',
	'Окт',
	'Ноя',
	'Дек',
];
