import { useGetMeQuery } from '../../../entities/user/model';
import { EditProfileContent } from './EditProfileContent';

export const EditProfile = () => {
  // -------------------user
  const { data: user, refetch } = useGetMeQuery();

  if (!user) return null;

  const { userName, userMail, avatar, bio, coverImage, socialLinks } =
    user.userData;

  return (
    <EditProfileContent
      avatar={avatar}
      bio={bio}
      coverImage={coverImage}
      userName={userName}
      userMail={userMail}
      socialLinks={socialLinks}
      refetch={refetch}
    />
  );
};
