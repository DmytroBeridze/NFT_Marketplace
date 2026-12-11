import type { linksMap } from '../../../widgets/ProfileStatistics';

export interface Profile {
  userName: string;
  userMail: string;
  currentPassword: string;
  userPass: string;
  bio: string | undefined;
  socialLinks: typeof linksMap;
  // socialLinks: string[];
  avatar: string | null;
  coverImage: string | null;
}
