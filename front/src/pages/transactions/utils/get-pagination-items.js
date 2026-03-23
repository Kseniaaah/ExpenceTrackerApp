export const getPaginationItems = (page, lastPage) => {
	const pages = [...new Set([1, page - 1, page, page + 1, lastPage])].filter(
		(value) => value >= 1 && value <= lastPage,
	);

	return pages.reduce((items, value, index) => {
		items.push({ type: 'page', value, key: `page-${value}` });

		const nextValue = pages[index + 1];
		if (nextValue && nextValue - value > 1) {
			items.push({ type: 'dots', key: `dots-${value}-${nextValue}` });
		}

		return items;
	}, []);
};
