import styled from '@emotion/styled';

export const ParentDiv = styled.div`
  padding: 0 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
`;

export const ContentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
`;

export const HeaderDiv = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
`;

export const Header = styled.h1`
  font-size: 30px;
  color: white;
`;

export const AddButton = styled.button`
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
