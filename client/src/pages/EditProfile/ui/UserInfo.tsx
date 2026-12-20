import { useTranslation } from 'react-i18next';
import { FormikInput } from '../../../shared/ui/molecules/FormikInput';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { usePasswordVisibility } from '../../../features/AuthorizationModal/lib';
import { FaRegEyeSlash } from 'react-icons/fa6';
import { MdOutlineRemoveRedEye } from 'react-icons/md';

// type UserInfoProps = {
//   desctop?: boolean;
// };

export const UserInfo = () => {
  // const showClass = desctop
  //   ? 'hidden min-[1000px]:flex'
  //   : 'flex min-[1000px]:hidden';

  const { t } = useTranslation('dashboard');
  const { passVisible, togglePasswordVisibility } = usePasswordVisibility();

  // ----------------------GSAP
  const nameRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLDivElement>(null);
  const currentPasswordRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const newPasswordRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const refs = [
      nameRef.current,
      emailRef.current,
      currentPasswordRef.current,
      newPasswordRef.current,
    ];

    refs.forEach((element) => {
      if (!element) return;

      gsap.from(element, {
        scrollTrigger: {
          trigger: element,
          // start: 'top 60%',
        },
        autoAlpha: 0,
        duration: 0.5,
        opacity: 0,
        stagger: 0.15,
        y: 100,
        ease: 'power2.out',
      });
    });
    {
      scope: containerRef;
    }
  });

  return (
    <div
      ref={containerRef}
      className={`w-full  flex flex-col gap-5  max-[680px]:gap-2 basis-[40%] `}
    >
      {/* -------------------------name */}
      <div ref={nameRef}>
        <FormikInput
          dataTestid="user-name"
          name="userName"
          id="userName"
          type="text"
          variant="createForm"
          label={t('titles.userName')}
          size="createForm"
          placeholder={t('titles.userNamePlaceholder')}
          className="text-primary-text-color "
          labelClass={`text-primary-text-color`}
        />
      </div>
      {/* -------------------------email*/}
      <div ref={emailRef}>
        <FormikInput
          dataTestid="user-email"
          name="userMail"
          id="uerEmail"
          type="email"
          variant="createForm"
          label={t('titles.email')}
          size="createForm"
          placeholder={t('titles.emailPlaceholder')}
          className="text-primary-text-color "
          labelClass={`text-primary-text-color`}
        />
      </div>
      {/* -------------------------current Password */}
      <div ref={currentPasswordRef}>
        <FormikInput
          dataTestid="user-password"
          name="currentPassword"
          id="currentPassword"
          type={`${passVisible.currentPass ? 'text' : 'password'}`}
          variant="createForm"
          label={t('titles.currentPassword')}
          size="createForm"
          placeholder={t('titles.currentPasswordPlaceholder')}
          className="text-primary-text-color "
          labelClass={`text-primary-text-color`}
          rightIcon={
            passVisible.currentPass ? (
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
          onRightIconClick={() => togglePasswordVisibility('currentPass')}
        />
      </div>

      {/* -------------------------new Password*/}
      <div ref={newPasswordRef}>
        <FormikInput
          dataTestid="user-newPassword"
          name="userPass"
          id="NFTname"
          type={`${passVisible.newPass ? 'text' : 'password'}`}
          variant="createForm"
          label={t('titles.newPassword')}
          size="createForm"
          placeholder={t('titles.newPasswordPlaceholder')}
          className="text-primary-text-color "
          labelClass={`text-primary-text-color`}
          rightIcon={
            passVisible.newPass ? (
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
          onRightIconClick={() => togglePasswordVisibility('newPass')}
        />
      </div>
    </div>
  );
};
// export const UserInfo = ({ desctop = true }: UserInfoProps) => {

//   const showClass = desctop
//     ? 'hidden min-[1000px]:flex'
//     : 'flex min-[1000px]:hidden';

//   const { t } = useTranslation('dashboard');
//   const { passVisible, togglePasswordVisibility } = usePasswordVisibility();

//   // ----------------------GSAP
//   const nameRef = useRef<HTMLDivElement>(null);
//   const emailRef = useRef<HTMLDivElement>(null);
//   const currentPasswordRef = useRef<HTMLDivElement>(null);
//   const newPasswordRef = useRef<HTMLDivElement>(null);

//   useGSAP(() => {
//     const refs = [
//       nameRef.current,
//       emailRef.current,
//       currentPasswordRef.current,
//       newPasswordRef.current,
//     ];

//     refs.forEach((element) => {
//       if (!element) return;

//       gsap.from(element, {
//         scrollTrigger: {
//           trigger: element,
//           // start: 'top 60%',
//         },
//         autoAlpha: 0,
//         duration: 0.5,
//         opacity: 0,
//         stagger: 0.15,
//         y: 100,
//         ease: 'power2.out',
//       });
//     });
//   });

//   return (
//     <div
//       className={`w-full  flex flex-col gap-5  max-[680px]:gap-2 basis-[40%]  ${showClass}`}
//     >
//       {/* -------------------------name */}
//       <div ref={nameRef}>
//         <FormikInput
//           // data-testId="user-name"

//           name="userName"
//           id="userName"
//           type="text"
//           variant="createForm"
//           label={t('titles.userName')}
//           size="createForm"
//           placeholder={t('titles.userNamePlaceholder')}
//           className="text-primary-text-color "
//           labelClass={`text-primary-text-color`}
//         />
//       </div>
//       {/* -------------------------email*/}
//       <div ref={emailRef}>
//         <FormikInput
//           dataTestid="nft-name-input"
//           name="userMail"
//           id="uerEmail"
//           type="email"
//           variant="createForm"
//           label={t('titles.email')}
//           size="createForm"
//           placeholder={t('titles.emailPlaceholder')}
//           className="text-primary-text-color "
//           labelClass={`text-primary-text-color`}
//         />
//       </div>
//       {/* -------------------------current Password */}
//       <div ref={currentPasswordRef}>
//         <FormikInput
//           dataTestid="nft-name-input"
//           name="currentPassword"
//           id="currentPassword"
//           type={`${passVisible.currentPass ? 'text' : 'password'}`}
//           variant="createForm"
//           label={t('titles.currentPassword')}
//           size="createForm"
//           placeholder={t('titles.currentPasswordPlaceholder')}
//           className="text-primary-text-color "
//           labelClass={`text-primary-text-color`}
//           rightIcon={
//             passVisible.currentPass ? (
//               <FaRegEyeSlash
//                 size={16}
//                 className="cursor-pointer text-gray-400"
//               />
//             ) : (
//               <MdOutlineRemoveRedEye
//                 size={16}
//                 className="cursor-pointer text-gray-400"
//               />
//             )
//           }
//           onRightIconClick={() => togglePasswordVisibility('currentPass')}
//         />
//       </div>
//       {/* -------------------------new Password*/}
//       <div ref={newPasswordRef}>
//         <FormikInput
//           dataTestid="nft-name-input"
//           name="userPass"
//           id="NFTname"
//           type={`${passVisible.newPass ? 'text' : 'password'}`}
//           variant="createForm"
//           label={t('titles.newPassword')}
//           size="createForm"
//           placeholder={t('titles.newPasswordPlaceholder')}
//           className="text-primary-text-color "
//           labelClass={`text-primary-text-color`}
//           rightIcon={
//             passVisible.newPass ? (
//               <FaRegEyeSlash
//                 size={16}
//                 className="cursor-pointer text-gray-400"
//               />
//             ) : (
//               <MdOutlineRemoveRedEye
//                 size={16}
//                 className="cursor-pointer text-gray-400"
//               />
//             )
//           }
//           onRightIconClick={() => togglePasswordVisibility('newPass')}
//         />
//       </div>
//     </div>
//   );
// };
