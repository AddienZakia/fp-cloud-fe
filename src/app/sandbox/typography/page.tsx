import Typography from '@/components/Typography';
import { Card } from '@/components/ui/card';
import type {
  FontVariant,
  TypographyVariant,
} from '@/types/components/Typography';

const typographyVariants: Array<{
  variant: keyof typeof TypographyVariant;
  name: string;
  sizes: string;
}> = [
  { variant: 'h1', name: 'Heading 1', sizes: '36px/44px -> md: 80px/96px' },
  { variant: 'h2', name: 'Heading 2', sizes: '32px/40px -> md: 72px/90px' },
  { variant: 'h3', name: 'Heading 3', sizes: '36px/44px -> md: 60px/80px' },
  { variant: 'h4', name: 'Heading 4', sizes: '24px/32px -> md: 48px/60px' },
  { variant: 'h5', name: 'Heading 5', sizes: '24px/28px -> md: 32px/36px' },
  { variant: 'h6', name: 'Heading 6', sizes: '20px/24px -> md: 28px/32px' },
  { variant: 't', name: 'Title (t)', sizes: '18px/22px -> md: 20px/24px' },
  {
    variant: 'p',
    name: 'Paragraph (p, default)',
    sizes: '16px/24px -> md: 18px/24px',
  },
  { variant: 'b', name: 'Body (b)', sizes: '14px/20px -> md: 16px/24px' },
  { variant: 'bs', name: 'Body Small (bs)', sizes: '14px/24px' },
  { variant: 'c', name: 'Caption (c)', sizes: '12px/18px' },
];

const fontFamilies: Array<{ font: FontVariant; label: string }> = [
  { font: 'Lora', label: 'Lora (Default Body & Form)' },
  { font: 'Cinzel', label: 'Cinzel (Page Headings)' },
  { font: 'CinzelDecorative', label: 'Cinzel Decorative (Payment Card)' },
  { font: 'OZWizard', label: "OZ's Wizard (Display / Fallback)" },
];

export default function TypographySandbox() {
  return (
    <div className="min-h-screen bg-surface-soft p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Card className="p-6">
          <Typography as="h1" font="Cinzel" variant="h5" weight="bold">
            OMITS 19th Typography System
          </Typography>
          <Typography variant="bs" className="mt-2 text-gray-600">
            Skala tipografi dan keluarga font sesuai DESIGN.MD
          </Typography>
        </Card>

        <Card className="space-y-4 p-6">
          <Typography as="h2" font="Cinzel" variant="t" weight="bold">
            Font Families
          </Typography>
          <div className="grid gap-4 md:grid-cols-2">
            {fontFamilies.map((item) => (
              <div
                key={item.font}
                className="rounded-xl border border-border-subtle bg-surface-soft p-4"
              >
                <Typography variant="c" className="text-gray-500">
                  font=&quot;{item.font}&quot; — {item.label}
                </Typography>
                <Typography
                  font={item.font}
                  variant="h5"
                  weight="bold"
                  className="mt-2 text-gray-900"
                >
                  OMITS 19TH EDITION
                </Typography>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid gap-4">
          {typographyVariants.map((item) => (
            <Card key={item.variant} className="p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
                <Typography variant="b" weight="bold">
                  {item.name} (<code>variant=&quot;{item.variant}&quot;</code>)
                </Typography>
                <span className="font-mono text-xs text-gray-500">
                  {item.sizes}
                </span>
              </div>
              <Typography variant={item.variant} weight="bold">
                Olimpiade Matematika ITS
              </Typography>
              <Typography
                variant={item.variant}
                weight="regular"
                className="mt-1 text-gray-600"
              >
                The quick brown fox jumps over the lazy dog
              </Typography>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
