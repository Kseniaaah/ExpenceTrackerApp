export { getVariantColor } from '../../../../utils';

export const getListRoute = (variant) =>
	variant === 'accounts' ? '/accounts' : `/transactions?type=${variant}`;

export const getCreateRoute = (variant) =>
	variant === 'accounts' ? '/accounts/new' : `/transactions/new?type=${variant}`;
