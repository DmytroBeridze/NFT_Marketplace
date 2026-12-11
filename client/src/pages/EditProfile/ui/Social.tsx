import { useTranslation } from 'react-i18next';
import type { InitialValues } from './EditProfileForm';
import { FormikInput } from '../../../shared/ui/molecules/FormikInput';
import { Icon } from '../../../shared/ui/atoms';
import type { FormikErrors } from 'formik';
import { linksMap } from '../../../widgets/ProfileStatistics';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

type Social = {
  values: InitialValues;

  setFieldValue: (
    field: string,
    value: any,
    shouldValidate?: boolean | undefined,
  ) => Promise<void | FormikErrors<InitialValues>>;
};

export const Social = ({ values, setFieldValue }: Social) => {
  const { t } = useTranslation('dashboard');

  // ----------------------------------remove links
  const removeLinks = (link: string) => {
    const newLinks = values.socialLinks.filter((elem) => {
      return elem !== link;
    });

    if (newLinks.length === 0) {
      setFieldValue('socialLinks', ['']);
    } else setFieldValue('socialLinks', newLinks);
  };

  // --------------------------------show icon
  const showIcon = (link: string) => {
    if (!link) return false;

    try {
      const domainMap: Record<string, keyof typeof linksMap> = {
        'instagram.com': 'instagram',
        'facebook.com': 'facebook',
        't.me': 'telegram',
        'x.com': 'twitter',
        'twitter.com': 'twitter',
        'youtube.com': 'youtube',
      };

      const domain = new URL(link).hostname.replace(/^www\./, '');

      const platform = domainMap[domain];

      if (!platform) return false;

      return (
        <Icon
          name={linksMap[platform]}
          className="translate-[30%]  left-2 z-40 cursor-pointer "
          onClick={() => removeLinks(link)}
        />
      );
    } catch (error) {
      return false;
    }
  };

  // ----------------------GSAP
  const linksRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!linksRef.current) return;

      gsap.from('.social-link', {
        scrollTrigger: {
          trigger: linksRef.current,
        },
        autoAlpha: 0,
        duration: 0.5,
        opacity: 0,
        stagger: 0.15,
        y: 100,
        ease: 'power2.out',
      });
    },
    { scope: linksRef },
  );
  return (
    <section ref={linksRef} className="flex  flex-col ">
      <label htmlFor="userBio" className={`text-primary-text-color `}>
        {t('titles.social')}
      </label>

      {/* ---------links */}
      <div className=" flex flex-col">
        {values.socialLinks.map((link, index) => {
          return (
            <div className="social-link relative flex-col" key={index}>
              <div className="flex relative gap-2">
                {showIcon(link)}

                <FormikInput
                  key={index}
                  name={`socialLinks[${index}]`}
                  id="userSocial"
                  type="text"
                  variant="createForm"
                  size="createForm"
                  className="text-primary-text-color"
                  labelClass={`text-primary-text-color`}
                  wrapperClass="w-full"
                  placeholder={t('titles.linkPlaceholder')}
                />
                <div className="text-red-700">
                  <Icon
                    name="close-icon"
                    className=" cursor-pointer translate-[30%]"
                    onClick={() => removeLinks(link)}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <p
        className="cursor-pointer"
        onClick={() => {
          setFieldValue('socialLinks', [...values.socialLinks, '']);
        }}
      >
        {t('titles.addLink')}
      </p>
    </section>
  );
};
