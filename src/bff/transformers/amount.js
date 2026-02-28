const MAX_FRACTION_LENGTH = 2;

const getOnlyAmountChars = (value) =>
	String(value ?? '')
		.replace(/\s+/g, '')
		.replace(/[^0-9.,]/g, '');

export const normalizeAmountInput = (value) => {
	const cleaned = getOnlyAmountChars(value);
	if (!cleaned) return '';

	const withComma = cleaned.replace(/\./g, ',');
	const [integerPartRaw = '', ...fractionParts] = withComma.split(',');
	const integerPart = integerPartRaw.replace(/^0+(?=\d)/, '');
	const fractionPart = fractionParts.join('').slice(0, MAX_FRACTION_LENGTH);

	if (withComma.includes(',')) {
		return `${integerPart || '0'},${fractionPart}`;
	}

	return integerPart;
};

// input ограничен для пользователя только числовыми значениями и запятой.
// Черезмерные проверки на наличие символов
export const parseAmountInput = (value) => {
	const normalized = String(value ?? '')
		.trim()
		.replace(/\s+/g, '')
		.replace(',', '.');
	const amount = Number(normalized);

	return Number.isFinite(amount) ? amount : NaN;
};
