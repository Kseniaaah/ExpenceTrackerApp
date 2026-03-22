import { useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles } from '../../components';
import { saveAccount } from '../../bff/operations';
import { normalizeAmountInput } from '../../bff/transformers';
import { selectUserId } from '../../selectors';
import { AccountForm } from '../accounts/components';
import {
	buildCreateAccountPayload,
	getInitialAccountFormState,
	validateAccountValues,
} from '../accounts/helpers';

const AccountCreateContainer = ({ className }) => {
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const [form, setForm] = useState(getInitialAccountFormState);
	const [submitError, setSubmitError] = useState('');

	const navigateToAccounts = () => navigate('/accounts');

	const handleChange = (fieldName, value) => {
		setSubmitError('');

		setForm((currentForm) => {
			const nextValue =
				fieldName === 'balance' ? normalizeAmountInput(value) : value;
			const values = { ...currentForm.values, [fieldName]: nextValue };
			const { errors, isValid } = validateAccountValues(values);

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

		const { errors, isValid } = validateAccountValues(form.values);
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
			const payload = buildCreateAccountPayload({
				values: form.values,
				userId,
			});

			await saveAccount({
				accountId: null,
				payload,
			});

			navigateToAccounts();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось сохранить счет');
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

			<AccountForm
				form={form}
				onChange={handleChange}
				onSubmit={handleSubmit}
			/>
		</div>
	);
};

export const AccountCreate = styled(AccountCreateContainer)`
	${formPageStyles}
`;
