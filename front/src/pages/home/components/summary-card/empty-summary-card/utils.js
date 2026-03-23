export const getEmptyStateText = (variant) => {
	if (variant === 'accounts') {
		return {
			title: 'Счетов пока нет',
			subtitle: 'Нажмите +, чтобы создать счет',
		};
	}

	return {
		title: 'Пока нет операций',
		subtitle: 'Нажмите +, чтобы добавить операцию',
	};
};
