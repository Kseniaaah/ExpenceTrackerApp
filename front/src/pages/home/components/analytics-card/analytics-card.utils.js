import {
	ANALYTICS_CUSTOM_DAILY_LIMIT,
	ANALYTICS_MONTH_LABELS,
	ANALYTICS_PERIOD,
	ANALYTICS_SERIES,
} from './analytics-card.constants';

const DAY_MS = 24 * 60 * 60 * 1000;

const createPoint = (label) => ({
	label,
	income: 0,
	expense: 0,
});

const pad2 = (value) => String(value).padStart(2, '0');

const getDaysInMonth = (year, monthIndex) =>
	new Date(year, monthIndex + 1, 0).getDate();

export const getCurrentMonthRange = (referenceDate = new Date()) => {
	const year = referenceDate.getFullYear();
	const monthIndex = referenceDate.getMonth();
	const lastDay = getDaysInMonth(year, monthIndex);
	const month = pad2(monthIndex + 1);

	return {
		dateFrom: `${year}-${month}-01`,
		dateTo: `${year}-${month}-${pad2(lastDay)}`,
	};
};

const getDateFromIso = (value) => {
	if (typeof value !== 'string') {
		return null;
	}

	const [yearRaw, monthRaw, dayRaw] = value.split('-');
	const year = Number(yearRaw);
	const month = Number(monthRaw);
	const day = Number(dayRaw);

	if (!year || !month || !day) {
		return null;
	}

	const date = new Date(year, month - 1, day);
	if (
		date.getFullYear() !== year ||
		date.getMonth() !== month - 1 ||
		date.getDate() !== day
	) {
		return null;
	}

	return date;
};

const toIsoDate = (date) =>
	`${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;

const toDayLabel = (date) => `${pad2(date.getDate())}.${pad2(date.getMonth() + 1)}`;

const toMonthKey = (date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`;

const toMonthLabel = (date) => {
	const monthName = ANALYTICS_MONTH_LABELS[date.getMonth()] || pad2(date.getMonth() + 1);
	const shortYear = String(date.getFullYear()).slice(-2);

	return `${monthName} ${shortYear}`;
};

const getOperationIsoDate = (value) => {
	const datePart = typeof value === 'string' ? value.slice(0, 10) : '';
	return getDateFromIso(datePart) ? datePart : '';
};

const isSupportedOperationType = (type) =>
	type === ANALYTICS_SERIES.INCOME || type === ANALYTICS_SERIES.EXPENSE;

const toSafeAmount = (value) => {
	const amount = Number(value || 0);
	return Number.isFinite(amount) ? amount : 0;
};

const buildDailySeries = (startDate, endDate) => {
	const points = [];
	const indexByKey = new Map();
	const cursor = new Date(startDate);

	while (cursor <= endDate) {
		const isoDate = toIsoDate(cursor);
		indexByKey.set(isoDate, points.length);
		points.push(createPoint(toDayLabel(cursor)));
		cursor.setDate(cursor.getDate() + 1);
	}

	return { points, indexByKey };
};

const buildMonthlySeries = (startDate, endDate) => {
	const points = [];
	const indexByKey = new Map();
	const cursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
	const rangeEndMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 1);

	while (cursor <= rangeEndMonth) {
		const monthKey = toMonthKey(cursor);
		indexByKey.set(monthKey, points.length);
		points.push(createPoint(toMonthLabel(cursor)));
		cursor.setMonth(cursor.getMonth() + 1);
	}

	return { points, indexByKey };
};

const buildMonthRange = (referenceDate) => {
	const currentYear = referenceDate.getFullYear();
	const currentMonthIndex = referenceDate.getMonth();
	const daysCount = getDaysInMonth(currentYear, currentMonthIndex);

	const points = Array.from({ length: daysCount }, (_, index) =>
		createPoint(String(index + 1)),
	);
	const indexByKey = new Map();
	const monthValue = pad2(currentMonthIndex + 1);

	for (let day = 1; day <= daysCount; day += 1) {
		indexByKey.set(`${currentYear}-${monthValue}-${pad2(day)}`, day - 1);
	}

	return {
		points,
		indexByKey,
		rangeStartIso: `${currentYear}-${monthValue}-01`,
		rangeEndIso: `${currentYear}-${monthValue}-${pad2(daysCount)}`,
		useMonthKey: false,
	};
};

