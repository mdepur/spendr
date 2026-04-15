import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import P2PPayments from '../../components/P2PPayments';
import { p2pPayments, contacts } from '../../data/mockData';

function setup() {
  const user = userEvent.setup();
  render(<P2PPayments />);
  return { user };
}

// Open the split modal for transaction at index `idx` (default 0).
// Returns a scoped `within` handle for the modal dialog.
async function openModal(user, idx = 0) {
  await user.click(screen.getAllByRole('button', { name: /split/i })[idx]);
  const dialog = screen.getByRole('dialog');
  return { dialog, within: within(dialog) };
}

// ─── Split button ──────────────────────────────────────────────────────────────

describe('Split button', () => {
  it('renders one Split button per transaction', () => {
    setup();
    expect(screen.getAllByRole('button', { name: /split/i })).toHaveLength(p2pPayments.length);
  });

  it('does not show the modal before any Split button is clicked', () => {
    setup();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the modal when clicked', async () => {
    const { user } = setup();
    await openModal(user);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('shows the correct transaction inside the modal', async () => {
    const { user } = setup();
    const tx = p2pPayments[1];
    const { within: inModal } = await openModal(user, 1);
    // The source block inside the modal should contain the transaction's name and note
    expect(inModal.getByText(tx.name)).toBeInTheDocument();
    expect(inModal.getByText(tx.note)).toBeInTheDocument();
  });
});

// ─── Amount field ──────────────────────────────────────────────────────────────

describe('Amount field', () => {
  it('pre-fills with the absolute value of the transaction amount', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user, 0);
    const tx = p2pPayments[0];
    expect(inModal.getByRole('spinbutton')).toHaveValue(Math.abs(tx.amount));
  });

  it('accepts a user-entered amount', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '900');
    expect(input).toHaveValue(900);
  });
});

// ─── Contact picker ────────────────────────────────────────────────────────────

describe('Contact picker', () => {
  it('lists all contacts', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    for (const c of contacts) {
      // First name is used as the label inside each contact button
      expect(inModal.getAllByText(c.name.split(' ')[0]).length).toBeGreaterThan(0);
    }
  });

  it('marks a contact as selected when clicked', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const btn = inModal.getByText(contacts[0].name.split(' ')[0]).closest('button');
    await user.click(btn);
    expect(btn).toHaveClass('selected');
  });

  it('deselects a contact when clicked again', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const btn = inModal.getByText(contacts[0].name.split(' ')[0]).closest('button');
    await user.click(btn);
    await user.click(btn);
    expect(btn).not.toHaveClass('selected');
  });

  it('allows multiple contacts to be selected independently', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const btn0 = inModal.getByText(contacts[0].name.split(' ')[0]).closest('button');
    const btn1 = inModal.getByText(contacts[1].name.split(' ')[0]).closest('button');
    await user.click(btn0);
    await user.click(btn1);
    expect(btn0).toHaveClass('selected');
    expect(btn1).toHaveClass('selected');
  });
});

// ─── Per-person calculation ────────────────────────────────────────────────────

