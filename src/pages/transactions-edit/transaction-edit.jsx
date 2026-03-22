import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles, Loader } from '../../components';
import {
	deleteTransactionAndLoad,
	loadTransactionEditCreateData,
	saveTransaction,
} from '../../bff/operations';
import { normalizeAmountInput } from '../../bff/transformers';
import { FORM_MODE } from '../../constants';
import { selectUserId } from '../../selectors';
import { TransactionForm } from '../transactions/components';
import {
	getInitialTransactionFormState,
	validateTransactionValues,
} from '../transactions/helpers';
import {
	buildEditTransactionPayload,
	mapTransactionToValues,
} from './helpers/transaction-edit.helpers';

const TransactionEditContainer = ({ className }) => {
	const { id } = useParams();
	const location = useLocation();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const fromPage = location.state?.fromPage;

	const [form, setForm] = useState(getInitialTransactionFormState);
	const [options, setOptions] = useState({ categories: [], accounts: [] });
	const [currentTransaction, setCurrentTransaction] = useState(null);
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
		if (!userId || !id) {
			return;
		}

		const loadFormData = async () => {
			setIsLoading(true);
			setLoadError('');
			setSubmitError('');
			try {
				const { accounts, categories, transaction } =
					await loadTransactionEditCreateData({
						userId,
						transactionId: id,
					});

				if (!transaction) {
					throw new Error('Операция не найдена');
				}

				const values = mapTransactionToValues(transaction);
				const { isValid } = validateTransactionValues(values);

				setOptions({ accounts, categories });
				setCurrentTransaction(transaction);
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
	}, [id, userId]);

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
		if (!id) {
			return;
		}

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
			const payload = buildEditTransactionPayload({
				values: form.values,
				categories: options.categories,
				userId,
				currentTransaction,
			});

			await saveTransaction({
				transactionId: id,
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

	const handleDelete = async () => {
		if (!id) {
			return;
		}

		if (!window.confirm('Удалить операцию?')) {
			return;
		}

		setSubmitError('');
		setForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
		}));

		try {
			await deleteTransactionAndLoad({
				transactionId: id,
				userId,
			});
			navigateToTransactions();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось удалить операцию');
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
		return <Navigate to="/transactions" replace />;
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
				mode={FORM_MODE.EDIT}
				form={form}
				options={options}
				onChange={handleChange}
				onSubmit={handleSubmit}
				onDelete={handleDelete}
			/>
		</div>
	);
};

export const TransactionEdit = styled(TransactionEditContainer)`
	${formPageStyles}
`;
