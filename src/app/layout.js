import { Nunito, Roboto } from 'next/font/google';
import ThemeProvider from '@/theme/ThemeProvider';
import '@/theme/tokens.css';
import '@/theme/globals.css';

const themeBoot = `(function(){try{var m=localStorage.getItem('ui-theme-mode');if(m==='light'||m==='dark'){document.documentElement.dataset.theme=m;document.documentElement.style.colorScheme=m;}}catch(e){}})();`;

// Energia font (global.font['fontFamily-main']), exposed as --font-roboto
const roboto = Roboto({ weight: '700', subsets: ['latin'], variable: '--font-roboto' });

// Energia form font (global.font['fontFamily-body']), exposed as --font-nunito
const nunito = Nunito({ weight: ['400', '700'], subsets: ['latin'], variable: '--font-nunito' });

export const metadata = {
  title: 'Component Library',
  description: 'A token-driven React component library built with Next.js and CSS modules.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${roboto.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
