import styled from "styled-components";

const PageHeadingContainer = ({ children, className }) => (
	<h3 className={className}>{children}</h3>
);

export const PageHeading = styled(PageHeadingContainer)`
	margin-top: 48px;
	color: #111827;
	font-size: 20px;
	font-weight: 600;
`;
