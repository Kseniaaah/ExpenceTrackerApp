import {
	FormActions,
	FormError,
	getBaseFormStyles,
	Input,
	Label,
} from '../../../../components';
import {
	ACCOUNT_TYPE_OPTIONS,
	DEFAULT_ACCOUNT_FORM_TEXTS,
	EMPTY_ACCOUNT_VALUES,
	FORM_MODE,
} from '../../../../constants';
import styled from 'styled-components';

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
		touchedFields = {},
		isSubmitted = false,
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
	const shouldShowFieldError = (fieldName) =>
		Boolean(errors[fieldName]) && (touchedFields[fieldName] || isSubmitted);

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
					aria-invalid={shouldShowFieldError('name')}
				/>
				{shouldShowFieldError('name') && <FormError>{nameError}</FormError>}

				<Label htmlFor="account-type">
					{DEFAULT_ACCOUNT_FORM_TEXTS.typeLabel}
				</Label>
				<Input
					as="select"
					id="account-type"
					className="field-select"
					value={type ?? ''}
					onChange={({ target }) => onChange('type', target.value)}
					aria-invalid={shouldShowFieldError('type')}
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
				{shouldShowFieldError('type') && <FormError>{typeError}</FormError>}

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
							aria-invalid={shouldShowFieldError('balance')}
						/>
						{shouldShowFieldError('balance') && (
							<FormError>{balanceError}</FormError>
						)}
					</>
				)}

				<FormActions
					showDelete={showDelete}
					isSubmitting={isSubmitting}
					isValid={isValid}
					disableWhenInvalid={false}
					onDelete={onDelete}
					submitLabel={DEFAULT_ACCOUNT_FORM_TEXTS.submitLabel}
					savingLabel={DEFAULT_ACCOUNT_FORM_TEXTS.savingLabel}
					deleteLabel={DEFAULT_ACCOUNT_FORM_TEXTS.deleteLabel}
				/>
			</form>
		</div>
	);
};

export const AccountForm = styled(AccountFormContainer)`
	${getBaseFormStyles(Label)}
`;
