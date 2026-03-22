import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles } from '../../components';
import { saveCategory } from '../../bff/operations';
import { selectUserId } from '../../selectors';
import { CategoryForm } from '../categories/components';
import {
	buildCreateCategoryPayload,
	getInitialCategoryFormState,
	validateCategoryValues,
} from '../categories/helpers';

const CategoryCreateContainer = ({ className }) => {
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const [form, setForm] = useState(getInitialCategoryFormState);
	const [submitError, setSubmitError] = useState('');

	const navigateToCategories = () => navigate('/categories');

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
			const payload = buildCreateCategoryPayload({
				values: form.values,
				userId,
			});

			await saveCategory({
				categoryId: null,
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

	if (!userId) {
		return <Navigate to="/" replace />;
	}

	return (
		<div className={className}>
			{submitError && <div className="submit-error">{submitError}</div>}

			<CategoryForm
				form={form}
				onChange={handleChange}
				onSubmit={handleSubmit}
			/>
		</div>
	);
};

export const CategoryCreate = styled(CategoryCreateContainer)`
	${formPageStyles}
`;
