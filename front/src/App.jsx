import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Header, Footer } from './components';
import { selectIsAuthenticated } from './selectors';
import {
	Authorization,
	Registration,
	Home,
	Transactions,
	TransactionCreate,
	TransactionEdit,
	Accounts,
	AccountCreate,
	AccountEdit,
	Categories,
	CategoryCreate,
	CategoryEdit,
	ProfileSettings,
} from './pages';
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
		const isAuthenticated = useSelector(selectIsAuthenticated);

		if (!isAuthenticated) {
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
					<Route path="/home" element={<RequireAuth><Home /></RequireAuth>} />
					<Route path="/transactions" element={<RequireAuth><Transactions /></RequireAuth>} />
					<Route path="/transactions/new" element={<RequireAuth><TransactionCreate /></RequireAuth>} />
					<Route path="/transactions/:id/edit" element={<RequireAuth><TransactionEdit /></RequireAuth>} />
					<Route path="/accounts" element={<RequireAuth><Accounts /></RequireAuth>} />
					<Route path="/accounts/new" element={<RequireAuth><AccountCreate /></RequireAuth>} />
					<Route path="/accounts/:id/edit" element={<RequireAuth><AccountEdit /></RequireAuth>} />
					<Route path="/categories" element={<RequireAuth><Categories /></RequireAuth>} />
					<Route path="/categories/new" element={<RequireAuth><CategoryCreate /></RequireAuth>} />
					<Route path="/categories/:id/edit" element={<RequireAuth><CategoryEdit /></RequireAuth>} />
					<Route path="/settings" element={<RequireAuth><ProfileSettings /></RequireAuth>} />
					<Route path="*" element={<div>Ошибка</div>} />
				</Routes>
			</Content>
			<Footer />
		</AppColumn>
	);
};
