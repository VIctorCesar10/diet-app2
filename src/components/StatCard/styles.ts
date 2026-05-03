import styled from "styled-components/native";

// O Container é a "caixa" do card
export const Container = styled.TouchableOpacity`
  width: 100%;
  padding: 20px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  
  /* Aqui você pode usar a cor do seu tema, como o greenLight ou redLight */
  background-color: ${({ theme }) => theme.colors.greenLight}; 
`;

// O Title é o texto grande da porcentagem (ex: "50,00%")
export const Title = styled.Text`
  font-size: 32px;
  font-weight: bold;
  color: #000000; 
`;

// O Description é o texto menor embaixo do número
export const Description = styled.Text`
  font-size: 14px;
  margin-top: 4px;
  
  /* Cor secundária para não roubar a atenção do número */
  color: ${({ theme }) => theme.colors.textSecondary}; 
`;