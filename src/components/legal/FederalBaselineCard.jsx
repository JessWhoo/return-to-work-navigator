import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function FederalBaselineCard() {
  return (
    <Card className="nv-card--muted">
      <CardContent className="px-4 pb-5 pt-5 sm:px-6">
        <div className="flex items-start gap-3">
          <Shield className="mt-0.5 h-6 w-6 flex-shrink-0 text-primary" aria-hidden="true" />
          <div className="min-w-0 space-y-2">
            <h3 className="font-semibold text-foreground">Federal baseline (applies in every state)</h3>
            <ul className="space-y-1.5 text-sm text-foreground">
              <li><strong>ADA:</strong> disability discrimination ban at employers with 15+ staff, with accommodations.</li>
              <li><strong>FMLA:</strong> 12 weeks unpaid, job-protected leave at employers with 50+ staff.</li>
              <li><strong>HIPAA:</strong> limits what your health care providers and health plan can share with your employer.</li>
              <li><strong>COBRA:</strong> continue health cover for up to 18 months after leaving a job.</li>
              <li><strong>EEOC deadline:</strong> 180 days to file a charge, extended to 300 days where a state or local agency enforces a similar law.</li>
            </ul>
            <p className="text-xs text-muted-foreground">State law can add to these rights, never reduce them. The more generous rule applies.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}