import { useEffect, useRef } from 'react';
import { Button, Icon } from '../../../../components';
import styled from 'styled-components';

const TransactionsFilterButton = styled(Button)`
	width: auto;
	height: 40px;
	margin-top: 0;
	padding: 0 16px;
	font-size: 14px;
	color: #374151;
	background-color: #fff;
	border: 1px solid #d1d5db;

	&:hover {
		color: #fff;
		background-color: #1d4ed8;
	}
`;

const CheckboxFilterSection = ({
	title = '',
	options = [],
	selectedIds = [],
	emptyText = '',
	onToggle,
}) => {
	return (
		<div className="filters-section">
			<div className="filters-section-title">{title}</div>
			<div className="filter-options">
				{options.length === 0 ? (
					<div className="filter-options-empty">{emptyText}</div>
				) : (
					options.map((option) => (
						<label key={`${title}-${option.id}`} className="filter-option">
							<input
								type="checkbox"
								checked={selectedIds.includes(option.id)}
								onChange={() => onToggle?.(option.id)}
							/>
							<span>{option.label}</span>
						</label>
					))
				)}
			</div>
		</div>
	);
};

const TransactionsFiltersContainer = ({
	className,
	isOpen = false,
	filters = {},
	categoryOptions = [],
	accountOptions = [],
	onToggle,
	onClose,
	onDateChange,
	onToggleCategory,
	onToggleAccount,
	onReset,
}) => {
	const rootRef = useRef(null);
	const {
		dateFrom = '',
		dateTo = '',
		categoryIds = [],
		accountIds = [],
	} = filters;

	useEffect(() => {
		if (!isOpen) {
			return;
		}

		const handleOutsideClick = (event) => {
			if (rootRef.current && !rootRef.current.contains(event.target)) {
				onClose?.();
			}
		};
		const handleEscape = (event) => {
			if (event.key === 'Escape') {
				onClose?.();
			}
		};

		document.addEventListener('mousedown', handleOutsideClick);
		document.addEventListener('keydown', handleEscape);

		return () => {
			document.removeEventListener('mousedown', handleOutsideClick);
			document.removeEventListener('keydown', handleEscape);
		};
	}, [isOpen, onClose]);

	return (
		<div className={className} ref={rootRef}>
			<TransactionsFilterButton
				type="button"
				onClick={onToggle}
				aria-expanded={isOpen}
				aria-haspopup="dialog"
			>
				Фильтры
				<Icon id="fa-list-ul" size="18px" margin="0 0 0 8px" />
			</TransactionsFilterButton>

			{isOpen && (
				<div className="filters-popover">
					<div className="filters-section">
						<div className="filters-section-title">Дата</div>
						<div className="date-filter">
							<label className="date-filter-field">
								<span>От</span>
								<input
									type="date"
									value={dateFrom}
									max={dateTo || undefined}
									onChange={({ target }) =>
										onDateChange?.('dateFrom', target.value)
									}
								/>
							</label>

							<label className="date-filter-field">
								<span>До</span>
								<input
									type="date"
									value={dateTo}
									min={dateFrom || undefined}
									onChange={({ target }) =>
										onDateChange?.('dateTo', target.value)
									}
								/>
							</label>
						</div>
					</div>

					<CheckboxFilterSection
						title="Категории"
						options={categoryOptions}
						selectedIds={categoryIds}
						emptyText="Нет категорий"
						onToggle={onToggleCategory}
					/>

					<CheckboxFilterSection
						title="Счета"
						options={accountOptions}
						selectedIds={accountIds}
						emptyText="Нет счетов"
						onToggle={onToggleAccount}
					/>

					<div className="filters-actions">
						<button
							type="button"
							className="filters-action secondary"
							onClick={onReset}
						>
							Сбросить
						</button>

						<button
							type="button"
							className="filters-action primary"
							onClick={onClose}
						>
							Закрыть
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export const TransactionsFilters = styled(TransactionsFiltersContainer)`
	position: relative;

	& .filters-popover {
		position: absolute;
		right: 0;
		top: calc(100% + 8px);
		z-index: 10;
		width: min(360px, calc(100vw - 80px));
		padding: 16px;
		background-color: #fff;
		border: 1px solid #d1d5db;
		border-radius: 10px;
		box-shadow: 0 12px 30px rgba(15, 23, 42, 0.15);
	}

	& .filters-section + .filters-section {
		margin-top: 14px;
	}

	& .filters-section-title {
		margin-bottom: 8px;
		font-size: 13px;
		font-weight: 600;
		color: #111827;
	}

	& .date-filter {
		display: flex;
		gap: 10px;
	}

	& .date-filter-field {
		display: flex;
		flex-direction: column;
		flex: 1 1 0;
		min-width: 0;
		gap: 6px;
		font-size: 12px;
		color: #6b7280;
	}

	& .date-filter-field input {
		height: 34px;
		padding: 0 8px;
		font-size: 13px;
		color: #111827;
		border: 1px solid #d1d5db;
		border-radius: 6px;
	}

	& .date-filter-field input:focus {
		outline: none;
		border-color: #2563eb;
		box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.18);
	}

	& .filter-options {
		display: flex;
		flex-direction: column;
		gap: 6px;
		max-height: 130px;
		padding-right: 4px;
		overflow-y: auto;
	}

	& .filter-option {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 13px;
		color: #374151;
	}

	& .filter-option input {
		margin: 0;
	}

	& .filter-options-empty {
		font-size: 12px;
		color: #9ca3af;
	}

	& .filters-actions {
		display: flex;
		justify-content: flex-end;
		gap: 8px;
		margin-top: 16px;
	}

	& .filters-action {
		height: 34px;
		padding: 0 12px;
		font-size: 13px;
		line-height: 1;
		border-radius: 6px;
		border: 1px solid transparent;
		cursor: pointer;
		transition: background-color 0.15s ease;
	}

	& .filters-action.secondary {
		color: #4b5563;
		background-color: #fff;
		border-color: #d1d5db;
	}

	& .filters-action.secondary:not(:disabled):hover {
		background-color: #f9fafb;
	}

	& .filters-action.secondary:disabled {
		color: #9ca3af;
		cursor: not-allowed;
	}

	& .filters-action.primary {
		color: #fff;
		background-color: #2563eb;
	}

	& .filters-action.primary:not(:disabled):hover {
		background-color: #1d4ed8;
	}
`;
