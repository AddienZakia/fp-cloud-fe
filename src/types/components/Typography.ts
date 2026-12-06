export enum TypographyVariant {
  h1,
  h2,
  h3,
  h4,
  h5,
  h6,
  t,
  p,
  b,
  bs,
  c,
}

export type FontVariant = 'Cinzel' | 'CinzelDecorative' | 'OZWizard' | 'Lora';

export type FontWeight =
  | 'regular'
  | 'medium'
  | 'semibold'
  | 'bold'
  | 'black'
  | 'Cowardly_Lion'
  | 'Scarecrow'
  | 'Tin_Woodman';

export type TypographyProps<T extends React.ElementType> = {
  as?: T;
  id?: string;
  className?: string;
  weight?: FontWeight;
  font?: FontVariant;
  variant?: keyof typeof TypographyVariant;
  children: React.ReactNode;
};
