import styled from 'styled-components';

const PaginationContainer = ({
	className,
	page = 1,
	lastPage = 1,
	items = [],
	setPage = () => {},
}) => {
	if (lastPage <= 1) {
		return null;
	}

	return (
		<div className={className}>
			<button
				type="button"
				className="btn nav-btn"
				onClick={() => setPage(page - 1)}
				disabled={page === 1}
			>
				{'<'}
			</button>

			{items.map((item) =>
				item.type === 'dots' ? (
					<span key={item.key} className="dots">
						...
					</span>
				) : item.value === page ? (
					<span key={item.key} className="btn page-btn active">
						{item.value}
					</span>
				) : (
					<button
						key={item.key}
						type="button"
						className="btn page-btn"
						onClick={() => setPage(item.value)}
					>
						{item.value}
					</button>
				),
			)}

			<button
				type="button"
				className="btn nav-btn"
				onClick={() => setPage(page + 1)}
				disabled={page === lastPage}
			>
				{'>'}
			</button>
		</div>
	);
};

export const Pagination = styled(PaginationContainer)`
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 12px;
	margin-top: 32px;

	& .btn {
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 32px;
		height: 32px;
		padding: 0 6px;
		border: 1px solid #d1d5db;
		border-radius: 8px;
		background-color: #fff;
		color: #6b7280;
		font-size: 14px;
		cursor: pointer;
	}

	& .btn:hover {
		background-color: #f3f4f6;
	}

	& .page-btn.active,
	& .page-btn.active:hover {
		color: #fff;
		background-color: #2563eb;
		border-color: #2563eb;
		cursor: default;
	}

	& .nav-btn:disabled,
	& .nav-btn:disabled:hover {
		color: #9ca3af;
		background-color: #f9fafb;
		cursor: default;
	}

	& .dots {
		min-width: 20px;
		text-align: center;
		color: #9ca3af;
		font-size: 11px;
	}
`;
