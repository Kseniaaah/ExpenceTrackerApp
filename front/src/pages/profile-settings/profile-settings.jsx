import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import styled from 'styled-components';
import {
	getUserByIdRequest,
	getUsersByEmailRequest,
	setUser,
	updateUserRequest,
} from '../../actions';
import {
	FormActions,
	Loader,
	PageHeading,
	stateMessageStyles,
	submitFeedbackStyles,
} from '../../components';
import { DEFAULT_PROFILE_SETTINGS_TEXTS } from '../../constants';
import {
	selectUserId,
	selectUserSession,
} from '../../selectors';
import { PasswordForm, ProfileDataForm } from './components';
import {
	buildPasswordSettingsPayload,
	buildProfileSettingsPayload,
	getInitialPasswordSettingsFormState,
	getInitialProfileSettingsFormState,
	mapUserToProfileSettingsValues,
	validatePasswordSettingsValues,
	validateProfileSettingsValues,
} from './helpers';

const ProfileSettingsContainer = ({ className }) => {
	const dispatch = useDispatch();
	const userId = useSelector(selectUserId);
	const session = useSelector(selectUserSession);

	const [currentUser, setCurrentUser] = useState(null);
	const [profileForm, setProfileForm] = useState(getInitialProfileSettingsFormState);
	const [passwordForm, setPasswordForm] = useState(getInitialPasswordSettingsFormState);
	const [isLoading, setIsLoading] = useState(true);
	const [loadError, setLoadError] = useState('');
	const [profileSubmitError, setProfileSubmitError] = useState('');
	const [passwordSubmitError, setPasswordSubmitError] = useState('');
	const [profileSuccessMessage, setProfileSuccessMessage] = useState('');
	const [passwordSuccessMessage, setPasswordSuccessMessage] = useState('');

	useEffect(() => {
		if (!userId) {
			return;
		}

		let isMounted = true;

		const loadProfileData = async () => {
			setIsLoading(true);
			setLoadError('');
			setProfileSubmitError('');
			setPasswordSubmitError('');
			setProfileSuccessMessage('');
			setPasswordSuccessMessage('');
			try {
				const user = await getUserByIdRequest(userId);

				if (!isMounted) {
					return;
				}

				if (!user) {
					throw new Error('Пользователь не найден');
				}

				const profileValues = mapUserToProfileSettingsValues(user);
				const { errors, isValid } = validateProfileSettingsValues(profileValues);

				setCurrentUser(user);
				setProfileForm({
					values: profileValues,
					errors,
					isValid,
					isSubmitting: false,
				});
				setPasswordForm(getInitialPasswordSettingsFormState());
			} catch (error) {
				if (isMounted) {
					setLoadError(error.message || 'Не удалось загрузить данные профиля');
				}
			} finally {
				if (isMounted) {
					setIsLoading(false);
				}
			}
		};

		loadProfileData();

		return () => {
			isMounted = false;
		};
	}, [userId]);

	const handleProfileChange = (fieldName, value) => {
		setProfileSubmitError('');
		setProfileSuccessMessage('');

		setProfileForm((currentForm) => {
			const values = { ...currentForm.values, [fieldName]: value };
			const { errors, isValid } = validateProfileSettingsValues(values);

			return {
				...currentForm,
				values,
				errors,
				isValid,
			};
		});
	};

	const handlePasswordChange = (fieldName, value) => {
		setPasswordSubmitError('');
		setPasswordSuccessMessage('');

		setPasswordForm((currentForm) => {
			const values = { ...currentForm.values, [fieldName]: value };
			const { errors, isValid } = validatePasswordSettingsValues(values);

			return {
				...currentForm,
				values,
				errors,
				isValid,
			};
		});
	};

	const handleProfileSubmit = async (event) => {
		event.preventDefault();
		setProfileSubmitError('');
		setProfileSuccessMessage('');

		if (!currentUser) {
			return;
		}

		const { errors, isValid } = validateProfileSettingsValues(profileForm.values);
		if (!isValid) {
			setProfileForm((currentForm) => ({
				...currentForm,
				errors,
				isValid: false,
			}));
			return;
		}

		setProfileForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
			errors: {},
			isValid: true,
		}));

		try {
			const profilePayload = buildProfileSettingsPayload(profileForm.values);
			const usersWithSameEmail = await getUsersByEmailRequest(profilePayload.email);
			const isEmailTaken = (Array.isArray(usersWithSameEmail)
				? usersWithSameEmail
				: []
			).some((user) => String(user.id) !== String(currentUser.id));

			if (isEmailTaken) {
				setProfileForm((currentForm) => ({
					...currentForm,
					isSubmitting: false,
					errors: {
						...currentForm.errors,
						email: 'Такой email уже зарегистрирован',
					},
					isValid: false,
				}));
				return;
			}

			const updatedUser = await updateUserRequest(currentUser.id, profilePayload);
			const nextValues = mapUserToProfileSettingsValues(updatedUser);
			const { errors: nextErrors, isValid: nextIsValid } =
				validateProfileSettingsValues(nextValues);

			setCurrentUser(updatedUser);
			setProfileForm({
				values: nextValues,
				errors: nextErrors,
				isValid: nextIsValid,
				isSubmitting: false,
			});
			setProfileSuccessMessage(
				DEFAULT_PROFILE_SETTINGS_TEXTS.profileSuccessMessage,
			);

			dispatch(
				setUser({
					id: updatedUser.id,
					login: updatedUser.login,
					email: updatedUser.email,
					session,
				}),
			);
		} catch (error) {
			setProfileSubmitError(error.message || 'Не удалось сохранить профиль');
			setProfileForm((currentForm) => ({
				...currentForm,
				isSubmitting: false,
			}));
		}
	};

	const handlePasswordSubmit = async (event) => {
		event.preventDefault();
		setPasswordSubmitError('');
		setPasswordSuccessMessage('');

		if (!currentUser) {
			return;
		}

		const { errors, isValid } = validatePasswordSettingsValues(passwordForm.values);
		if (!isValid) {
			setPasswordForm((currentForm) => ({
				...currentForm,
				errors,
				isValid: false,
			}));
			return;
		}

		setPasswordForm((currentForm) => ({
			...currentForm,
			isSubmitting: true,
			errors: {},
			isValid: true,
		}));

		try {
			const passwordPayload = buildPasswordSettingsPayload(passwordForm.values);
			const updatedUser = await updateUserRequest(currentUser.id, passwordPayload);

			setCurrentUser(updatedUser);
			setPasswordForm(getInitialPasswordSettingsFormState());
			setPasswordSuccessMessage(
				DEFAULT_PROFILE_SETTINGS_TEXTS.passwordSuccessMessage,
			);
		} catch (error) {
			const errorMessage = error.message || 'Не удалось изменить пароль';
			const normalizedErrorMessage = String(errorMessage).toLowerCase();

			if (normalizedErrorMessage === 'wrong current password') {
				setPasswordForm((currentForm) => ({
					...currentForm,
					isSubmitting: false,
					errors: {
						...currentForm.errors,
						currentPassword: 'Неверный текущий пароль',
					},
					isValid: false,
				}));
				return;
			}

			if (normalizedErrorMessage === 'current password is required') {
				setPasswordForm((currentForm) => ({
					...currentForm,
					isSubmitting: false,
					errors: {
						...currentForm.errors,
						currentPassword: 'Введите текущий пароль',
					},
					isValid: false,
				}));
				return;
			}

			setPasswordSubmitError(errorMessage);
			setPasswordForm((currentForm) => ({
				...currentForm,
				isSubmitting: false,
			}));
		}
	};

	if (!userId) {
		return <Navigate to="/" replace />;
	}

	return (
		<div className={className}>
			<div className="page-header">
				<PageHeading>{DEFAULT_PROFILE_SETTINGS_TEXTS.pageTitle}</PageHeading>
				<div className="page-subheader">
					{DEFAULT_PROFILE_SETTINGS_TEXTS.pageSubtitle}
				</div>
			</div>

			{isLoading ? (
				<Loader className="state-message" />
			) : loadError ? (
				<div className="state-message error">{loadError}</div>
			) : (
				<div className="forms-layout">
					<ProfileDataForm
						form={profileForm}
						onChange={handleProfileChange}
						onSubmit={handleProfileSubmit}
						submitError={profileSubmitError}
						successMessage={profileSuccessMessage}
					/>
					<PasswordForm
						form={passwordForm}
						onChange={handlePasswordChange}
						onSubmit={handlePasswordSubmit}
						submitError={passwordSubmitError}
						successMessage={passwordSuccessMessage}
					/>
				</div>
			)}
		</div>
	);
};

export const ProfileSettings = styled(ProfileSettingsContainer)`
	display: flex;
	flex-direction: column;
	width: 100%;
	padding: 0 32px;

	& .page-header {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 12px;
	}

	& .page-header h3 {
		margin: 0;
	}

	& .page-subheader {
		font-size: 14px;
		color: #6b7280;
	}

	& .forms-layout {
		display: flex;
		flex-wrap: wrap;
		gap: 24px;
		margin-top: 24px;
		align-items: flex-start;
	}

	& .forms-layout > * {
		flex: 1 1 380px;
		min-width: 0;
	}

	& .settings-card {
		padding: 24px 32px;
		background-color: #fff;
		border: 1px solid #e5e7eb;
		border-radius: 8px;

		> label {
			margin-top: 16px;
		}

		> .card-title + label {
			margin-top: 18px;
		}

		${FormActions} {
			margin-top: 24px;
		}
	}

	& .card-title {
		margin: 0;
		font-size: 18px;
		font-weight: 600;
		color: #111827;
	}

	${submitFeedbackStyles}
	${stateMessageStyles}
`;
