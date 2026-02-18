import styled from "styled-components";

const DescriptionContainer = ({ children, className }) => (
	<div className={className}>{children}</div>
);

export const Description = styled(DescriptionContainer)`
	text-align: center;
	color: #6B7280;
	font-size: 16px;
`;