const buildYearRange = (referenceDate) => {
	const year = referenceDate.getFullYear();
	const points = ANALYTICS_MONTH_LABELS.map(createPoint);
	const indexByKey = new Map();

	for (let monthIndex = 0; monthIndex < ANALYTICS_MONTH_LABELS.length; monthIndex += 1) {
		indexByKey.set(`${year}-${pad2(monthIndex + 1)}`, monthIndex);
	}

	return {
		points,
		indexByKey,
		rangeStartIso: `${year}-01-01`,
		rangeEndIso: `${year}-12-31`,
		useMonthKey: true,
	};
};

const buildCustomRange = (dateFrom, dateTo) => {
	const fromDate = getDateFromIso(dateFrom);
	const toDate = getDateFromIso(dateTo);

	if (!fromDate || !toDate) {
		return {
			points: [],
			indexByKey: new Map(),
			rangeStartIso: '',
			rangeEndIso: '',
			useMonthKey: false,
		};
	}

	const rangeStart = fromDate <= toDate ? fromDate : toDate;
	const rangeEnd = fromDate <= toDate ? toDate : fromDate;
	const rangeStartIso = toIsoDate(rangeStart);
	const rangeEndIso = toIsoDate(rangeEnd);
	const daysInRange = Math.floor((rangeEnd - rangeStart) / DAY_MS) + 1;
	const useMonthKey = daysInRange > ANALYTICS_CUSTOM_DAILY_LIMIT;

	const { points, indexByKey } = useMonthKey
		? buildMonthlySeries(rangeStart, rangeEnd)
		: buildDailySeries(rangeStart, rangeEnd);

	return {
		points,
		indexByKey,
		rangeStartIso,
		rangeEndIso,
		useMonthKey,
	};
};

const getRangeSeriesByPeriod = ({
	period,
	dateFrom,
	dateTo,
	referenceDate,
}) => {
	switch (period) {
		case ANALYTICS_PERIOD.CUSTOM:
			return buildCustomRange(dateFrom, dateTo);
		case ANALYTICS_PERIOD.MONTH:
			return buildMonthRange(referenceDate);
		default:
			return buildYearRange(referenceDate);
	}
};

const fillSeriesWithOperations = ({
	operations,
	points,
	indexByKey,
	rangeStartIso,
	rangeEndIso,
	useMonthKey,
}) => {
	for (const operation of operations) {
		if (!isSupportedOperationType(operation.type)) {
			continue;
		}

		const operationDateIso = getOperationIsoDate(operation.date);
		if (!operationDateIso) {
			continue;
		}

		if (operationDateIso < rangeStartIso || operationDateIso > rangeEndIso) {
			continue;
		}

		const key = useMonthKey ? operationDateIso.slice(0, 7) : operationDateIso;
		const pointIndex = indexByKey.get(key);
		if (pointIndex == null) {
			continue;
		}

		points[pointIndex][operation.type] += toSafeAmount(operation.amount);
	}

	return points;
};

export const getAnalyticsChartData = ({
	operations = [],
	period,
	dateFrom = '',
	dateTo = '',
	referenceDate = new Date(),
}) => {
	const series = getRangeSeriesByPeriod({
		period,
		dateFrom,
		dateTo,
		referenceDate,
	});

	if (series.points.length === 0) {
		return [];
	}

	return fillSeriesWithOperations({
		operations,
		...series,
	});
};

export const hasVisibleAnalyticsValues = (
	data = [],
	visibleSeries = {
		[ANALYTICS_SERIES.INCOME]: true,
		[ANALYTICS_SERIES.EXPENSE]: true,
	},
) => {
	const showIncome = visibleSeries[ANALYTICS_SERIES.INCOME];
	const showExpense = visibleSeries[ANALYTICS_SERIES.EXPENSE];

	if (!showIncome && !showExpense) {
		return false;
	}

	if (showIncome && showExpense) {
		return data.some((point) => point.income > 0 || point.expense > 0);
	}

	return data.some(
		(point) =>
			(showIncome && point.income > 0) ||
			(showExpense && point.expense > 0),
	);
};
