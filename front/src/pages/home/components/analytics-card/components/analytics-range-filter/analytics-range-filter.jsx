import styled from 'styled-components';

const AnalyticsRangeFilterContainer = ({
	className,
	range = {},
	setRange = () => {},
}) => {
	const { dateFrom = '', dateTo = '' } = range;

	const handleDateFromChange = ({ target }) => {
		const nextDateFrom = target.value;

		setRange((currentRange) => ({
			...currentRange,
			dateFrom: nextDateFrom,
		}));
	};

	const handleDateToChange = ({ target }) => {
		const nextDateTo = target.value;

		setRange((currentRange) => ({
			...currentRange,
			dateTo: nextDateTo,
		}));
	};

	return (
		<div className={className}>
			<label className="range-field">
				<span>{'\u041e\u0442'}</span>
				<input
					type="date"
					value={dateFrom}
					max={dateTo || undefined}
					onChange={handleDateFromChange}
				/>
			</label>
			<label className="range-field">
				<span>{'\u0414\u043e'}</span>
				<input
					type="date"
					value={dateTo}
					min={dateFrom || undefined}
					onChange={handleDateToChange}
				/>
			</label>
		</div>
	);
};

export const AnalyticsRangeFilter = styled(AnalyticsRangeFilterContainer)`
	display: flex;
	gap: 12px;
	margin-top: 16px;

	& .range-field {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		color: #6b7280;
	}

	& .range-field input {
		height: 32px;
		padding: 0 8px;
		font-size: 13px;
		border: 1px solid #d1d5db;
		border-radius: 6px;
		color: #111827;
	}

	& .range-field input:focus {
		outline: none;
		border-color: #2563eb;
		box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.15);
	}
`;
