import styled from 'styled-components';
import calculatorIcon from './free-icon-calculator-2488864.png';

const StyledLogoIcon = styled.img`
  width: 32px;
  height: 32px;
  margin-right: 12px;
`;

export const LogoIcon = () => {
  return <StyledLogoIcon src={calculatorIcon} alt="Calculator Icon" />;
};

