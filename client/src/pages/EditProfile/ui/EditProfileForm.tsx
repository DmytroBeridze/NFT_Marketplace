import { Formik } from 'formik';
import { useTranslation } from 'react-i18next';
import { UploadField } from '../../../features/CreateNft';
import { CoverImage } from './CoverImage';
import { Avatar } from './Avatar';
import * as Yup from 'yup';
import { useSetProfileMutation } from '../model/EditProfileApi';
import { useUploadImage } from '../../../shared/lib/uploadImage';
import { Bio } from './Bio';
import { UserInfo } from './UserInfo';
import { Social } from './Social';
import { toast } from 'sonner';
import { useResponsiveValue } from '../../../shared/lib/hooks';

const SignupSchema = Yup.object().shape({
  userName: Yup.string().min(3, 'tooShort'),
  bio: Yup.string().min(10, 'tooShort'),
  userMail: Yup.string().email('invalidEmail'),

  currentPassword: Yup.string().test(
    'required-for-password-change',
    'required',
    function (value) {
      if (this.parent.userPass) {
        return !!value;
      }
      return true;
    },
  ),

  userPass: Yup.string()
    .test('password-validation', 'tooShort', function (value) {
      if (!value) return true;
      return value.length >= 5;
    })
    .test('password-letters', 'containLetters', function (value) {
      if (!value) return true;
      return /[A-Za-z]/.test(value);
    })
    .test('password-numbers', 'containNumbers', function (value) {
      if (!value) return true;
      return /\d/.test(value);
    })
    .test('different-password', 'passwordMustBeDifferent', function (value) {
      if (!value || !this.parent.currentPassword) return true;
      return value !== this.parent.currentPassword;
    }),
});

type EditProfileFormProps = {
  userName: string;
  userMail: string;
  avatar: string | undefined;
  bio: string | undefined;
  coverImage: string | undefined;
  socialLinks: string[];
  refetch: () => void;
};

export type InitialValues = {
  userName: string;
  userMail: string;
  currentPassword: string;
  userPass: string;
  bio: string | undefined;
  socialLinks: string[];
  avatar: File | undefined | string;
  coverImage: File | undefined | string;
};

export const EditProfileForm = ({
  userName,
  userMail,
  avatar,
  bio,
  coverImage,
  socialLinks,
  refetch,
}: EditProfileFormProps) => {
  const [updateProfile] = useSetProfileMutation();
  const { t } = useTranslation('dashboard');
  const { saveImgToDb } = useUploadImage();

  const { responsiveValue } = useResponsiveValue(
    [{ minWidth: 1000, value: false }],
    true,
  );

  return (
    <section
      className="font-work-sans-regular text-secondary-text-color mb-8 
    responsive-size-sm "
    >
      <Formik<InitialValues>
        initialValues={{
          userName,
          userMail,
          currentPassword: '',
          userPass: '',
          bio,
          socialLinks,
          avatar,
          coverImage,
        }}
        validationSchema={SignupSchema}
        onSubmit={async (values, { setFieldError }) => {
          let websiteIndex = -1;

          try {
            const patch = {
              ...values,
              avatar: typeof values.avatar === 'string' ? values.avatar : null,
              coverImage:
                typeof values.coverImage === 'string'
                  ? values.coverImage
                  : null,
              socialLinks: {},
            };

            // ------avatar
            if (values.avatar && values.avatar instanceof File) {
              const responce = await saveImgToDb(
                values.avatar,
                values.avatar.name,
              );
              if (!responce?.imageUrl) return;

              patch.avatar = responce.imageUrl;
            }

            // ------coverImage
            if (values.coverImage && values.coverImage instanceof File) {
              const responce = await saveImgToDb(
                values.coverImage,
                values.coverImage.name,
              );

              if (!responce?.imageUrl) return;
              patch.coverImage = responce.imageUrl;
            }

            // ----------links
            type SocialLinks = {
              instagram?: string;
              facebook?: string;
              telegram?: string;
              twitter?: string;
              youtube?: string;
              website?: string;
            };

            const linksList = values.socialLinks.reduce<SocialLinks>(
              (acc, curr, index) => {
                if (!curr.trim()) return acc;

                const normalizedLink = /^https?:\/\//i.test(curr)
                  ? curr
                  : `https://${curr}`;

                const domain = new URL(normalizedLink).hostname.replace(
                  /^www\./,
                  '',
                );

                if (domain.includes('instagram')) {
                  acc.instagram = normalizedLink;
                } else if (domain.includes('facebook')) {
                  acc.facebook = normalizedLink;
                } else if (domain === 't.me') {
                  acc.telegram = normalizedLink;
                } else if (domain === 'twitter.com' || domain === 'x.com') {
                  acc.twitter = normalizedLink;
                } else if (domain.includes('youtube')) {
                  acc.youtube = normalizedLink;
                } else {
                  acc.website = normalizedLink;
                  websiteIndex = index;
                }

                return acc;
              },
              {},
            );
            patch.socialLinks = linksList;

            await updateProfile(patch).unwrap();
            await refetch();

            // ------------------success pop-up alert
            toast.success(t('messages.profileUpdated'), {
              className: '!bg-[var(--text-success-color)]',
            });
          } catch (error) {
            console.error(error);
            const message = (error as { data?: { message?: string } })?.data
              ?.message;

            if (message === 'invalidWebsite' && websiteIndex !== -1) {
              setFieldError(`socialLinks[${websiteIndex}]`, message);
            }

            // ------------------error pop-up alert
            toast.error(t('messages.failedToUpdate'), {
              className: '!bg-[var(--text-error-color)]',
            });
          }
        }}
      >
        {({
          values,
          touched,
          handleBlur,
          handleChange,
          errors,
          handleSubmit,
          setFieldValue,
          isSubmitting,

          dirty,
        }) => {
          return (
            <form
              aria-label="Edit profile"
              // data-testid="editProfileform"
              onSubmit={handleSubmit}
              className="flex  flex-col justify-between  gap-5 "
            >
              <div className="flex  justify-between items-stretch gap-8 ">
                <div className="w-full  flex-1 flex flex-col justify-between  gap-5 ">
                  {/* -------------------------avatar */}
                  <Avatar
                    setValue={(file) => setFieldValue('avatar', file)}
                    avatar={avatar}
                  />

                  {/* -------------------------coverImage */}
                  <CoverImage
                    setFile={(file) => setFieldValue('coverImage', file)}
                    coverImage={coverImage}
                  />

                  {/* -----------------user info small screen */}
                  {responsiveValue && <UserInfo />}
                  {/* <UserInfo /> */}

                  {/* -----------------------bio */}
                  <Bio
                    bio={values.bio}
                    handleBlur={handleBlur}
                    handleChange={handleChange}
                    error={errors.bio}
                    touched={touched.bio}
                  />
                </div>

                {/* -----------------user info desctop */}
                {!responsiveValue && <UserInfo />}
                {/* <UserInfo /> */}
              </div>

              {/* -------------------social */}
              <Social values={values} setFieldValue={setFieldValue} />

              {/* --------------------upload*/}
              <UploadField isSubmitting={isSubmitting} dirty={dirty} />
            </form>
          );
        }}
      </Formik>
    </section>
  );
};
