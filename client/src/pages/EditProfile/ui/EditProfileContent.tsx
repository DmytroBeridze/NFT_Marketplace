import { useRef } from 'react';
import { InnerContainer } from '../../../shared/ui/layout';
import { AnimatedPageHeading } from '../../../shared/ui/organisms/AnimatedPageHeading/AnimatedPageHeading';
import { PageHeader } from '../../../shared/ui/organisms/PageHeader/PageHeader';

import { useTranslation } from 'react-i18next';
import { useGSAP } from '@gsap/react';
import { EditProfileForm } from './EditProfileForm';

import type { SocialLinks } from '../../../entities/user/model';
import { SplitText } from 'gsap/SplitText';
import gsap from 'gsap';

type EditProfileContentProps = {
  userName: string;
  userMail: string;

  bio: string | undefined;
  socialLinks?: SocialLinks;
  avatar: string | undefined;
  coverImage: string | undefined;
  refetch: () => void;
};

export const EditProfileContent = ({
  userName,
  userMail,
  avatar,
  bio,
  coverImage,
  socialLinks,
  refetch,
}: EditProfileContentProps) => {
  const headerRef = useRef<HTMLParagraphElement>(null);
  const { t } = useTranslation('dashboard');

  // -------------------------socialLinks

  const linksCollection: string[] = [];

  if (socialLinks) {
    const arr = Object.entries(socialLinks);

    for (let [key, val] of arr) {
      if (key !== '_id' && Boolean(val)) {
        linksCollection.push(val);
      }
    }
  }

  // ---------------------------------GSAP
  useGSAP(
    () => {
      if (!headerRef.current) return;
      let split = SplitText.create(headerRef.current, { type: 'words, chars' });

      gsap.from(split.chars, {
        duration: 0.4,
        x: 100,
        autoAlpha: 0,
        stagger: 0.03,
      });
    },
    { scope: headerRef },
  );

  return (
    <section className="bg-primary-background-color">
      {/* ----------------------------Header */}

      <PageHeader
        headerRef={headerRef}
        coverImage={coverImage}
        title={t('titles.editProfile')}
      />
      <InnerContainer>
        {/* ----------------Type animation------------- */}
        <div className="mt-[90px]">
          <AnimatedPageHeading
            title={t('titles.editProfile')}
            description={t('desc.personalizeSpace')}
          />
        </div>

        {/* --------------------form */}

        <EditProfileForm
          userName={userName}
          userMail={userMail}
          avatar={avatar}
          bio={bio}
          coverImage={coverImage}
          socialLinks={linksCollection}
          refetch={refetch}
        />
      </InnerContainer>
    </section>
  );
};
