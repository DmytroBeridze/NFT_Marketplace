import { Textarea } from '@headlessui/react';
import { useTranslation } from 'react-i18next';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useRef } from 'react';

type BioProps = {
  bio: string | undefined;
  handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleBlur: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  error: string | undefined;
  touched: boolean | undefined;
};

export const Bio = ({
  bio,
  handleChange,
  handleBlur,
  error,
  touched,
}: BioProps) => {
  // ----------------------GSAP
  const bioRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!bioRef.current) return;

      gsap.from(bioRef.current, {
        scrollTrigger: {
          trigger: bioRef.current,
          // start: 'top 60%',
        },
        autoAlpha: 0,
        duration: 0.5,
        opacity: 0,
        stagger: 0.15,
        y: 100,
        ease: 'power2.out',
      });
    },
    { scope: bioRef },
  );

  const { t } = useTranslation('dashboard');
  const { t: tTranslation } = useTranslation('translation');
  return (
    <section ref={bioRef}>
      <div>
        <label htmlFor="userBio" className={`text-primary-text-color `}>
          {t('titles.bio')}
        </label>

        <Textarea
          name="bio"
          value={bio}
          onChange={handleChange}
          onBlur={handleBlur}
          id="userBio"
          placeholder={t('titles.tellAboutYourself')}
          className={`w-full h-30 max-[900px]:h-50 p-[10px]  input-focus  border-secondary-color
                    bg-secondary-background-color rounded-md text-primary-text-color
                    ${error && touched ? '!border-red-500 !border' : ''} `}
          // rows={10}
        />
      </div>

      {error && touched ? (
        <div role="alert" className="text-red-500">
          {tTranslation(`modal.errors.${error}`)}
        </div>
      ) : null}
    </section>
  );
};
