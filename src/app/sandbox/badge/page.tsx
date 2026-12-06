import { Badge } from '@/components/ui/badge';
import { Check, Info, Settings } from 'lucide-react';
import DemoCard from '../demo-card/page';

const BadgeSandbox = () => (
  <div className="space-y-6 p-10">
    <div className="rounded-2xl border border-border-subtle bg-surface-card p-6">
      <h2 className="font-Cinzel text-2xl font-bold text-gray-900">
        Badge Components
      </h2>
      <p className="text-sm text-gray-600">
        Tag labels untuk status, categories, dan labels sesuai DESIGN.MD
      </p>
    </div>

    <DemoCard
      title="Badge Variants"
      description="Variasi warna badge dari palet OMITS 19th"
    >
      <Badge variant="yellow">Yellow</Badge>
      <Badge variant="pink">Pink</Badge>
      <Badge variant="green">Green</Badge>
      <Badge variant="blue">Blue</Badge>
      <Badge variant="purple">Purple</Badge>
      <Badge variant="brown">Brown</Badge>
      <Badge variant="success">Lolos</Badge>
      <Badge variant="danger">Tidak Lolos</Badge>
      <Badge variant="neutral">Neutral</Badge>
    </DemoCard>

    <DemoCard
      title="Badge with Icons"
      description="Badge dengan icon untuk konteks tambahan"
    >
      <Badge variant="success" className="gap-1">
        <Check className="h-3 w-3" />
        Teregistrasi
      </Badge>
      <Badge variant="blue" className="gap-1">
        <Info className="h-3 w-3" />
        Informasi
      </Badge>
      <Badge variant="neutral" className="gap-1">
        <Settings className="h-3 w-3" />
        Settings
      </Badge>
    </DemoCard>
  </div>
);

export default BadgeSandbox;
