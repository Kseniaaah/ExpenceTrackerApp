export const getVariantColor = (variant) =>
	variant === 'income' ? '#16A34A' : variant === 'expense' ? '#DC2626' : '#111827';

export const getListRoute = (variant) =>
	variant === 'accounts' ? '/accounts' : `/transactions?type=${variant}`;

export const getCreateRoute = (variant) =>
	variant === 'accounts' ? '/accounts/new' : `/transactions/new?type=${variant}`;
