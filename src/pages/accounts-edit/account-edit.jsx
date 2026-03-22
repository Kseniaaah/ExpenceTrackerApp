import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { formPageStyles, Loader } from '../../components';
import {
	deleteAccount,
	loadAccountEditCreateData,
	saveAccount,
} from '../../bff/operations';
import { FORM_MODE } from '../../constants';
import { selectUserId } from '../../selectors';
import { AccountForm } from '../accounts/components';
import {
	buildEditAccountPayload,
	getInitialAccountFormState,
	mapAccountToValues,
	validateAccountValues,
} from '../accounts/helpers';

const AccountEditContainer = ({ className }) => {
	const { id } = useParams();
	const navigate = useNavigate();
	const userId = useSelector(selectUserId);
	const [form, setForm] = useState(getInitialAccountFormState);
	const [currentAccount, setCurrentAccount] = useState(null);
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState('');
	const [submitError, setSubmitError] = useState('');

	const navigateToAccounts = () => navigate('/accounts');

	useEffect(() => {
		if (!userId || !id) {
			return;
		}

		const loadFormData = async () => {
			setIsLoading(true);
			setLoadError('');
			setSubmitError('');
			try {
				const { account } = await loadAccountEditCreateData({ accountId: id });

				if (!account) {
					throw new Error('Счет не найден');
				}

				const values = mapAccountToValues(account);
				const { isValid } = validateAccountValues(values, { isEditMode: true });

				setCurrentAccount(account);
				setForm({
					values,
					errors: {},
					touchedFields: {},
					isSubmitted: false,
					isValid,
					isSubmitting: false,
				});
			} catch (error) {
				setLoadError(error.message || 'Не удалось загрузить данные счета');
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
			const { errors, isValid } = validateAccountValues(values, {
				isEditMode: true,
			});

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

		const { errors, isValid } = validateAccountValues(form.values, {
			isEditMode: true,
		});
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
			const payload = buildEditAccountPayload({
				values: form.values,
				userId,
				currentAccount,
			});

			await saveAccount({
				accountId: id,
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

	const handleDelete = async () => {
		if (!id) {
			return;
		}

		if (!window.confirm('Удалить счет?')) {
			return;
		}

		setSubmitError('');
		setForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
		}));

		try {
			await deleteAccount(id);
			navigateToAccounts();
		} catch (error) {
			setSubmitError(error.message || 'Не удалось удалить счет');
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
		return <Navigate to="/accounts" replace />;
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

			<AccountForm
				mode={FORM_MODE.EDIT}
				form={form}
				onChange={handleChange}
				onSubmit={handleSubmit}
				onDelete={handleDelete}
			/>
		</div>
	);
};

export const AccountEdit = styled(AccountEditContainer)`
	${formPageStyles}
`;
