const MAX_FRACTION_LENGTH = 2;

export const normalizeAmountInput = (value) => {
	const cleaned = String(value ?? '')
		.replace(/\s+/g, '')
		.replace(/[^0-9.,]/g, '')
		.replace(/\./g, ',');

	if (!cleaned) {
		return '';
	}

	const [integerPartRaw = '', ...fractionParts] = cleaned.split(',');
	const integerPart = integerPartRaw.replace(/^0+(?=\d)/, '');
	const fractionPart = fractionParts.join('').slice(0, MAX_FRACTION_LENGTH);

	if (!cleaned.includes(',')) {
		return integerPart;
	}

	return `${integerPart || '0'},${fractionPart}`;
};

export const parseAmountInput = (value) =>
	Number(String(value ?? '').replace(/\s+/g, '').replace(',', '.'));
