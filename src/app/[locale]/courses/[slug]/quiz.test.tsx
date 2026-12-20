import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '@/test/render';
import { Quiz } from './quiz';

describe('Quiz', () => {
  it('scores a perfect run', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Quiz />);

    await user.click(screen.getByLabelText('useState'));
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByLabelText('Match list items between renders'));
    await user.click(screen.getByRole('button', { name: 'Next' }));
    await user.click(screen.getByLabelText('Only on the server'));
    await user.click(screen.getByRole('button', { name: 'Finish' }));

    expect(screen.getByText('Your score: 3 / 3')).toBeInTheDocument();
  });

  it('keeps Next disabled until an answer is chosen', () => {
    renderWithProviders(<Quiz />);
    expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
  });

  it('can restart after finishing', async () => {
    const user = userEvent.setup();
    renderWithProviders(<Quiz />);
    for (const label of ['useEffect', 'Style items', 'Both']) {
      await user.click(screen.getByLabelText(label));
      await user.click(screen.getByRole('button', { name: /next|finish/i }));
    }
    expect(screen.getByText('Your score: 0 / 3')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('Question 1 of 3')).toBeInTheDocument();
  });
});

describe('Quiz in Arabic', () => {
  it('shows Arabic questions and buttons', () => {
    renderWithProviders(<Quiz />, 'ar');
    expect(screen.getByText('أي خطاف يخزّن الحالة المحلية؟')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'التالي' })).toBeDisabled();
  });
});
