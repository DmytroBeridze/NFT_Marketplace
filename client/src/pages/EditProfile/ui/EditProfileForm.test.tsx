import { expect, test, describe, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { EditProfileForm } from './EditProfileForm';
import { Provider } from 'react-redux';
import { store } from '../../../app/store';
import userEvent from '@testing-library/user-event';

// ---------------------translate
vi.mock('react-i18next', async (importOriginal) => {
  const actual = await importOriginal<typeof import('react-i18next')>();
  return {
    ...actual,
    useTranslation: () => ({
      t: (key: string) => key,
    }),
  };
});

// -----------------------icon
vi.mock(import('../../../shared/ui/atoms'), async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    Icon: () => <svg></svg>,
  };
});

// ------------------------GSAP

vi.mock('@gsap/react', () => ({
  useGSAP: () => ({}),
}));

// ------------------------updateProfile

const { mockUpdateProfile } = vi.hoisted(() => ({
  mockUpdateProfile: vi.fn(() => {
    unwrap: vi.fn(() => {});
  }),
}));

beforeEach(() => {
  mockUpdateProfile.mockClear();
});

vi.mock(import('../model/EditProfileApi'), async (importOriginal) => {
  const actual = await importOriginal();

  return {
    ...actual,
    useSetProfileMutation: () => [mockUpdateProfile] as any,
  };
});

