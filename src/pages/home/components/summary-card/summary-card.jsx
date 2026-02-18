import { Link, useNavigate } from 'react-router-dom';
import {
	getVariantColor,
	getListRoute,
	getCreateRoute,
} from './utils';
import { getEmptyStateText, EmptySummaryCard } from './empty-summary-card';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const StyledIcon = styled.div`
	&:hover {
		cursor: pointer;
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

				<StyledIcon>
					<Icon
						id="fa-plus-square-o"
						margin="0 0 0 10px"
						onClick={() => navigate(getCreateRoute(variant))}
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
	box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
	border-radius: 12px;

	& .card-header {
		display: flex;
		justify-content: space-between;
	}

	& .card-name {
		font-size: 18px;
		font-weight: 600;
		color: #111827;
		text-decoration: none;
	}

	& .card-name:hover {
		text-decoration: underline;
		cursor: pointer;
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
		gap: 12px;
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
