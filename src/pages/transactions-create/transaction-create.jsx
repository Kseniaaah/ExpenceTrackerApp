import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles, Loader } from '../../components';
import { loadTransactionEditCreateData, saveTransaction } from '../../bff/operations';
import { normalizeAmountInput } from '../../bff/transformers';
import { selectUserId } from '../../selectors';
import { TransactionForm } from '../transactions/components';
import {
	getInitialTransactionFormState,
	validateTransactionValues,
} from '../transactions/helpers';
import { buildCreateTransactionPayload } from './helpers/transaction-create.helpers';

const TransactionCreateContainer = ({ className }) => {
	const location = useLocation();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const fromPage = location.state?.fromPage;

	const [form, setForm] = useState(getInitialTransactionFormState);
	const [options, setOptions] = useState({ categories: [], accounts: [] });
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState('');
	const [submitError, setSubmitError] = useState('');

	const navigateToTransactions = () => {
		if (fromPage) {
			navigate('/transactions', { state: { restorePage: fromPage } });
			return;
		}

		navigate('/transactions');
	};

	useEffect(() => {
		if (!userId) {
			return;
		}

		const loadFormData = async () => {
			setIsLoading(true);
			setLoadError('');
			setSubmitError('');
			try {
				const { accounts, categories } = await loadTransactionEditCreateData({
					userId,
					transactionId: null,
				});

				const values = getInitialTransactionFormState().values;
				const { isValid } = validateTransactionValues(values);

				setOptions({ accounts, categories });
				setForm({
					values,
					errors: {},
					touchedFields: {},
					isSubmitted: false,
					isValid,
					isSubmitting: false,
				});
			} catch (error) {
				setLoadError(error.message || 'Не удалось загрузить данные операции');
			} finally {
				setIsLoading(false);
			}
		};

		loadFormData();
	}, [userId]);

	const handleChange = (fieldName, value) => {
		setSubmitError('');

		setForm((currentForm) => {
			const nextValue =
				fieldName === 'amount' ? normalizeAmountInput(value) : value;
			const values = { ...currentForm.values, [fieldName]: nextValue };
			const { errors, isValid } = validateTransactionValues(values);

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

		const { errors, isValid } = validateTransactionValues(form.values);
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
			const payload = buildCreateTransactionPayload({
				values: form.values,
				categories: options.categories,
				userId,
			});

			await saveTransaction({
				transactionId: null,
				payload,
			});

			navigateToTransactions();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось сохранить операцию');
			setForm((currentForm) => ({
				...currentForm,
				isSubmitting: false,
			}));
		}
	};

	if (!userId) {
		return <Navigate to="/" replace />;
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

			<TransactionForm
				form={form}
				options={options}
				onChange={handleChange}
				onSubmit={handleSubmit}
			/>
		</div>
	);
};

export const TransactionCreate = styled(TransactionCreateContainer)`
	${formPageStyles}
`;