// --------------------------------
const RenderComponent = (props = {}) => {
  return render(
    <Provider store={store}>
      <EditProfileForm
        avatar="test Avatar"
        bio="test biography"
        userMail="test@example.com"
        coverImage="test cover"
        userName="test name"
        socialLinks={['one', 'two']}
        refetch={() => {}}
        {...props}
      />
    </Provider>,
  );
};
// ----------------- render  form
describe('form', () => {
  test('renders the profile form', () => {
    RenderComponent();
    // render(
    //   <Provider store={store}>
    //     <EditProfileForm
    //       avatar="test Avatar"
    //       bio="test bio"
    //       coverImage="test cover"
    //       userMail="test mail"
    //       userName="test name"
    //       socialLinks={['one', 'two']}
    //       refetch={() => {}}
    //     />
    //     ,
    //   </Provider>,
    // );

    expect(
      screen.getByRole('form', { name: /edit profile/i }),
    ).toBeInTheDocument();

    expect(screen.getByTestId('user-name')).toBeInTheDocument();
    expect(screen.getByTestId('user-email')).toBeInTheDocument();
    expect(screen.getByTestId('user-password')).toBeInTheDocument();
    expect(screen.getByTestId('user-newPassword')).toBeInTheDocument();
  }),
    // ---------------------typing email
    test('should allow typing into email field', async () => {
      RenderComponent({ userMail: '' });
      // render(
      //   <Provider store={store}>
      //     <EditProfileForm
      //       avatar="test Avatar"
      //       bio="test bio"
      //       coverImage="test cover"
      //       userMail=""
      //       userName="test name"
      //       socialLinks={['one', 'two']}
      //       refetch={() => {}}
      //     />
      //   </Provider>,
      // );
      const input = screen.getByTestId('user-email');
      const user = userEvent.setup();

      await user.type(input, '@test');
      expect(input).toHaveValue('@test');
    });
  // ------------------------------changing email
  test('should allow changing email', async () => {
    RenderComponent();

    const user = userEvent.setup();
    const input = screen.getByTestId('user-email');

    await user.clear(input);
    await user.type(input, '@test2');

    expect(input).toHaveValue('@test2');
  });
  // ----------------------------display props

  test('should display email from props', async () => {
    RenderComponent({ userMail: '@test1' });

    const input = screen.getByTestId('user-email');
    expect(input).toHaveValue('@test1');
  });

  // --------------------------invalid Email
  test('should show email validation error', async () => {
    RenderComponent({ userMail: '' });

    const user = userEvent.setup();
    const input = screen.getByTestId('user-email');
    await user.type(input, 'wrong-mail');

    const set = screen.getByRole('button', { name: /submit/i });
    await user.click(set);

    expect(screen.getByTestId('error-message')).toHaveTextContent(
      'modal.errors.invalidEmail',
    );
  });
  // -------------------------valid email
  test('should not show email validation error for valid email', async () => {
    RenderComponent({ userMail: '' });

    const user = userEvent.setup();
    const input = screen.getByTestId('user-email');
    await user.type(input, 'test@qu.com');

    const set = screen.getByRole('button', { name: /submit/i });
    await user.click(set);

    expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
  });

  // ------------------------------- name is too short
  test('should show username validation error when name is too short', async () => {
    RenderComponent({ userName: 'a' });

    const user = userEvent.setup();

    const input = screen.getByTestId('user-name');

    await user.clear(input);
    await user.type(input, 'a');

    const set = screen.getByRole('button', { name: /submit/i });

    await user.click(set);

    expect(screen.getByTestId('error-message')).toHaveTextContent(
      'modal.errors.tooShort',
    );
  });

  // ----------------------valid username
  test('should not show username validation error when name is valid', () => {
    RenderComponent({ userName: 'Tim' });

    const errorField = screen.queryByTestId('error-message');

    expect(errorField).not.toBeInTheDocument();
  });

  // ---------------------------short  bio
  test('should show bio validation error when bio is too short', async () => {
    RenderComponent({ bio: '123456' });

    const input = screen.getByLabelText('titles.bio');
    const submitButton = screen.getByRole('button', { name: /submit/i });

    const user = userEvent.setup();
    await user.clear(input);
    await user.type(input, '1234');

    await user.click(submitButton);

    const errorInput = screen.getByRole('alert');

    expect(errorInput).toHaveTextContent('modal.errors.tooShort');
  });

  // ----------------------------password is too short
  test('should show validation errors when new password is too short and current password is empty', async () => {
    RenderComponent();

    const user = userEvent.setup();
    const input = screen.getByTestId('user-newPassword');
    const submitButton = screen.getByTestId('upload-nft-button');
    await user.type(input, 'qw');
    await user.click(submitButton);

    expect(screen.getByText('modal.errors.required')).toBeInTheDocument();
    expect(screen.getByText('modal.errors.tooShort')).toBeInTheDocument();
  });
  // ----------------------- password does not contain numbers
  test('should show validation error when new password does not contain numbers', async () => {
    RenderComponent();

    const input = screen.getByTestId('user-newPassword');
    const user = userEvent.setup();
    const submitButton = screen.getByTestId('upload-nft-button');

    await user.type(input, 'userpassword');
    await user.click(submitButton);

    expect(screen.getByText('modal.errors.containNumbers')).toBeInTheDocument();
  });

  // ----------------------password does not contain letters
  test('should show validation error when new password does not contain letters', async () => {
    RenderComponent();

    const input = screen.getByTestId('user-newPassword');
    const user = userEvent.setup();
    const submitButton = screen.getByTestId('upload-nft-button');

    await user.type(input, '1234567890');
    await user.click(submitButton);

    expect(screen.getByText('modal.errors.containLetters')).toBeInTheDocument();
  });
  // -----------------------------new password matches current password
  test('should show validation error when new password matches current password', async () => {
    RenderComponent();

    const newPass = screen.getByTestId('user-newPassword');
    const currPass = screen.getByTestId('user-password');
    const user = userEvent.setup();
    const submitButton = screen.getByTestId('upload-nft-button');

    await user.type(currPass, '123userpass');
    await user.type(newPass, '123userpass');

    await user.click(submitButton);

    expect(
      screen.getByText('modal.errors.passwordMustBeDifferent'),
    ).toBeInTheDocument();
  });

  // ----------------------------- current and new passwords are valid
  test('should not show validation errors when current and new passwords are valid and different', async () => {
    RenderComponent();

    const newPass = screen.getByTestId('user-newPassword');
    const currPass = screen.getByTestId('user-password');
    const user = userEvent.setup();
    const submitButton = screen.getByTestId('upload-nft-button');

    await user.type(currPass, '12userpass');
    await user.type(newPass, '123userpass');

    await user.click(submitButton);

    expect(screen.queryByTestId('error-message')).not.toBeInTheDocument();
  });

  // ------------------------------

  test('should call updateProfile when form is submitted', async () => {
    RenderComponent();

    const user = userEvent.setup();

    // Изменяем имя, чтобы Formik установил dirty = true
    const userNameInput = screen.getByTestId('user-name');

    await user.clear(userNameInput);
    await user.type(userNameInput, 'Updated name');

    const submitButton = screen.getByTestId('upload-nft-button');

    await user.click(submitButton);

    // await waitFor(() => {
    expect(mockUpdateProfile).toHaveBeenCalledTimes(1);
    // });
  });
});
