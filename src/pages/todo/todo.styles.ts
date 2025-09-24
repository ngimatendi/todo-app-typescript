import styled from '@emotion/styled';

const ParentDiv = styled.div`
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
`;

const ContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

const HeaderDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

const Header = styled.h1`
  font-size: 30px;
  color: white;
`;

const AddButton = styled.button`
  padding: 10px 20px;
  font-size: 15px;
  font-family: 'Source Code Pro', monospace;
  color: white;
  background-color: #9e78cf;
  border: none;
  cursor: pointer;
  text-align: center;
  border-radius: 10px;
  text-transform: uppercase;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
`;

export const styles = {
  ParentDiv,
  ContentDiv,
  HeaderDiv,
  Header,
  AddButton,
};
