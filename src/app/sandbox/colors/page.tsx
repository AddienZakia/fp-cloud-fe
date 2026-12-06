'use client';

import Typography from '@/components/Typography';
import { Card, CardContent } from '@/components/ui/card';
import { Check, Copy } from 'lucide-react';
import React, { useState } from 'react';

interface ColorToken {
  name: string;
  value: string;
  cssVar: string;
}

interface ColorGroup {
  title: string;
  description: string;
  colors: ColorToken[];
}

const colorGroups: ColorGroup[] = [
  {
    title: 'Yellow',
    description: 'Palet aksen emas & kuning utama',
    colors: [
      { name: 'Yellow 100', value: '#e5dba6', cssVar: '--color-yellow-100' },
      { name: 'Yellow 200', value: '#e0c47d', cssVar: '--color-yellow-200' },
      { name: 'Yellow 300', value: '#e5b853', cssVar: '--color-yellow-300' },
      { name: 'Yellow 400', value: '#dea72a', cssVar: '--color-yellow-400' },
    ],
  },
  {
    title: 'Pink',
    description: 'Palet aksen pink',
    colors: [
      { name: 'Pink 100', value: '#f9ddd8', cssVar: '--color-pink-100' },
      { name: 'Pink 200', value: '#f3baba', cssVar: '--color-pink-200' },
      { name: 'Pink 300', value: '#ea9ab2', cssVar: '--color-pink-300' },
      { name: 'Pink 400', value: '#e27396', cssVar: '--color-pink-400' },
    ],
  },
  {
    title: 'Green',
    description: 'Palet utama kompetisi OMITS',
    colors: [
      { name: 'Green 100', value: '#658e78', cssVar: '--color-green-100' },
      { name: 'Green 200', value: '#4c8168', cssVar: '--color-green-200' },
      { name: 'Green 300', value: '#337357', cssVar: '--color-green-300' },
      { name: 'Green 400', value: '#346341', cssVar: '--color-green-400' },
      { name: 'Green 500', value: '#384731', cssVar: '--color-green-500' },
    ],
  },
  {
    title: 'Blue',
    description: 'Palet utama kompetisi MISSION',
    colors: [
      { name: 'Blue 100', value: '#8fbfda', cssVar: '--color-blue-100' },
      { name: 'Blue 200', value: '#6da0e1', cssVar: '--color-blue-200' },
      { name: 'Blue 300', value: '#2f80e4', cssVar: '--color-blue-300' },
      { name: 'Blue 400', value: '#1158af', cssVar: '--color-blue-400' },
    ],
  },
  {
    title: 'Purple',
    description: 'Palet sekunder ungu',
    colors: [
      { name: 'Purple 100', value: '#eee2df', cssVar: '--color-purple-100' },
      { name: 'Purple 200', value: '#dec1db', cssVar: '--color-purple-200' },
      { name: 'Purple 300', value: '#ac7bd1', cssVar: '--color-purple-300' },
    ],
  },
  {
    title: 'Black / Grayscale',
    description: 'Skala gelap untuk teks & border aktif',
    colors: [
      { name: 'Black 100', value: '#adb5bd', cssVar: '--color-black-100' },
      { name: 'Black 200', value: '#343a40', cssVar: '--color-black-200' },
      { name: 'Black 300', value: '#28282b', cssVar: '--color-black-300' },
    ],
  },
  {
    title: 'Additions & Neutral',
    description: 'Warna tambahan & surface kartu',
    colors: [
      {
        name: 'Additions Pink',
        value: '#e01c8e',
        cssVar: '--color-additions-pink',
      },
      {
        name: 'Additions Purple 100',
        value: '#5b61b2',
        cssVar: '--color-additions-purple-100',
      },
      {
        name: 'Additions Purple 200',
        value: '#662d91',
        cssVar: '--color-additions-purple-200',
      },
      {
        name: 'Additions Purple 300',
        value: '#4c1796',
        cssVar: '--color-additions-purple-300',
      },
      {
        name: 'Additions Brown 50',
        value: '#eee2df',
        cssVar: '--color-additions-brown-50',
      },
      {
        name: 'Additions Brown 100',
        value: '#a34343',
        cssVar: '--color-additions-brown-100',
      },
      {
        name: 'Additions Brown 200',
        value: '#9c3022',
        cssVar: '--color-additions-brown-200',
      },
      {
        name: 'Neutral Main',
        value: '#ffffff',
        cssVar: '--color-neutral-main',
      },
      {
        name: 'Surface Cream',
        value: '#fffdf0',
        cssVar: '--color-surface-cream',
      },
      {
        name: 'Surface Field',
        value: '#f3f4f6',
        cssVar: '--color-surface-field',
      },
    ],
  },
];

