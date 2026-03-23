import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { FormError, Label, Input, Button, AuthHeading, Description } from '../../components';
import { useResetForm } from '../../hooks';
import { registerRequest, setUser } from '../../actions';
import { selectIsAuthenticated } from '../../selectors';
import styled from 'styled-components';

const createSessionId = () => `${Date.now()}`;

const regFormSchema = yup.object().shape({
	login: yup
		.string()
		.required('Заполните логин')
		.matches(/^[\w]+$/, 'Неверно заполнен логин, допускаются только буквы и цифры')
		.min(3, 'Неверно заполнен логин, минимум 3 символа')
		.max(15, 'Неверно заполнен логин, максимум 15 символов'),
	email: yup.string().required('Заполните email').email('Неверный email'),
	password: yup
		.string()
		.required('Заполните пароль')
		.matches(/^[\w#%]+$/, 'Неверный пароль, допускаются буквы, цифры и знаки # %')
		.min(6, 'Неверно заполнен пароль, минимум 6 символов')
		.max(30, 'Неверно заполнен пароль, максимум 30 символов'),
	passcheck: yup
		.string()
		.required('Заполните повтор пароля')
		.oneOf([yup.ref('password'), null], 'Пароль не совпадает'),
});

const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: none;
	margin-top: 16px;
	color: #2563eb;
	font-size: 14px;
`;

const RegistrationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		clearErrors,
		setError,
		formState: { errors, touchedFields, isSubmitted },
	} = useForm({
		defaultValues: {
			login: '',
			email: '',
			password: '',
			passcheck: '',
		},
		resolver: yupResolver(regFormSchema),
		mode: 'onBlur',
		reValidateMode: 'onChange',
	});

	const shouldShowFieldError = (fieldName) =>
		Boolean(errors[fieldName]) && (touchedFields[fieldName] || isSubmitted);

	const dispatch = useDispatch();

	const isAuthenticated = useSelector(selectIsAuthenticated);

	useResetForm(reset);

	const onSubmit = async ({ login, email, password }) => {
		try {
			const response = await registerRequest({
				login,
				email,
				password,
			});
			const user = response?.user;

			if (!user) return;

			dispatch(
				setUser({
					id: user.id,
					login: user.login,
					email: user.email,
					roleId: user.roleId,
					session: createSessionId(),
				}),
			);
		} catch (e) {
			const message = e.message || 'Ошибка регистрации';
			const lower = message.toLowerCase();

			if (lower.includes('email')) {
				setError('email', { type: 'server', message });
			} else if (lower.includes('login')) {
				setError('login', { type: 'server', message });
			}
		}
	};

	if (isAuthenticated) {
		return <Navigate to="/home" replace />;
	}

	return (
		<div className={className}>
			<Description>
				Track your financial transactions and monitor your balance
			</Description>
			<AuthHeading>Регистрация</AuthHeading>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Label htmlFor="login">Логин</Label>
				<Input
					id="login"
					type="text"
					aria-invalid={shouldShowFieldError('login')}
					{...register('login', {
						onChange: () => clearErrors('login'),
					})}
				/>
				{shouldShowFieldError('login') && (
					<FormError>{errors.login?.message}</FormError>
				)}

				<Label htmlFor="email">Email</Label>
				<Input
					id="email"
					type="email"
					aria-invalid={shouldShowFieldError('email')}
					{...register('email', {
						onChange: () => clearErrors('email'),
					})}
				/>
				{shouldShowFieldError('email') && (
					<FormError>{errors.email?.message}</FormError>
				)}

				<Label htmlFor="password">Пароль</Label>
				<Input
					id="password"
					type="password"
					aria-invalid={shouldShowFieldError('password')}
					{...register('password', {
						onChange: () => clearErrors('password'),
					})}
				/>
				{shouldShowFieldError('password') && (
					<FormError>{errors.password.message}</FormError>
				)}

				<Label htmlFor="passcheck">Повторите пароль</Label>
				<Input
					id="passcheck"
					type="password"
					aria-invalid={shouldShowFieldError('passcheck')}
					{...register('passcheck', {
						onChange: () => clearErrors('passcheck'),
					})}
				/>
				{shouldShowFieldError('passcheck') && (
					<FormError>{errors.passcheck.message}</FormError>
				)}

				<Button type="submit">
					Зарегистрироваться
				</Button>

				<StyledLink to="/">Уже есть аккаунт? Войти</StyledLink>
			</form>
		</div>
	);
};

export const Registration = styled(RegistrationContainer)`
	display: flex;
	align-items: center;
	flex-direction: column;

	& > form {
		display: flex;
		flex-direction: column;
		width: 400px;
		height: fit-content;
		padding: 32px 24px;
		background-color: white;
		box-shadow: 0 6px 18px rgba(0, 0, 0, 0.1);
		border-radius: 12px;
	}
`;
