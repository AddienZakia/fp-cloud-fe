import { Cinzel_Decorative, Inter, Montserrat } from 'next/font/google';
import localFont from 'next/font/local';

export const MontserratFont = Montserrat({
  subsets: ['latin'],
  weight: ['600', '700', '800', '900'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const InterFont = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const OZWizard = localFont({
  src: [
    {
      path: '../app/fonts/OZWizard/OzsWizard-CowardlyLion.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/OZWizard/OzsWizard-Scarecrow.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../app/fonts/OZWizard/OzsWizard-TinWoodman.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-OZWizard',
  display: 'swap',
});

export const CinzelFont = localFont({
  src: [
    {
      path: '../app/fonts/Cinzel/Cinzel-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/Cinzel/Cinzel-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/Cinzel/Cinzel-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../app/fonts/Cinzel/Cinzel-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../app/fonts/Cinzel/Cinzel-ExtraBold.ttf',
      weight: '800',
      style: 'normal',
    },
    {
      path: '../app/fonts/Cinzel/Cinzel-Black.ttf',
      weight: '900',
      style: 'normal',
    },
  ],
  variable: '--font-Cinzel',
  display: 'swap',
});

export const CinzelDecorativeFont = Cinzel_Decorative({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-CinzelDecorative',
  display: 'swap',
});

export const LoraFont = localFont({
  src: [
    {
      path: '../app/fonts/Lora/Lora-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../app/fonts/Lora/Lora-Italic.ttf',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../app/fonts/Lora/Lora-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../app/fonts/Lora/Lora-MediumItalic.ttf',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../app/fonts/Lora/Lora-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../app/fonts/Lora/Lora-SemiBoldItalic.ttf',
      weight: '600',
      style: 'italic',
    },
    {
      path: '../app/fonts/Lora/Lora-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
    {
      path: '../app/fonts/Lora/Lora-BoldItalic.ttf',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-Lora',
  display: 'swap',
});
