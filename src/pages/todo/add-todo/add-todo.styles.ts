import styled from '@emotion/styled';

const FormParentDiv = styled.div`
  height: 100vh;
  width: 100vw;
  position: fixed;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
  background-color: rgba(255, 255, 255, 0.58);
  backdrop-filter: blur(5px);
`;

const FormSecondParentDiv = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 15px 30px 40px 30px;
  background-color: black;
  color: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
`;

const StyledForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormHeader = styled.h2`
  font-size: 18px;
`;

const InputDiv = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;
  align-items: center;
`;

const StyledLabel = styled.label`
  font-size: 12px;
`;

const StyledInput = styled.input`
  padding: 8px;
  font-size: 12px;
  background-color: none;
  border: 1px solid #ccc;
  border-radius: 10px;
  font-family: Source Code Pro, monospace;
`;

const ButtonDiv = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
`;

const CancelButton = styled.button`
  font-family: 'Source Code Pro', monospace;
  padding: 10px 30px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  &:hover {
    background-color: grey;
    color: white;
  }
`;

const SubmitButton = styled.input`
  font-family: 'Source Code Pro', monospace;
  padding: 10px 30px;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  &:hover {
    background-color: purple;
    color: white;
  }
`;

export const styles = {
  FormParentDiv,
  FormSecondParentDiv,
  StyledForm,
  FormHeader,
  InputDiv,
  StyledLabel,
  StyledInput,
  ButtonDiv,
  CancelButton,
  SubmitButton,
};
