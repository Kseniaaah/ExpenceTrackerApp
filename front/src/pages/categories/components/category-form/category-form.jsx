import {
	FormActions,
	FormError,
	getBaseFormStyles,
	Input,
	Label,
} from '../../../../components';
import {
	CATEGORY_TYPE_OPTIONS,
	DEFAULT_CATEGORY_FORM_TEXTS,
	EMPTY_CATEGORY_VALUES,
	FORM_MODE,
} from '../../../../constants';
import styled from 'styled-components';

const CategoryFormContainer = ({
	className,
	mode = FORM_MODE.CREATE,
	form = {},
	onSubmit = () => {},
	onDelete,
	onChange = () => {},
}) => {
	const {
		values = EMPTY_CATEGORY_VALUES,
		errors = {},
		touchedFields = {},
		isSubmitted = false,
		isValid = true,
		isSubmitting = false,
	} = form;

	const { name, type } = {
		...EMPTY_CATEGORY_VALUES,
		...values,
	};

	const isEditMode = mode === FORM_MODE.EDIT;
	const showDelete = isEditMode && typeof onDelete === 'function';
	const heading = isEditMode
		? DEFAULT_CATEGORY_FORM_TEXTS.editTitle
		: DEFAULT_CATEGORY_FORM_TEXTS.createTitle;
	const headingDescription = isEditMode
		? DEFAULT_CATEGORY_FORM_TEXTS.editSubtitle
		: DEFAULT_CATEGORY_FORM_TEXTS.createSubtitle;

	const nameError = errors.name;
	const typeError = errors.type;
	const shouldShowFieldError = (fieldName) =>
		Boolean(errors[fieldName]) && (touchedFields[fieldName] || isSubmitted);

	return (
		<div className={className}>
			<form noValidate onSubmit={onSubmit}>
				<h2>{heading}</h2>
				<p className="subtitle">{headingDescription}</p>

				<Label htmlFor="category-name">
					{DEFAULT_CATEGORY_FORM_TEXTS.nameLabel}
				</Label>
				<Input
					id="category-name"
					type="text"
					autoComplete="off"
					value={name}
					onChange={({ target }) => onChange('name', target.value)}
					aria-invalid={shouldShowFieldError('name')}
				/>
				{shouldShowFieldError('name') && <FormError>{nameError}</FormError>}

				<Label>{DEFAULT_CATEGORY_FORM_TEXTS.typeLabel}</Label>
				<div
					className="type-toggle"
					role="radiogroup"
					aria-label={DEFAULT_CATEGORY_FORM_TEXTS.typeLabel}
					aria-invalid={shouldShowFieldError('type')}
				>
					{CATEGORY_TYPE_OPTIONS.map((option) => {
						const isSelected = type === option.value;

						return (
							<button
								key={option.value}
								type="button"
								className="type-option"
								data-selected={isSelected}
								role="radio"
								aria-checked={isSelected}
								onClick={() => onChange('type', option.value)}
							>
								{option.label}
							</button>
						);
					})}
				</div>
				{shouldShowFieldError('type') && <FormError>{typeError}</FormError>}

				<FormActions
					showDelete={showDelete}
					isSubmitting={isSubmitting}
					isValid={isValid}
					disableWhenInvalid={false}
					onDelete={onDelete}
					submitLabel={DEFAULT_CATEGORY_FORM_TEXTS.submitLabel}
					savingLabel={DEFAULT_CATEGORY_FORM_TEXTS.savingLabel}
					deleteLabel={DEFAULT_CATEGORY_FORM_TEXTS.deleteLabel}
				/>
			</form>
		</div>
	);
};

export const CategoryForm = styled(CategoryFormContainer)`
	${getBaseFormStyles(Label)}

	& .type-toggle {
		display: flex;
		height: 40px;
		padding: 4px;
		border-radius: 10px;
		background: #f3f4f6;
	}

	& .type-option {
		display: flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		height: 32px;
		padding: 0 18px;
		border: none;
		border-radius: 8px;
		background: transparent;
		color: #6b7280;
		font-size: 14px;
		font-weight: 600;
		line-height: 1.2;
		cursor: pointer;
		transition: background-color 0.2s ease, color 0.2s ease;
	}

	& .type-option:hover {
		color: #374151;
	}

	& .type-option[data-selected='true'] {
		background: #fff;
		color: #111827;
		border: 1px solid #d1d5db;
		box-shadow: 0 1px 2px rgba(17, 24, 39, 0.06);
	}
`;
