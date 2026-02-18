import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { server } from '../../bff';
import { FormError, Label, Input, Button, AuthHeading, Description } from '../../components';
import { useResetForm } from '../../hooks';
import styled from 'styled-components';
import { setUser } from '../../actions';
import { selectUserRole } from '../../selectors';
import { ROLE } from '../../constants';

const authFormSchema = yup.object().shape({
	email: yup.string().required('Заполните email').email('Неверный email'),
	password: yup
		.string()
		.required('Заполните пароль')
		.matches(/^[\w#%]+$/, 'Неверный пароль, допускаются буквы, цифры и знаки # %')
		.min(6, 'Неверно заполнен пароль, минимум 6 символов')
		.max(30, 'Неверно заполнен пароль, максимум 30 символов'),
});

const StyledLink = styled(Link)`
	text-align: center;
	text-decoration: none;
	margin-top: 16px;
	color: #2563eb;
	font-size: 14px;
`;

const AuthorizationContainer = ({ className }) => {
	const {
		register,
		reset,
		handleSubmit,
		clearErrors,
		setError,
		formState: { errors, isValid },
	} = useForm({
		defaultValues: {
			email: '',
			password: '',
		},
		resolver: yupResolver(authFormSchema),
		mode: 'onBlur',
		reValidateMode: 'onChange',
	});

	const dispatch = useDispatch();

	const roleId = useSelector(selectUserRole);

	useResetForm(reset);

	const onSubmit = ({ email, password }) => {
		server.autorize(email, password).then(({ error, res }) => {
			if (error) {
				if (error.includes('email')) {
					setError('email', {
						type: 'server',
						message: error,
					});
				} else {
					setError('password', {
						type: 'server',
						message: error,
					});
				}
				return;
			}
			dispatch(setUser(res));
		});
	};

	if (roleId !== ROLE.GUEST) {
		return <Navigate to="/home" replace />;
	}

	return (
		<div className={className}>
			<Description>
				Track your financial transactions and monitor your balance
			</Description>
			<AuthHeading>Вход в систему</AuthHeading>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Label htmlFor="email">Email</Label>
				<Input
					id="email"
					type="email"
					{...register('email', {
						onChange: () => clearErrors('email'),
					})}
				/>
				{errors.email?.message && <FormError>{errors.email.message}</FormError>}

				<Label htmlFor="password">Пароль</Label>
				<Input
					type="password"
					id="password"
					{...register('password', {
						onChange: () => clearErrors('password'),
					})}
				/>
				{errors.password?.message && (
					<FormError>{errors.password.message}</FormError>
				)}

				<Button type="submit" disabled={!isValid}>
					Войти
				</Button>

				<StyledLink to="/register">
					Еще нет аккаунта? Зарегистрироваться
				</StyledLink>
			</form>
		</div>
	);
};

export const Authorization = styled(AuthorizationContainer)`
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
