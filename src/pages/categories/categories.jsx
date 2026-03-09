import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchCategories, removeCategoryAsync } from '../../actions';
import {
	EmptyState,
	Icon,
	PageHeading,
	PageHeaderAddButton,
} from '../../components';
import {
	selectCategories,
	selectCategoriesError,
	selectCategoriesLoading,
	selectUserId,
} from '../../selectors';
import { Category } from './components';
import styled from 'styled-components';

const CategoriesContainer = ({ className }) => {
	const dispatch = useDispatch();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);

	const categories = useSelector(selectCategories);
	const loading = useSelector(selectCategoriesLoading);
	const error = useSelector(selectCategoriesError);

	const expenseCategories = categories.filter(
		(category) => category.type === 'expense',
	);
	const incomeCategories = categories.filter(
		(category) => category.type === 'income',
	);

	useEffect(() => {
		if (!userId) {
			return;
		}

		dispatch(fetchCategories(userId));
	}, [dispatch, userId]);

	const handleDeleteCategory = async (categoryId) => {
		if (!window.confirm('Удалить категорию?')) return;

		try {
			await dispatch(removeCategoryAsync(userId, categoryId));
		} catch (deleteError) {
			window.alert(deleteError.message || 'Не удалось удалить категорию');
		}
	};

	if (loading) return <div>Загрузка...</div>;
	if (error) return <div>{error}</div>;

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>Категории</PageHeading>

				<div className="btns-container">
					<PageHeaderAddButton onClick={() => navigate('/categories/new')}>
						Добавить категорию
						<Icon id="fa-plus-square-o" size="21px" margin="0 0 0 8px" />
					</PageHeaderAddButton>
				</div>
			</div>

			<div className="categories-types">
				<div className="category-column">
					<h3 className="column-title">Расходы</h3>

					{expenseCategories.length === 0 ? (
						<EmptyState
							title="Пока нет категорий расходов"
							subtitle="Нажмите +, чтобы добавить категорию"
						/>
					) : (
						expenseCategories.map((category) => (
							<Category
								key={category.id}
								{...category}
								onEdit={() => navigate(`/categories/${category.id}/edit`)}
								onDelete={() => handleDeleteCategory(category.id)}
							/>
						))
					)}
				</div>

				<div className="category-column">
					<h3 className="column-title">Доходы</h3>

					{incomeCategories.length === 0 ? (
						<EmptyState
							title="Пока нет категорий доходов"
							subtitle="Нажмите +, чтобы добавить категорию"
						/>
					) : (
						incomeCategories.map((category) => (
							<Category
								key={category.id}
								{...category}
								onEdit={() => navigate(`/categories/${category.id}/edit`)}
								onDelete={() => handleDeleteCategory(category.id)}
							/>
						))
					)}
				</div>
			</div>
		</div>
	);
};

export const Categories = styled(CategoriesContainer)`
	display: flex;
	flex-direction: column;
	padding: 0 32px;

	& .page-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	& .page-header h3 {
		margin: 0;
	}

	& .btns-container {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	& .categories-types {
		display: flex;
		gap: 32px;
		margin-top: 25px;
		align-items: start;
	}

	& .category-column {
		display: flex;
		flex-direction: column;
		flex: 1 1 0;
	}

	& .column-title {
		margin: 0;
		font-size: 18px;
		font-weight: 600;
		color: #111827;
		text-align: center;
	}

	& ${EmptyState} {
		margin-top: 15px;
	}

	@media (max-width: 960px) {
		& .categories-types {
			flex-direction: column;
		}
	}
`;
