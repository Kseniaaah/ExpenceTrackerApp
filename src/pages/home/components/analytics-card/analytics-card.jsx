import styled from 'styled-components';

const AnalyticsBtn = styled.button`
	width: 70px;
	height: 28px;
	padding: 4px;
	border-radius: 8px;
	border: none;
	cursor: pointer;
	font-size: 14px;
	font-weight: 500;
	background: ${({ $active }) => ($active ? '#fff' : 'transparent')};
	color: ${({ $active }) => ($active ? '#2563EB' : '#6B7280')};

	&:hover {
		background: ${({ $active }) => ($active ? '#ffffff' : 'rgba(255,255,255,0.6)')};
	}
`;

const LegendItem = styled.div`
	display: inline-flex;
	align-items: center;
	gap: 8px;
	font-size: 14px;
	color: #374151;
	line-height: 1;
`;

const Dot = styled.span`
	width: 10px;
	height: 10px;
	border-radius: 999px;
	background: ${({ $type }) => ($type === 'income' ? '#16A34A' : '#DC2626')};
	flex-shrink: 0;
`;

const ChartPlaceholder = styled.div`
	display: flex;
	align-items: center;
	justify-content: center;
	margin-top: 20px;
	height: 260px;
	border-radius: 12px;
	background: #f9fafb;
	font-size: 14px;
	color: #6b7280;
`;

const AnalyticsCardContainer = ({ className }) => {
	const period = 'year';

	const hasData = false;

	return (
		<div className={className}>
			<div className="card-header">
				<div className="card-name">Аналитика</div>

				<div className="btns-container">
					<AnalyticsBtn $active={period === 'month'}>Месяц</AnalyticsBtn>
					<AnalyticsBtn $active={period === 'year'}>Год</AnalyticsBtn>
				</div>
			</div>

			<div className="legend">
				<LegendItem>
					<Dot $type="income" />
					Доходы
				</LegendItem>

				<LegendItem>
					<Dot $type="expense" />
					Расходы
				</LegendItem>
			</div>

			{hasData ? (
				<ChartPlaceholder>График</ChartPlaceholder>
			) : (
				<ChartPlaceholder>
					Недостаточно данных для графика. Добавьте хотя бы одну операцию.
				</ChartPlaceholder>
			)}
		</div>
	);
};

export const AnalyticsCard = styled(AnalyticsCardContainer)`
	width: 1136px;
	display: flex;
	flex-direction: column;
	margin-top: 40px;
	padding: 32px;
	background-color: #fff;
	box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
	border-radius: 12px;

	& .card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	& .card-name {
		font-size: 18px;
		font-weight: 600;
		color: #111827;
	}

	& .btns-container {
		display: flex;
		width: 148px;
		height: 36px;
		padding: 4px;
		border-radius: 8px;
		border: none;
		cursor: pointer;
		background-color: #f3f4f6;
	}

	& .legend {
		display: flex;
		align-items: center;
		margin-top: 16px;
		gap: 45px;
	}
`;