describe('Per-person calculation', () => {
  it('hides the breakdown before any contact is selected', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    expect(inModal.queryByText('Each person owes')).not.toBeInTheDocument();
  });

  it('shows total ÷ 1 when one contact is selected', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '300');
    const btn = inModal.getByText(contacts[0].name.split(' ')[0]).closest('button');
    await user.click(btn);

    expect(inModal.getByText('Each person owes')).toBeInTheDocument();
    // amount appears in both the summary span and the breakdown row — at least one match
    expect(inModal.getAllByText('₹300.00').length).toBeGreaterThanOrEqual(1);
  });

  it('splits evenly across multiple contacts', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '600');

    for (let i = 0; i < 3; i++) {
      await user.click(inModal.getByText(contacts[i].name.split(' ')[0]).closest('button'));
    }

    // 600 / 3 = 200.00 — appears in summary header
    const summaryAmount = inModal.getByText('₹200.00', { selector: '.split-per-person' });
    expect(summaryAmount).toBeInTheDocument();
  });

  it('recalculates when the amount changes', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '400');
    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));

    expect(inModal.getByText('₹400.00', { selector: '.split-per-person' })).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, '800');

    expect(inModal.getByText('₹800.00', { selector: '.split-per-person' })).toBeInTheDocument();
  });

  it('recalculates when a contact is removed', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '600');

    const btn0 = inModal.getByText(contacts[0].name.split(' ')[0]).closest('button');
    const btn1 = inModal.getByText(contacts[1].name.split(' ')[0]).closest('button');
    await user.click(btn0);
    await user.click(btn1);
    // 600 / 2 = 300
    expect(inModal.getByText('₹300.00', { selector: '.split-per-person' })).toBeInTheDocument();

    await user.click(btn1); // deselect
    // 600 / 1 = 600
    expect(inModal.getByText('₹600.00', { selector: '.split-per-person' })).toBeInTheDocument();
  });

  it('lists each selected contact in the breakdown', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '500');

    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));
    await user.click(inModal.getByText(contacts[1].name.split(' ')[0]).closest('button'));

    // Full names appear in the breakdown list rows
    expect(inModal.getAllByText(contacts[0].name).length).toBeGreaterThan(0);
    expect(inModal.getAllByText(contacts[1].name).length).toBeGreaterThan(0);
  });
});

// ─── Request button state ──────────────────────────────────────────────────────

describe('Request button', () => {
  it('is disabled when no contacts are selected', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    expect(inModal.getByRole('button', { name: /request from/i })).toBeDisabled();
  });

  it('is disabled when amount is zero', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));
    const input = inModal.getByRole('spinbutton');
    await user.clear(input);
    await user.type(input, '0');
    expect(inModal.getByRole('button', { name: /request from/i })).toBeDisabled();
  });

  it('is enabled when a contact is selected and amount is positive', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));
    expect(inModal.getByRole('button', { name: /request from/i })).not.toBeDisabled();
  });

  it('uses "person" (singular) for exactly one contact', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));
    expect(inModal.getByRole('button', { name: /request from 1 person$/i })).toBeInTheDocument();
  });

  it('uses "people" and shows count for multiple contacts', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    await user.click(inModal.getByText(contacts[0].name.split(' ')[0]).closest('button'));
    await user.click(inModal.getByText(contacts[1].name.split(' ')[0]).closest('button'));
    expect(inModal.getByRole('button', { name: /request from 2 people/i })).toBeInTheDocument();
  });
});

// ─── Modal dismissal ───────────────────────────────────────────────────────────

describe('Modal dismissal', () => {
  it('closes when the × button is clicked', async () => {
    const { user } = setup();
    const { within: inModal } = await openModal(user);
    await user.click(inModal.getByRole('button', { name: '' }));
    // The only unlabelled button in the modal is the close button
    // (its accessible name comes from the SVG with no aria-label)
    // Alternatively select by class:
    const closeBtn = document.querySelector('.modal-close');
    await user.click(closeBtn);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('closes when the backdrop is clicked', async () => {
    const { user } = setup();
    await openModal(user);
    await user.click(document.querySelector('.modal-overlay'));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('resets state when reopened for a different transaction', async () => {
    const { user } = setup();

    // Open first modal, select a contact
    const { within: inModal1 } = await openModal(user, 0);
    const contactName = contacts[0].name.split(' ')[0];
    await user.click(inModal1.getByText(contactName).closest('button'));

    // Close
    await user.click(document.querySelector('.modal-overlay'));

    // Open a different transaction's modal
    const { within: inModal2 } = await openModal(user, 1);

    // No contact should be pre-selected
    const btn = inModal2.getByText(contactName).closest('button');
    expect(btn).not.toHaveClass('selected');
  });
});
