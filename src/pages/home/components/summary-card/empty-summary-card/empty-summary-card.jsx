import styled from 'styled-components';

const EmptySummaryCardContainer = ({
	className,
	title,
	subtitle,
}) => {
	return (
		<div className={className}>
			<div className="empty-title">{title}</div>
			<div className="empty-subtitle">{subtitle}</div>
		</div>
	);
};

export const EmptySummaryCard = styled(EmptySummaryCardContainer)`
	& .empty-container {
		margin-top: 28px;
		padding: 12px 0;
	}

	& .empty-title {
		margin-top:10px;
		font-size: 14px;
		font-weight: 500;
		color: #374151;
	}

	& .empty-subtitle {
		margin-top: 4px;
		font-size: 12px;
		font-weight: 400;
		color: #9ca3af;
	}
`;
