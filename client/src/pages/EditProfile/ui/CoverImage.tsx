import { useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';

import { Icon, Image } from '../../../shared/ui/atoms';
import { ButtonWithIcon } from '../../../shared/ui/molecules/ButtonWithIcon';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

type CoverImageProps = {
  setFile: (file: File | null | string) => void;
  coverImage?: string | undefined;
};

export const CoverImage = ({ setFile, coverImage }: CoverImageProps) => {
  const { t } = useTranslation('dashboard');

  const coverRef = useRef<HTMLInputElement | null>(null);
  const coverAnimationRef = useRef<HTMLInputElement | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | undefined | null>(
    coverImage,
  );

  // -------add file
  const chooseFileHandler = (fileRef: HTMLInputElement | null) => {
    if (!fileRef) return;

    fileRef.click();
  };

  // ------upload cover
  const uploadCoverHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    // if (!file) setCoverPreview(avatar);
    if (!file) return false;

    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    const preview = URL.createObjectURL(file);
    setCoverPreview(preview);
    setFile(file);

    e.target.value = '';
  };

  // ---------remove cover
  const removeCover = (e: MouseEvent<SVGSVGElement>) => {
    e.stopPropagation();

    if (coverPreview) {
      URL.revokeObjectURL(coverPreview);
    }

    setCoverPreview(null);
    setFile('');
  };

  // ----------------------GSAP

  useGSAP(
    () => {
      if (!coverAnimationRef.current) return;

      gsap.from(coverAnimationRef.current, {
        scrollTrigger: {
          trigger: coverAnimationRef.current,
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
    { scope: coverAnimationRef },
  );

  return (
    <div ref={coverAnimationRef}>
      <label htmlFor="NFTdescription" className={`text-primary-text-color `}>
        {t('titles.coverImage')}
      </label>
      <div className="flex gap-5 max-[680px]:flex-col max-[480px]:items-center">
        <div className="flex-[2_1_0%] aspect-8/4 max-h-30 min-w-0 overflow-hidden rounded-2xl w-full ">
          {coverPreview ? (
            <div className=" w-full h-full relative">
              <div
                className="absolute top-2 right-2 rounded-full
               bg-white p-0.5"
              >
                <Icon
                  name="close-icon"
                  className=" cursor-pointer  text-red-700"
                  size={20}
                  onClick={(e: MouseEvent<SVGSVGElement>) => removeCover(e)}
                />
              </div>

              <Image alt="avatar" src={coverPreview} objectFit="object-cover" />
            </div>
          ) : (
            <div
              className="bg-secondary-background-color w-full h-full flex 
                          items-center justify-center "
            >
              <Icon
                name="imgPlus-icon"
                className="text-primary-text-color opacity-15"
              />
            </div>
          )}

          <input
            type="file"
            ref={coverRef}
            onChange={(e) => uploadCoverHandler(e)}
            hidden={true}
          />
        </div>

        <div className=" flex-[1_1_0%] min-w-0 mt-2">
          <ButtonWithIcon
            variant="outline"
            className=" py-3 px-4  sm:max-h-16  max-h-14 items-center"
            // className="w-full py-3 px-4  md:px-8 sm:max-h-16  max-h-14 items-center"

            radius="xl"
            iconClassName="static-text-purple-color"
            iconName="gallery-icon"
            textClassName="md:text-base text-xs text-primary-text-color"
            onClick={() => chooseFileHandler(coverRef.current)}
            fill="currentColor"
          >
            {t('titles.changeCover')}
          </ButtonWithIcon>
        </div>
      </div>
    </div>
  );
};
