import { FormError, Input, Label } from '../../../../components';
import {
	ACCOUNT_TYPE_OPTIONS,
	DEFAULT_ACCOUNT_FORM_TEXTS,
	EMPTY_ACCOUNT_VALUES,
	FORM_MODE,
} from '../../../../constants';
import styled from 'styled-components';
import { AccountFormActions } from './account-form-actions';

const AccountFormContainer = ({
	className,
	mode = FORM_MODE.CREATE,
	form = {},
	onSubmit = () => {},
	onDelete,
	onChange = () => {},
}) => {
	const {
		values = EMPTY_ACCOUNT_VALUES,
		errors = {},
		isValid = true,
		isSubmitting = false,
	} = form;

	const { name, type, balance } = {
		...EMPTY_ACCOUNT_VALUES,
		...values,
	};

	const isEditMode = mode === FORM_MODE.EDIT;
	const showDelete = isEditMode && typeof onDelete === 'function';
	const heading = isEditMode
		? DEFAULT_ACCOUNT_FORM_TEXTS.editTitle
		: DEFAULT_ACCOUNT_FORM_TEXTS.createTitle;
	const headingDescription = isEditMode
		? DEFAULT_ACCOUNT_FORM_TEXTS.editSubtitle
		: DEFAULT_ACCOUNT_FORM_TEXTS.createSubtitle;

	const nameError = errors.name;
	const typeError = errors.type;
	const balanceError = errors.balance;

	return (
		<div className={className}>
			<form noValidate onSubmit={onSubmit}>
				<h2>{heading}</h2>
				<p className="subtitle">{headingDescription}</p>

				<Label htmlFor="account-name">
					{DEFAULT_ACCOUNT_FORM_TEXTS.nameLabel}
				</Label>
				<Input
					id="account-name"
					type="text"
					autoComplete="off"
					value={name}
					onChange={({ target }) => onChange('name', target.value)}
					aria-invalid={Boolean(nameError)}
				/>
				{nameError && <FormError>{nameError}</FormError>}

				<Label htmlFor="account-type">
					{DEFAULT_ACCOUNT_FORM_TEXTS.typeLabel}
				</Label>
				<Input
					as="select"
					id="account-type"
					className="field-select"
					value={type ?? ''}
					onChange={({ target }) => onChange('type', target.value)}
					aria-invalid={Boolean(typeError)}
				>
					<option value="">
						{DEFAULT_ACCOUNT_FORM_TEXTS.typePlaceholder}
					</option>
					{ACCOUNT_TYPE_OPTIONS.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</Input>
				{typeError && <FormError>{typeError}</FormError>}

				{!isEditMode && (
					<>
						<Label htmlFor="account-balance">
							{DEFAULT_ACCOUNT_FORM_TEXTS.initialBalanceLabel}
						</Label>
						<Input
							id="account-balance"
							type="text"
							inputMode="decimal"
							autoComplete="off"
							value={balance}
							onChange={({ target }) => onChange('balance', target.value)}
							aria-invalid={Boolean(balanceError)}
						/>
						{balanceError && <FormError>{balanceError}</FormError>}
					</>
				)}

				<AccountFormActions
					showDelete={showDelete}
					isSubmitting={isSubmitting}
					isValid={isValid}
					onDelete={onDelete}
				/>
			</form>
		</div>
	);
};

export const AccountForm = styled(AccountFormContainer)`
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
		color: #6b7280;
		font-size: 12px;
	}

	& ${Label} {
		margin-top: 16px;
		margin-bottom: 6px;
	}

	& .field-select {
		padding: 0 12px;
		font-size: 16px;
		color: #111827;
	}
`;
