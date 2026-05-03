import { TouchableOpacityProps } from 'react-native';
import { Container, Title, Description } from './styles';

type Props = TouchableOpacityProps & {
  title: string;
  subtitle: string;
};

export function StatCard({ title, subtitle, ...rest }: Props) {
  return (
    <Container {...rest}>
      <Title>{title}</Title>
      <Description>{subtitle}</Description>
    </Container>
  );
}