const gradients = [
  { name: 'Registrasi Penyisihan', className: 'bg-gradient-registrasi' },
  { name: 'Shortlink Loading', className: 'bg-gradient-shortlink' },
  { name: 'Pengumuman Form', className: 'bg-gradient-pengumuman-form' },
  { name: 'Pengumuman Lolos', className: 'bg-gradient-pengumuman-lolos' },
  { name: 'Pengumuman Gagal', className: 'bg-gradient-pengumuman-gagal' },
  { name: 'OMITS Registration', className: 'bg-gradient-omits' },
  { name: 'MISSION Registration', className: 'bg-gradient-mission' },
];

const ColorCard: React.FC<{ color: ColorToken }> = ({ color }) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-border-subtle bg-surface-card">
      <div
        className="h-24 w-full border-b border-border-subtle"
        style={{ backgroundColor: color.value }}
      />
      <div className="space-y-1 p-3">
        <div className="flex items-center justify-between gap-2">
          <Typography variant="bs" weight="semibold" className="text-gray-900">
            {color.name}
          </Typography>
          <button
            type="button"
            onClick={() => copyToClipboard(color.value)}
            aria-label={`Copy ${color.value}`}
            className="rounded p-1 hover:bg-surface-field"
          >
            {copied ? (
              <Check className="size-4 text-green-600" />
            ) : (
              <Copy className="size-4 text-gray-500" />
            )}
          </button>
        </div>
        <p className="font-mono text-xs text-gray-600">{color.value}</p>
        <p className="font-mono text-xs break-all text-gray-400">
          {color.cssVar}
        </p>
      </div>
    </div>
  );
};

export default function ColorPaletteSandbox() {
  return (
    <div className="min-h-screen bg-surface-soft p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <Card className="p-6">
          <Typography
            as="h1"
            font="Cinzel"
            variant="h5"
            weight="bold"
            className="text-gray-900"
          >
            OMITS 19th Color Tokens
          </Typography>
          <Typography variant="bs" className="mt-2 text-gray-600">
            Palet warna dan gradasi latar sesuai DESIGN.MD
          </Typography>
        </Card>

        {colorGroups.map((group) => (
          <Card key={group.title} className="p-6">
            <Typography
              as="h2"
              font="Cinzel"
              variant="t"
              weight="bold"
              className="text-gray-900"
            >
              {group.title}
            </Typography>
            <Typography variant="bs" className="mb-4 text-gray-600">
              {group.description}
            </Typography>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {group.colors.map((color) => (
                <ColorCard key={color.cssVar} color={color} />
              ))}
            </div>
          </Card>
        ))}

        <Card className="p-6">
          <Typography
            as="h2"
            font="Cinzel"
            variant="t"
            weight="bold"
            className="mb-4 text-gray-900"
          >
            Page Gradients
          </Typography>
          <CardContent className="grid grid-cols-1 gap-4 p-0 md:grid-cols-2 lg:grid-cols-4">
            {gradients.map((gradient) => (
              <div
                key={gradient.className}
                className="overflow-hidden rounded-xl border border-border-subtle"
              >
                <div className={`h-28 w-full ${gradient.className}`} />
                <div className="bg-surface-card p-3">
                  <Typography variant="bs" weight="semibold">
                    {gradient.name}
                  </Typography>
                  <p className="font-mono text-xs text-gray-500">
                    .{gradient.className}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
