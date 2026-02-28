import { FormError, Input, Label } from '../../../../components';
import {
	DEFAULT_TRANSACTION_FORM_TEXTS,
	EMPTY_TRANSACTION_VALUES,
	FORM_MODE,
} from '../../../../constants';
import styled from 'styled-components';
import { TransactionFormActions } from './transaction-form-actions';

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
		isValid = true,
		isSubmitting = false,
	} = form;

	const { categories = [], accounts = [] } = options;

	const { amount, categoryId, accountId, comment } = {
		...EMPTY_TRANSACTION_VALUES,
		...values,
	};

	const isEditMode = mode === FORM_MODE.EDIT;
	const showDelete = isEditMode && typeof onDelete === 'function';
	const heading = isEditMode
		? DEFAULT_TRANSACTION_FORM_TEXTS.editTitle
		: DEFAULT_TRANSACTION_FORM_TEXTS.createTitle;

	const headingDescription = isEditMode
		? DEFAULT_TRANSACTION_FORM_TEXTS.editSubtitle
		: DEFAULT_TRANSACTION_FORM_TEXTS.createSubtitle;

	const amountError = errors.amount;
	const categoryError = errors.categoryId;
	const accountError = errors.accountId;

	return (
		<div className={className}>
			<form noValidate onSubmit={onSubmit}>
				<h2>{heading}</h2>
				<p className="subtitle">{headingDescription}</p>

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
					aria-invalid={Boolean(amountError)}
				/>
				{amountError && <FormError>{amountError}</FormError>}

				<Label htmlFor="transaction-category">
					{DEFAULT_TRANSACTION_FORM_TEXTS.categoryLabel}
				</Label>
				<Input
					as="select"
					id="transaction-category"
					className="field-select"
					value={categoryId ?? ''}
					onChange={({ target }) => onChange('categoryId', target.value)}
					aria-invalid={Boolean(categoryError)}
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
				{categoryError && <FormError>{categoryError}</FormError>}

				<Label htmlFor="transaction-account">
					{DEFAULT_TRANSACTION_FORM_TEXTS.accountLabel}
				</Label>
				<Input
					as="select"
					id="transaction-account"
					className="field-select"
					value={accountId ?? ''}
					onChange={({ target }) => onChange('accountId', target.value)}
					aria-invalid={Boolean(accountError)}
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
				{accountError && <FormError>{accountError}</FormError>}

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

				<TransactionFormActions
					showDelete={showDelete}
					isSubmitting={isSubmitting}
					isValid={isValid}
					onDelete={onDelete}
				/>
			</form>
		</div>
	);
};

export const TransactionForm = styled(TransactionFormContainer)`
	display: flex;
	justify-content: center;
	width: 100%;

	& > form {
		width: 560px;
		padding: 24px;
		background-color: #fff;
		border-radius: 12px;
		box-shadow: 0 6px 18px rgba(17, 24, 39, 0.08);
	}

	& h2 {
		margin: 0;
		text-align: center;
		color: #111827;
		font-size: 20px;
		font-weight: 600;
	}

	& .subtitle {
		margin-top: 12px;
		text-align: center;
		color: #6B7280;
		font-size: 12px;
	}

	& ${Label} {
		margin-top: 16px;
		margin-bottom: 6px;
	}

	& .field-select,
	& .field-textarea {
		font-size: 16px;
		color: #111827;
	}

	& .field-select {
		padding: 0 12px;
	}

	& .field-textarea {
		height: auto;
		min-height: 96px;
		resize: vertical;
		padding: 10px 12px;
	}
`;
