'use client';

import Typography from '@/components/Typography';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';

const variants = [
  'yellow',
  'pink',
  'green',
  'blue',
  'purple',
  'brown',
] as const;

export default function ButtonSandbox() {
  return (
    <div className="min-h-screen bg-surface-soft p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <Card className="p-6">
          <Typography as="h1" font="Cinzel" variant="h5" weight="bold">
            OMITS 19th Button System
          </Typography>
          <Typography variant="bs" className="mt-2 text-gray-600">
            6 varian warna &amp; 4 skala ukuran (sm, default, md, lg) sesuai
            DESIGN.MD
          </Typography>
        </Card>

        <Card className="space-y-6 p-6">
          <Typography as="h2" font="Cinzel" variant="t" weight="bold">
            Color Variants
          </Typography>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => (
              <Button key={variant} variant={variant}>
                {variant}
              </Button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => (
              <Button key={variant} variant={variant} disabled>
                {variant} (disabled)
              </Button>
            ))}
          </div>
        </Card>

        <Card className="space-y-6 p-6">
          <Typography as="h2" font="Cinzel" variant="t" weight="bold">
            Sizes &amp; Icons
          </Typography>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="green" size="sm">
              Small (16x4)
            </Button>
            <Button variant="green" size="default">
              Default (20x8)
            </Button>
            <Button variant="green" size="md">
              Medium (20x8)
            </Button>
            <Button variant="green" size="lg">
              Large (24x16)
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="blue" leftIcon={ArrowLeft}>
              Kembali
            </Button>
            <Button variant="yellow" rightIcon={ArrowRight}>
              Selanjutnya
            </Button>
            <Button variant="brown" leftIcon={Check}>
              Tandai Telah Registrasi
            </Button>
            <Button variant="purple" leftIcon={Download}>
              SK Pengumuman
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
