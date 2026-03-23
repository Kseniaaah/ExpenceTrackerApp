import { Link, useNavigate } from 'react-router-dom';
import {
	getVariantColor,
	getListRoute,
	getCreateRoute,
} from './utils';
import { getEmptyStateText, EmptySummaryCard } from './empty-summary-card';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const StyledIcon = styled.button`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 32px;
	height: 32px;
	padding: 0;
	border: none;
	border-radius: 6px;
	background-color: transparent;
	color: #6b7280;
	line-height: 1;
	cursor: pointer;

	& > ${Icon} {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 24px;
		height: 24px;
		margin: 0;
	}

	& > ${Icon} i {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 100%;
		height: 100%;
		line-height: 1;
		transform: translateY(1px);
	}

	&:hover {
		background: #f3f4f6;
		color: #374151;
	}
`;

const Total = styled.div`
	margin-top: 16px;
	font-size: 30px;
	font-weight: 600;
	color: ${({ variant }) => getVariantColor(variant)};
`;

const ListItem = styled.li`
	display: flex;
	justify-content: space-between;
`;

const SummaryCardContainer = ({ className, title, total, subtitle, items, variant }) => {
	const navigate = useNavigate();

	const hasItems = items && items.length > 0;

	const empty = getEmptyStateText(variant);

	return (
		<div className={className}>
			<div className="card-header">
				<Link to={getListRoute(variant)} className="card-name">
					{title}
				</Link>

				<StyledIcon
					type="button"
					onClick={() => navigate(getCreateRoute(variant))}
				>
					<Icon
						id="fa-plus-square-o"
						size="24px"
					/>
				</StyledIcon>
			</div>

			<Total variant={variant}>{total}</Total>
			<div className="subtitle">{subtitle}</div>

			{hasItems ? (
				<ul className="summary-list">
					{items.map((item) => (
						<ListItem key={item.id}>
							<span className="item-name">{item.name}</span>
							<span className="item-amount">{item.amount}</span>
						</ListItem>
					))}
				</ul>
			) : (
				<EmptySummaryCard title={empty.title} subtitle={empty.subtitle} />
			)}
		</div>
	);
};

export const SummaryCard = styled(SummaryCardContainer)`
	width: 358px;
	display: flex;
	flex-direction: column;
	padding: 24px;
	background: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 12px;

	& .card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	& .card-name {
		display: inline-flex;
		align-items: center;
		font-size: 18px;
		font-weight: 600;
		line-height: 1;
		color: #111827;
		text-decoration: none;
		transition: color 0.15s ease;
	}

	& .card-name:hover {
		color: #4b5563;
		text-decoration: none;
		cursor: pointer;
	}

	& .card-name:focus-visible {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	& .subtitle {
		margin-top: 6px;
		font-size: 14px;
		font-weight: 500;
		color: #6b7280;
	}

	& .summary-list {
		display: flex;
		flex-direction: column;
		gap: 7px;
		margin-top: 28px;
		margin-bottom: 0;
		padding: 0;
		list-style: none;
	}

	& .item-name {
		font-size: 14px;
		font-weight: 400;
		color: #374151;
	}

	& .item-amount {
		font-size: 14px;
		font-weight: 600;

		color: ${({ variant }) => getVariantColor(variant)};
	}
`;
