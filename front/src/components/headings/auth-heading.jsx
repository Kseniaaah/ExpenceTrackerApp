import styled from "styled-components";

const AuthHeadingContainer = ({ children, className }) => (
	<h2 className={className}>{children}</h2>
);

export const AuthHeading = styled(AuthHeadingContainer)`
	margin-top: 16px;
	color: #111827;
	font-size: 30px;
	 font-weight: 600;
`;
