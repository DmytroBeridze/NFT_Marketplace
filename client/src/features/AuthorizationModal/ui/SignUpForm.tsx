import { IoMailOutline } from 'react-icons/io5';
import { GoKey } from 'react-icons/go';
import { MdOutlineRemoveRedEye } from 'react-icons/md';
import { FaRegEyeSlash } from 'react-icons/fa6';
import { PiUser } from 'react-icons/pi';
import { GoUnlock } from 'react-icons/go';

import { FormikProvider } from 'formik';
import { useTranslation } from 'react-i18next';

import { FormikCheckControl } from '../../../shared/ui/molecules/FormikCheckControl';
import { FormikInput } from '../../../shared/ui/molecules/FormikInput';

import {
  getFieldErrorClass,
  usePasswordVisibility,
  useSignUpForm,
} from '../lib';

import { QueryStatus } from './QueryStatus';

import { useAuthorizationContext } from '../context';
import { useTimeoutAction } from '../../../shared/lib/hooks';
import { Button, Text } from '../../../shared/ui/atoms';

const formStyles = {
  page: 'gap-4',
  modal: 'gap-4 sm:gap-6',
} as const;

const buttonStyles = {
  page: 'xl',
  modal: 'sm',
} as const;

type LoginFormProps = { variant?: 'page' | 'modal' };

export const SignUpForm = ({ variant = 'modal' }: LoginFormProps) => {
  const { t } = useTranslation();
  const { passVisible, togglePasswordVisibility } = usePasswordVisibility();
  const { setTab } = useAuthorizationContext();
  const { formik, isLoading, error, data } = useSignUpForm();

  // move to login
  useTimeoutAction<string | undefined>(
    data?.userData._id,
    () => setTab('login'),
    2000,
  );

  return (
    <FormikProvider value={formik}>
      <form
        onSubmit={formik.handleSubmit}
        className={`w-full flex  flex-col  items-center justify-between responsive-size-sm
          ${formStyles[variant]}
          `}
      >
        <FormikInput
          id="name"
          name="userName"
          type="text"
          variant={variant}
          className={` ${getFieldErrorClass(error, 'userName')}`}
          placeholder={t('modal.placeholders.userName')}
          wrapperClass="w-full flex flex-col"
          leftIcon={
            <PiUser className=" text-gray-400  w-4 h-4 sm:w-5 sm:h-5" />
          }
          autoComplete="name"
        />

        <FormikInput
          id="email"
          name="userMail"
          type="email"
          variant={variant}
          className={` ${getFieldErrorClass(error, 'userMail')}`}
          placeholder={t('modal.placeholders.mail')}
          wrapperClass="w-full flex flex-col"
          leftIcon={
            <IoMailOutline className=" text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          }
          // leftIcon={<IoMailOutline className=" text-gray-400" size={20} />}
          autoComplete="email"
        />
        <FormikInput
          id="pass"
          name="userPass"
          type={`${passVisible.userPass ? 'text' : 'password'}`}
          variant={variant}
          placeholder={t('modal.placeholders.password')}
          wrapperClass="w-full flex flex-col"
          leftIcon={<GoKey className=" text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />}
          autoComplete="password"
          rightIcon={
            passVisible.userPass ? (
              <FaRegEyeSlash
                size={16}
                className="cursor-pointer text-gray-400"
              />
            ) : (
              <MdOutlineRemoveRedEye
                size={16}
                className="cursor-pointer text-gray-400"
              />
            )
          }
          onRightIconClick={() => togglePasswordVisibility('userPass')}
        />

        <FormikInput
          id="confirmPass"
          name="userconfirmPass"
          type={`${passVisible.userconfirmPass ? 'text' : 'password'}`}
          variant={variant}
          placeholder={t('modal.placeholders.confirmPassword')}
          wrapperClass="w-full flex flex-col"
          leftIcon={
            <GoUnlock className=" text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
          }
          autoComplete="confirm password"
          rightIcon={
            passVisible.userconfirmPass ? (
              <FaRegEyeSlash
                size={16}
                className="cursor-pointer text-gray-400"
              />
            ) : (
              <MdOutlineRemoveRedEye
                size={16}
                className="cursor-pointer text-gray-400"
              />
            )
          }
          onRightIconClick={() => togglePasswordVisibility('userconfirmPass')}
        />

        <fieldset className="w-full flex justify-center gap-9 items-center ">
          <FormikCheckControl
            id="author"
            name="userType"
            type="radio"
            value="author"
            label={t('modal.labels.asAuthor')}
            autoComplete="author"
            className="h-4 w-4 cursor-pointer accent-active"
            wrapperClass="flex items-center gap-2 text-gray-500"
          />
          <FormikCheckControl
            id="client"
            name="userType"
            type="radio"
            value="client"
            label={t('modal.labels.asClient')}
            autoComplete="client"
            className="h-4 w-4  cursor-pointer accent-active"
            wrapperClass="flex items-center gap-2 text-gray-500"
          />
        </fieldset>

        <Button
          type="submit"
          variant="primary"
          className="w-full p-3"
          radius={buttonStyles[variant]}
          // radius="sm"
        >
          <Text
            color="static-text-white-color"
            size="responsive-size-sm"
            font="font-work-sans-regular"
          >
            {t('modal.button.JoinNow')}
          </Text>
        </Button>

        {/* ------------render  messages after request  */}
        <QueryStatus
          message={data?.message}
          isLoading={isLoading}
          error={error}
        />
      </form>
    </FormikProvider>
  );
};
