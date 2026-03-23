import {
	FormActions,
	FormError,
	Input,
	Label,
} from '../../../../components';
import {
	DEFAULT_PROFILE_SETTINGS_TEXTS,
	EMPTY_PROFILE_SETTINGS_VALUES,
} from '../../../../constants';

export const ProfileDataForm = ({
	form = {},
	onChange = () => {},
	onSubmit = () => {},
	submitError = '',
	successMessage = '',
}) => {
	const {
		values = EMPTY_PROFILE_SETTINGS_VALUES,
		errors = {},
		isValid = false,
		isSubmitting = false,
	} = form;

	const { login, email } = {
		...EMPTY_PROFILE_SETTINGS_VALUES,
		...values,
	};

	return (
		<form className="settings-card" noValidate onSubmit={onSubmit}>
			<h2 className="card-title">{DEFAULT_PROFILE_SETTINGS_TEXTS.profileTitle}</h2>

			<Label htmlFor="profile-login">
				{DEFAULT_PROFILE_SETTINGS_TEXTS.loginLabel}
			</Label>
			<Input
				id="profile-login"
				type="text"
				autoComplete="username"
				value={login}
				onChange={({ target }) => onChange('login', target.value)}
				aria-invalid={Boolean(errors.login)}
			/>
			{errors.login && <FormError>{errors.login}</FormError>}

			<Label htmlFor="profile-email">
				{DEFAULT_PROFILE_SETTINGS_TEXTS.emailLabel}
			</Label>
			<Input
				id="profile-email"
				type="email"
				autoComplete="email"
				value={email}
				onChange={({ target }) => onChange('email', target.value)}
				aria-invalid={Boolean(errors.email)}
			/>
			{errors.email && <FormError>{errors.email}</FormError>}

			{submitError && <div className="submit-feedback error">{submitError}</div>}
			{successMessage && (
				<div className="submit-feedback success">{successMessage}</div>
			)}

			<FormActions
				isSubmitting={isSubmitting}
				isValid={isValid}
				submitLabel={DEFAULT_PROFILE_SETTINGS_TEXTS.profileSubmitLabel}
				savingLabel={DEFAULT_PROFILE_SETTINGS_TEXTS.savingLabel}
			/>
		</form>
	);
};
