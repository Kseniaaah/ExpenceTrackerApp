import {
	FormActions,
	FormError,
	Input,
	Label,
} from '../../../../components';
import {
	DEFAULT_PROFILE_SETTINGS_TEXTS,
	EMPTY_PASSWORD_SETTINGS_VALUES,
} from '../../../../constants';

export const PasswordForm = ({
	form = {},
	onChange = () => {},
	onSubmit = () => {},
	submitError = '',
	successMessage = '',
}) => {
	const {
		values = EMPTY_PASSWORD_SETTINGS_VALUES,
		errors = {},
		isValid = false,
		isSubmitting = false,
	} = form;

	const { currentPassword, newPassword, confirmPassword } = {
		...EMPTY_PASSWORD_SETTINGS_VALUES,
		...values,
	};

	return (
		<form className="settings-card" noValidate onSubmit={onSubmit}>
			<h2 className="card-title">{DEFAULT_PROFILE_SETTINGS_TEXTS.securityTitle}</h2>

			<Label htmlFor="current-password">
				{DEFAULT_PROFILE_SETTINGS_TEXTS.currentPasswordLabel}
			</Label>
			<Input
				id="current-password"
				type="password"
				autoComplete="current-password"
				value={currentPassword}
				onChange={({ target }) => onChange('currentPassword', target.value)}
				aria-invalid={Boolean(errors.currentPassword)}
			/>
			{errors.currentPassword && <FormError>{errors.currentPassword}</FormError>}

			<Label htmlFor="new-password">
				{DEFAULT_PROFILE_SETTINGS_TEXTS.newPasswordLabel}
			</Label>
			<Input
				id="new-password"
				type="password"
				autoComplete="new-password"
				value={newPassword}
				onChange={({ target }) => onChange('newPassword', target.value)}
				aria-invalid={Boolean(errors.newPassword)}
			/>
			{errors.newPassword && <FormError>{errors.newPassword}</FormError>}

			<Label htmlFor="confirm-password">
				{DEFAULT_PROFILE_SETTINGS_TEXTS.confirmPasswordLabel}
			</Label>
			<Input
				id="confirm-password"
				type="password"
				autoComplete="new-password"
				value={confirmPassword}
				onChange={({ target }) => onChange('confirmPassword', target.value)}
				aria-invalid={Boolean(errors.confirmPassword)}
			/>
			{errors.confirmPassword && <FormError>{errors.confirmPassword}</FormError>}

			{submitError && <div className="submit-feedback error">{submitError}</div>}
			{successMessage && (
				<div className="submit-feedback success">{successMessage}</div>
			)}

			<FormActions
				isSubmitting={isSubmitting}
				isValid={isValid}
				submitLabel={DEFAULT_PROFILE_SETTINGS_TEXTS.securitySubmitLabel}
				savingLabel={DEFAULT_PROFILE_SETTINGS_TEXTS.savingLabel}
			/>
		</form>
	);
};
