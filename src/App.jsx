import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header, Footer } from './components';
import { ROLE } from './constants';
import { selectUserRole } from './selectors';
import { Authorization, Registration, Home, Transactions } from './pages';
import styled from 'styled-components';

const AppColumn = styled.div`
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	min-height: 100vh;
	margin: 0 auto;
	background-color: #f5f7fa;
`;

const Content = styled.div`
	width: 1200px;
	margin-top: 64px;
	padding-top: 48px;
	flex-grow: 1;
`;

export const App = () => {
	function RequireAuth({ children }) {
		const roleId = useSelector(selectUserRole);

		if (roleId === ROLE.GUEST) {
			return <Navigate to="/" replace />;
		}

		return children;
	}

	return (
		<AppColumn>
			<Header />
			<Content>
				<Routes>
					<Route path="/" element={<Authorization />} />
					<Route path="/register" element={<Registration />} />
					<Route
						path="/home"
						element={
							<div>
								<RequireAuth>
									<Home />
								</RequireAuth>
							</div>
						}
					/>
					<Route path="/transactions" element={<Transactions />} />
					<Route path="/transactions/new" element={<div>Новая операция</div>} />
					<Route
						path="/transactions/:id/edit"
						element={<div>Редактирование операции</div>}
					/>
					<Route path="/accounts" element={<div>счета</div>} />
					<Route path="/accounts/new" element={<div>Новый счет</div>} />
					<Route
						path="/accounts/:id/edit"
						element={<div>Редактирование счета</div>}
					/>
					<Route path="/categories" element={<div>Категории</div>} />
					<Route path="/categories/new" element={<div>Новая категория</div>} />
					<Route
						path="/categories/:id/edit"
						element={<div>Редактирование категории</div>}
					/>
					<Route path="/settings" element={<div>Настройки профиля</div>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
		</AppColumn>
	);
};
