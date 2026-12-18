import { render, screen } from '@testing-library/react';
import App from './App';

test('トップページを描画できる', () => {
  render(<App />);
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.getByLabelText('Hero section')).toBeInTheDocument();
});
