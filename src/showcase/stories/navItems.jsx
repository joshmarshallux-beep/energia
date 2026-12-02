import {
  CoinEuroIcon,
  CustomerRewardsIcon,
  EnergiaMenuIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  SupportIcon,
  UsageIcon,
  XIcon,
  YouTubeIcon,
} from '@/components/icons';

/** Sample One Account navigation, shared by the Header, TabBar and Footer stories. */
export const headerLinks = [
  { label: 'Billing', href: '#billing', icon: <CoinEuroIcon />, active: true },
  { label: 'Usage', href: '#usage', icon: <UsageIcon /> },
  { label: 'Help', href: '#help', icon: <SupportIcon /> },
  {
    // UAT shows the Rewards lockup in place of a text label
    label: <img src="/brand/energia-rewards.svg" alt="energia Rewards" />,
    href: '#rewards',
    icon: <CustomerRewardsIcon style={{ width: '1.5rem', height: '1.5rem' }} />,
  },
  { label: 'More', icon: <EnergiaMenuIcon />, onClick: () => {} },
];

export const tabBarItems = [
  { label: 'Billing', href: '#billing', icon: <CoinEuroIcon />, active: true },
  { label: 'Usage', href: '#usage', icon: <UsageIcon /> },
  { label: 'Help', href: '#help', icon: <SupportIcon /> },
  { label: 'Rewards (New)', href: '#rewards', icon: <CustomerRewardsIcon /> },
  { label: 'Rewards (Old SSO)', href: '#rewards-old', icon: <CustomerRewardsIcon /> },
  { label: 'More', icon: <EnergiaMenuIcon />, onClick: () => {} },
];

export const footerLinks = [
  { label: 'Terms and Conditions', href: '#terms' },
  { label: 'Privacy Statement', href: '#privacy' },
  { label: 'Cookie Policy', href: '#cookies' },
];

export const footerSocial = [
  { label: 'Energia on Facebook', href: '#facebook', icon: <FacebookIcon /> },
  { label: 'Energia on X', href: '#x', icon: <XIcon /> },
  { label: 'Energia on Instagram', href: '#instagram', icon: <InstagramIcon /> },
  { label: 'Energia on LinkedIn', href: '#linkedin', icon: <LinkedInIcon /> },
  { label: 'Energia on YouTube', href: '#youtube', icon: <YouTubeIcon /> },
];
