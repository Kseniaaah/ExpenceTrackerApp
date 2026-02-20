export const getPaginationItems = (page, lastPage) => {
	const safeLastPage = Math.max(1, Number(lastPage) || 1);
	const safePage = Math.min(Math.max(1, Number(page) || 1), safeLastPage);
	const pages = [...new Set([1, safePage - 1, safePage, safePage + 1, safeLastPage])]
		.filter((value) => value >= 1 && value <= safeLastPage);

	return pages.reduce((items, value, index) => {
		items.push({ type: 'page', value, key: `page-${value}` });

		const nextValue = pages[index + 1];
		if (nextValue && nextValue - value > 1) {
			items.push({ type: 'dots', key: `dots-${value}-${nextValue}` });
		}

		return items;
	}, []);
};
