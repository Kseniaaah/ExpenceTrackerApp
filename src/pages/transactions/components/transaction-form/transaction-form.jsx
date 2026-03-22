import {
	EmptyState,
	FormActions,
	FormError,
	getBaseFormStyles,
	Input,
	Label,
} from '../../../../components';
import {
	DEFAULT_TRANSACTION_FORM_TEXTS,
	EMPTY_TRANSACTION_VALUES,
	FORM_MODE,
} from '../../../../constants';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const EmptyStateLink = styled(Link)`
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-width: 220px;
	height: 40px;
	padding: 0 16px;
	font-size: 14px;
	font-weight: 500;
	color: #fff;
	background-color: #2563eb;
	border-radius: 10px;
	text-decoration: none;

	&:hover {
		background-color: #1d4ed8;
	}
`;

const TransactionFormContainer = ({
	className,
	mode = FORM_MODE.CREATE,
	form = {},
	options = {},
	onSubmit = () => {},
	onDelete,
	onChange = () => {},
}) => {
	const {
		values = EMPTY_TRANSACTION_VALUES,
		errors = {},
		touchedFields = {},
		isSubmitted = false,
		isValid = true,
		isSubmitting = false,
	} = form;

	const { categories = [], accounts = [] } = options;

	const { amount, date, categoryId, accountId, comment } = {
		...EMPTY_TRANSACTION_VALUES,
		...values,
	};

	const isEditMode = mode === FORM_MODE.EDIT;
	const showDelete = isEditMode && typeof onDelete === 'function';
	const hasCategories = categories.length > 0;
	const hasAccounts = accounts.length > 0;
	const hasRequiredOptions = hasCategories && hasAccounts;
	const heading = isEditMode
		? DEFAULT_TRANSACTION_FORM_TEXTS.editTitle
		: DEFAULT_TRANSACTION_FORM_TEXTS.createTitle;
	const headingDescription = isEditMode
		? DEFAULT_TRANSACTION_FORM_TEXTS.editSubtitle
		: DEFAULT_TRANSACTION_FORM_TEXTS.createSubtitle;

	const amountError = errors.amount;
	const dateError = errors.date;
	const categoryError = errors.categoryId;
	const accountError = errors.accountId;
	const shouldShowFieldError = (fieldName) =>
		Boolean(errors[fieldName]) && (touchedFields[fieldName] || isSubmitted);

	const emptyStateTitle =
		!hasCategories && !hasAccounts
			? 'Сначала заполните справочники'
			: !hasCategories
				? 'Сначала создайте категорию'
				: 'Сначала создайте счет';

	const emptyStateSubtitle =
		!hasCategories && !hasAccounts
			? 'Для добавления операции нужны и счет, и категория'
			: !hasCategories
				? 'Без категории нельзя сохранить операцию'
				: 'Без счета нельзя сохранить операцию';

	return (
		<div className={className}>
			<form noValidate onSubmit={onSubmit}>
				<h2>{heading}</h2>
				<p className="subtitle">{headingDescription}</p>

				{!hasRequiredOptions ? (
					<EmptyState
						title={emptyStateTitle}
						subtitle={emptyStateSubtitle}
					>
						{!hasAccounts && (
							<EmptyStateLink to="/accounts/new">
								Создать счет
							</EmptyStateLink>
						)}
						{!hasCategories && (
							<EmptyStateLink to="/categories/new">
								Создать категорию
							</EmptyStateLink>
						)}
					</EmptyState>
				) : (
					<>
						<Label htmlFor="transaction-amount">
							{DEFAULT_TRANSACTION_FORM_TEXTS.amountLabel}
						</Label>
						<Input
							id="transaction-amount"
							type="text"
							inputMode="decimal"
							autoComplete="off"
							value={amount}
							onChange={({ target }) => onChange('amount', target.value)}
							aria-invalid={shouldShowFieldError('amount')}
						/>
						{shouldShowFieldError('amount') && (
							<FormError>{amountError}</FormError>
						)}

						<Label htmlFor="transaction-date">
							{DEFAULT_TRANSACTION_FORM_TEXTS.dateLabel}
						</Label>
						<Input
							id="transaction-date"
							type="date"
							value={date}
							onChange={({ target }) => onChange('date', target.value)}
							aria-invalid={shouldShowFieldError('date')}
						/>
						{shouldShowFieldError('date') && <FormError>{dateError}</FormError>}

						<Label htmlFor="transaction-category">
							{DEFAULT_TRANSACTION_FORM_TEXTS.categoryLabel}
						</Label>
						<Input
							as="select"
							id="transaction-category"
							className="field-select"
							value={categoryId ?? ''}
							onChange={({ target }) => onChange('categoryId', target.value)}
							aria-invalid={shouldShowFieldError('categoryId')}
						>
							<option value="">
								{DEFAULT_TRANSACTION_FORM_TEXTS.categoryPlaceholder}
							</option>

							{categories.map((category) => (
								<option key={`category-${category.id}`} value={category.id}>
									{category.name}
								</option>
							))}
						</Input>
						{shouldShowFieldError('categoryId') && (
							<FormError>{categoryError}</FormError>
						)}

						<Label htmlFor="transaction-account">
							{DEFAULT_TRANSACTION_FORM_TEXTS.accountLabel}
						</Label>
						<Input
							as="select"
							id="transaction-account"
							className="field-select"
							value={accountId ?? ''}
							onChange={({ target }) => onChange('accountId', target.value)}
							aria-invalid={shouldShowFieldError('accountId')}
						>
							<option value="">
								{DEFAULT_TRANSACTION_FORM_TEXTS.accountPlaceholder}
							</option>

							{accounts.map((account) => (
								<option key={`account-${account.id}`} value={account.id}>
									{account.name}
								</option>
							))}
						</Input>
						{shouldShowFieldError('accountId') && (
							<FormError>{accountError}</FormError>
						)}

						<Label htmlFor="transaction-comment">
							{DEFAULT_TRANSACTION_FORM_TEXTS.commentLabel}
						</Label>
						<Input
							as="textarea"
							id="transaction-comment"
							className="field-textarea"
							rows={3}
							value={comment}
							onChange={({ target }) => onChange('comment', target.value)}
							placeholder={DEFAULT_TRANSACTION_FORM_TEXTS.commentPlaceholder}
						/>

						<FormActions
							showDelete={showDelete}
							isSubmitting={isSubmitting}
							isValid={isValid}
							disableWhenInvalid={false}
							onDelete={onDelete}
							submitLabel={DEFAULT_TRANSACTION_FORM_TEXTS.submitLabel}
							savingLabel={DEFAULT_TRANSACTION_FORM_TEXTS.savingLabel}
							deleteLabel={DEFAULT_TRANSACTION_FORM_TEXTS.deleteLabel}
						/>
					</>
				)}
			</form>
		</div>
	);
};

export const TransactionForm = styled(TransactionFormContainer)`
	${getBaseFormStyles(Label)}

	& ${EmptyState} {
		margin-top: 15px;
	}

	& .field-textarea {
		height: auto;
		min-height: 96px;
		resize: vertical;
		padding: 10px 12px;
		font-size: 16px;
		color: #111827;
	}
`;
