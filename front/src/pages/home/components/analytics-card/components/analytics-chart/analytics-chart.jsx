import styled from 'styled-components';

const formatAxisValue = (value) => Math.round(value).toLocaleString('ru-RU');

const AnalyticsChartContainer = ({
	className,
	data,
	showIncome = true,
	showExpense = true,
}) => {
	const width = 1000;
	const height = 260;
	const gridLines = 4;
	const padding = { top: 16, right: 20, bottom: 34, left: 58 };

	const plotWidth = width - padding.left - padding.right;
	const plotHeight = height - padding.top - padding.bottom;
	const pointsCount = data.length;
	const stepX = pointsCount > 1 ? plotWidth / (pointsCount - 1) : 0;
	const maxValue = Math.max(
		1,
		...data.map((point) => {
			const incomeValue = showIncome ? point.income : 0;
			const expenseValue = showExpense ? point.expense : 0;

			return Math.max(incomeValue, expenseValue);
		}),
	);

	const chartLabel = showIncome && showExpense
		? 'Income and expense chart'
		: showIncome
			? 'Income chart'
			: 'Expense chart';

	const points = data.map((point, index) => {
		const x =
			pointsCount > 1
				? padding.left + index * stepX
				: padding.left + plotWidth / 2;
		const incomeY =
			padding.top + plotHeight - (point.income / maxValue) * plotHeight;
		const expenseY =
			padding.top + plotHeight - (point.expense / maxValue) * plotHeight;

		return {
			label: point.label,
			x,
			incomeY,
			expenseY,
		};
	});

	const labelStep = pointsCount > 12 ? Math.ceil(pointsCount / 12) : 1;

	const buildPath = (field) =>
		points
			.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point[field]}`)
			.join(' ');

	const yTicks = Array.from({ length: gridLines + 1 }, (_, index) => {
		const ratio = index / gridLines;
		const y = padding.top + plotHeight * ratio;
		const value = maxValue * (1 - ratio);

		return { y, value };
	});

	return (
		<div className={className}>
			<svg viewBox={`0 0 ${width} ${height}`} aria-label={chartLabel}>
				<rect x="0" y="0" width={width} height={height} fill="#F9FAFB" rx="12" ry="12" />

				{yTicks.map((tick) => (
					<g key={`tick-${tick.y}`}>
						<line
							x1={padding.left}
							y1={tick.y}
							x2={width - padding.right}
							y2={tick.y}
							stroke="#E5E7EB"
							strokeWidth="1"
						/>
						<text
							x={padding.left - 10}
							y={tick.y + 4}
							textAnchor="end"
							fontSize="11"
							fill="#9CA3AF"
						>
							{formatAxisValue(tick.value)}
						</text>
					</g>
				))}

				<line
					x1={padding.left}
					y1={padding.top}
					x2={padding.left}
					y2={height - padding.bottom}
					stroke="#9CA3AF"
					strokeWidth="1"
				/>

				<line
					x1={padding.left}
					y1={height - padding.bottom}
					x2={width - padding.right}
					y2={height - padding.bottom}
					stroke="#9CA3AF"
					strokeWidth="1"
				/>

				{showIncome ? (
					<path
						d={buildPath('incomeY')}
						fill="none"
						stroke="#16A34A"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				) : null}
				{showExpense ? (
					<path
						d={buildPath('expenseY')}
						fill="none"
						stroke="#DC2626"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				) : null}

				{points.map((point, index) => {
					const showLabel =
						pointsCount <= 12 ||
						index % labelStep === 0 ||
						index === pointsCount - 1;

					if (!showLabel) {
						return null;
					}

					return (
						<text
							key={`label-${point.label}-${index}`}
							x={point.x}
							y={height - 10}
							textAnchor="middle"
							fontSize="11"
							fill="#6B7280"
						>
							{point.label}
						</text>
					);
				})}
			</svg>
		</div>
	);
};

export const AnalyticsChart = styled(AnalyticsChartContainer)`
	width: 100%;
	margin-top: 24px;

	& svg {
		display: block;
		width: 100%;
		height: 260px;
	}
`;
