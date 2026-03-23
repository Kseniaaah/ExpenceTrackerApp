import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import styled from 'styled-components';
import { selectHomeAnalyticsOperations } from '../../../../selectors';
import { AnalyticsChart } from './components/analytics-chart';
import { AnalyticsRangeFilter } from './components/analytics-range-filter';
import {
	ANALYTICS_PERIOD,
	ANALYTICS_PERIOD_OPTIONS,
	ANALYTICS_SERIES,
	INITIAL_ANALYTICS_SERIES_VISIBILITY,
} from './analytics-card.constants';
import {
	getAnalyticsChartData,
	getCurrentMonthRange,
	hasVisibleAnalyticsValues,
} from './analytics-card.utils';

const AnalyticsBtn = styled.button`
	min-width: 70px;
	height: 28px;
	padding: 0 10px;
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

const LegendItem = styled.button`
	display: inline-flex;
	align-items: center;
	gap: 8px;
	padding: 0;
	border: none;
	background: transparent;
	cursor: pointer;
	font-size: 14px;
	color: ${({ $active }) => ($active ? '#374151' : '#9CA3AF')};
	line-height: 1;
	opacity: ${({ $active }) => ($active ? 1 : 0.6)};
	transition: opacity 0.2s ease;

	&:hover {
		opacity: 0.85;
	}

	&:focus-visible {
		outline: 2px solid #93c5fd;
		outline-offset: 4px;
		border-radius: 6px;
	}
`;

const Dot = styled.span`
	width: 10px;
	height: 10px;
	border-radius: 999px;
	background: ${({ $type }) => ($type === 'income' ? '#16A34A' : '#DC2626')};
	opacity: ${({ $active }) => ($active ? 1 : 0.5)};
	flex-shrink: 0;
`;

const AnalyticsCardContainer = ({ className }) => {
	const [period, setPeriod] = useState(ANALYTICS_PERIOD.YEAR);
	const [customRange, setCustomRange] = useState(getCurrentMonthRange);
	const [visibleSeries, setVisibleSeries] = useState(
		INITIAL_ANALYTICS_SERIES_VISIBILITY,
	);
	const operations = useSelector(selectHomeAnalyticsOperations);

	const chartData = useMemo(
		() =>
			getAnalyticsChartData({
				operations,
				period,
				dateFrom: customRange.dateFrom,
				dateTo: customRange.dateTo,
			}),
		[operations, period, customRange.dateFrom, customRange.dateTo],
	);

	const hasData = useMemo(
		() => hasVisibleAnalyticsValues(chartData, visibleSeries),
		[chartData, visibleSeries],
	);

	const onSeriesToggle = (seriesType) => {
		setVisibleSeries((previousSeries) => ({
			...previousSeries,
			[seriesType]: !previousSeries[seriesType],
		}));
	};

	const handlePeriodChange = (nextPeriod) => {
		setPeriod(nextPeriod);

		if (nextPeriod === ANALYTICS_PERIOD.CUSTOM) {
			setCustomRange((currentRange) => {
				if (currentRange.dateFrom && currentRange.dateTo) {
					return currentRange;
				}

				return getCurrentMonthRange();
			});
		}
	};

	const showIncome = visibleSeries[ANALYTICS_SERIES.INCOME];
	const showExpense = visibleSeries[ANALYTICS_SERIES.EXPENSE];

	return (
		<div className={className}>
			<div className="card-header">
				<div className="card-name">Аналитика</div>

				<div className="btns-container">
					{ANALYTICS_PERIOD_OPTIONS.map((periodOption) => (
						<AnalyticsBtn
							key={periodOption.value}
							type="button"
							$active={period === periodOption.value}
							onClick={() => handlePeriodChange(periodOption.value)}
						>
							{periodOption.label}
						</AnalyticsBtn>
					))}
				</div>
			</div>

			{period === ANALYTICS_PERIOD.CUSTOM && (
				<AnalyticsRangeFilter
					range={customRange}
					setRange={setCustomRange}
				/>
			)}

			<div className="legend">
				<LegendItem
					type="button"
					$active={showIncome}
					aria-pressed={showIncome}
					onClick={() => onSeriesToggle(ANALYTICS_SERIES.INCOME)}
				>
					<Dot $type="income" $active={showIncome} />
					Доходы
				</LegendItem>

				<LegendItem
					type="button"
					$active={showExpense}
					aria-pressed={showExpense}
					onClick={() => onSeriesToggle(ANALYTICS_SERIES.EXPENSE)}
				>
					<Dot $type="expense" $active={showExpense} />
					Расходы
				</LegendItem>
			</div>

			{hasData ? (
				<AnalyticsChart
					data={chartData}
					showIncome={showIncome}
					showExpense={showExpense}
				/>
			) : (
				<div className="chart-placeholder">
					Недостаточно данных для графика. Добавьте хотя бы одну операцию.
				</div>
			)}
		</div>
	);
};

export const AnalyticsCard = styled(AnalyticsCardContainer)`
	width: 1136px;
	display: flex;
	flex-direction: column;
	margin-top: 40px;
	padding: 24px;
	background-color: #fff;
	border: 1px solid #e5e7eb;
	border-radius: 8px;

	& .card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		min-height: 36px;
	}

	& .card-name {
		font-size: 18px;
		font-weight: 600;
		color: #111827;
	}

	& .btns-container {
		display: flex;
		align-items: center;
		height: 36px;
		padding: 4px;
		border-radius: 8px;
		border: none;
		margin-left: auto;
		cursor: pointer;
		background-color: #f3f4f6;
		gap: 4px;
	}

	& .legend {
		display: flex;
		align-items: center;
		margin-top: 24px;
		gap: 45px;
	}

	& .chart-placeholder {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-top: 20px;
		height: 260px;
		border-radius: 12px;
		background: #f9fafb;
		font-size: 14px;
		color: #6b7280;
	}
`;
