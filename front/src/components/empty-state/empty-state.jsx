import styled from 'styled-components';

const EmptyStateContainer = ({
	className,
	title = '',
	subtitle = '',
	children = null,
}) => {
	return (
		<div className={className}>
			<div className="empty-title">{title}</div>
			<div className="empty-subtitle">{subtitle}</div>
			{children && <div className="empty-actions">{children}</div>}
		</div>
	);
};

export const EmptyState = styled(EmptyStateContainer)`
	padding: 24px 32px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 8px;

	& .empty-title {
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

	& .empty-actions {
		margin-top: 16px;
		display: flex;
		justify-content: center;
		gap: 12px;
		flex-wrap: wrap;
	}
`;
