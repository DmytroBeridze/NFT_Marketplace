import { useRef, useState, type ChangeEvent, type MouseEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon, Image } from '../../../shared/ui/atoms';
import { ButtonWithIcon } from '../../../shared/ui/molecules/ButtonWithIcon';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

type AvatarProps = {
  setValue: (file: File | null | string) => void;
  avatar?: string | undefined;
};

export const Avatar = ({ setValue, avatar }: AvatarProps) => {
  const { t } = useTranslation('dashboard');
  const avatarRef = useRef<HTMLInputElement | null>(null);
  const coverAnimationRef = useRef<HTMLInputElement | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | undefined | null>(
    avatar,
  );

  // -------add file
  const chooseFileHandler = (fileRef: HTMLInputElement | null) => {
    if (!fileRef) return;

    fileRef.click();
  };

  // ------upload avatar
  const uploadAvatarHandler = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return false;

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }

    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
    setValue(file);

    e.target.value = '';
  };

  // ---------remove cover
  const removeCover = (e: MouseEvent) => {
    e.stopPropagation();

    if (avatarPreview) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarPreview(null);
    setValue('');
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
        {t('titles.avatar')}
      </label>

      <div className="flex gap-5 max-[680px]:flex-col max-[480px]:items-center">
        {/* ------img */}
        <div
          className="rounded-2xl  overflow-hidden
                       max-w-[200px] min-w-0  w-[clamp(3.125rem,0.064rem+15.31vw,12.5rem)]
                          max-[680px]:w-[500px]
                       aspect-square"
        >
          {avatarPreview ? (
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

              <Image
                alt="avatar"
                src={avatarPreview}
                objectFit="object-cover"
              />
            </div>
          ) : (
            <div
              className="bg-secondary-background-color w-full h-full flex 
                             items-center justify-center"
            >
              <Icon
                name="imgPlus-icon"
                className="text-primary-text-color opacity-15"
              />
            </div>
          )}

          <input
            hidden={true}
            type="file"
            name="avatar"
            ref={avatarRef}
            onChange={(e) => uploadAvatarHandler(e)}
          />
        </div>

        {/* ------btn */}
        <div className="flex-[1_1_auto] min-w-0  max-w-[200px]  mt-5">
          {/* <div className="flex-[1_1_100px] min-w-0  max-w-[200px]  mt-5 border"> */}
          <ButtonWithIcon
            variant="outline"
            className=" py-3 px-4  sm:max-h-16  max-h-14 
                       items-center  w-full "
            radius="xl"
            iconClassName="static-text-purple-color"
            iconName="imgPlus-icon"
            // textClassName="responsive-size-sm text-primary-text-color"
            textClassName="md:text-base text-xs text-primary-text-color"
            onClick={() => chooseFileHandler(avatarRef.current)}
            fill="currentColor"
          >
            {t('titles.changeAvatar')}
          </ButtonWithIcon>
        </div>
      </div>
    </div>
  );
};
