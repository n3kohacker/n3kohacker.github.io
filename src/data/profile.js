import { TbBrandDiscord, TbBrandGithub, TbBrandLinkedin } from 'react-icons/tb';

export const profile = {
  name: 'Rafdy Amestira',
  location: 'Jakarta, Indonesia',
  // Hero status line; Contact adds the work modes (LinkedIn: Hybrid · Remote).
  openTo: 'Open to roles across APAC',
  email: 'rafdyamestira@gmail.com',
  photo: '/img/mainprofile.jpg',
  // Cycled by the typing animation in the hero.
  roles: ['a DevOps/SRE Engineer', 'an AWS Certified Solutions Architect', 'a Cloud & Platform Engineer'],
};

// The GitHub account was renamed from "arafdy"; the old profile URL 404s.
export const socialLinks = [
  { label: 'GitHub', url: 'https://github.com/n3kohacker', Icon: TbBrandGithub },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/arafdy', Icon: TbBrandLinkedin },
  // Discord profile URLs need the numeric user ID, not the username.
  { label: 'Discord', url: 'https://discord.com/users/426360756167245835', Icon: TbBrandDiscord },
];
