import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles, Loader } from '../../components';
import {
	deleteCategory,
	loadCategoryEditCreateData,
	saveCategory,
} from '../../bff/operations';
import { FORM_MODE } from '../../constants';
import { selectUserId } from '../../selectors';
import { CategoryForm } from '../categories/components';
import {
	buildEditCategoryPayload,
	getInitialCategoryFormState,
	mapCategoryToValues,
	validateCategoryValues,
} from '../categories/helpers';

const CategoryEditContainer = ({ className }) => {
	const { id } = useParams();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const [form, setForm] = useState(getInitialCategoryFormState);
	const [currentCategory, setCurrentCategory] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState('');
	const [submitError, setSubmitError] = useState('');

	const navigateToCategories = () => navigate('/categories');

	useEffect(() => {
		if (!userId || !id) {
			return;
		}

		const loadFormData = async () => {
			setIsLoading(true);
			setLoadError('');
			setSubmitError('');
			try {
				const { category } = await loadCategoryEditCreateData({ categoryId: id });

				if (!category) {
					throw new Error('Категория не найдена');
				}

				const values = mapCategoryToValues(category);
				const { isValid } = validateCategoryValues(values);

				setCurrentCategory(category);
				setForm({
					values,
					errors: {},
					touchedFields: {},
					isSubmitted: false,
					isValid,
					isSubmitting: false,
				});
			} catch (error) {
				setLoadError(error.message || 'Не удалось загрузить данные категории');
			} finally {
				setIsLoading(false);
			}
		};

		loadFormData();
	}, [id, userId]);

	const handleChange = (fieldName, value) => {
		setSubmitError('');

		setForm((currentForm) => {
			const values = { ...currentForm.values, [fieldName]: value };
			const { errors, isValid } = validateCategoryValues(values);

			return {
				...currentForm,
				values,
				errors,
				touchedFields: {
					...currentForm.touchedFields,
					[fieldName]: true,
				},
				isValid,
			};
		});
	};

	const handleSubmit = async (event) => {
		event.preventDefault();
		setSubmitError('');
		if (!id) {
			return;
		}

		const { errors, isValid } = validateCategoryValues(form.values);
		if (!isValid) {
			setForm((currentForm) => ({
				...currentForm,
				errors,
				isSubmitted: true,
				isValid: false,
			}));
			return;
		}

		setForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
			errors: {},
			isSubmitted: true,
			isValid: true,
		}));

		try {
			const payload = buildEditCategoryPayload({
				values: form.values,
				userId,
				currentCategory,
			});

			await saveCategory({
				categoryId: id,
				payload,
			});

			navigateToCategories();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось сохранить категорию');
			setForm((currentForm) => ({
				...currentForm,
				isSubmitting: false,
			}));
		}
	};

	const handleDelete = async () => {
		if (!id) {
			return;
		}

		if (!window.confirm('Удалить категорию?')) {
			return;
		}

		setSubmitError('');
		setForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
		}));

		try {
			await deleteCategory({ categoryId: id, userId });
			navigateToCategories();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось удалить категорию');
			setForm((currentForm) => ({
				...currentForm,
				isSubmitting: false,
			}));
		}
	};

	if (!userId) {
		return <Navigate to="/" replace />;
	}

	if (!id) {
		return <Navigate to="/categories" replace />;
	}

	if (isLoading) {
		return (
			<div className={className}>
				<Loader className="state-message" />
			</div>
		);
	}

	if (loadError) {
		return (
			<div className={className}>
				<div className="state-message error">{loadError}</div>
			</div>
		);
	}

	return (
		<div className={className}>
			{submitError && <div className="submit-error">{submitError}</div>}

			<CategoryForm
				mode={FORM_MODE.EDIT}
				form={form}
				onChange={handleChange}
				onSubmit={handleSubmit}
				onDelete={handleDelete}
			/>
		</div>
	);
};

export const CategoryEdit = styled(CategoryEditContainer)`
	${formPageStyles}
`;
