import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import BottomSheetSelect from '@/components/ui/bottom-sheet-select';
import { stateLaws } from '@/components/legal/stateLawsData';

const OPTIONS = [
  { value: 'all', label: 'Full guide: federal and all states' },
  { value: 'federal', label: 'Federal rules only' },
  ...[...stateLaws]
    .sort((a, b) => a.state.localeCompare(b.state))
    .map((s) => ({
      value: s.abbr,
      label: `${s.state}${s.detail === 'full' ? ' (detailed)' : ''}`,
    })),
];

export default function LawFilter({ value, onChange }) {
  return (
    <Card>
      <CardContent className="space-y-2 px-4 pb-5 pt-5 sm:px-6">
        <label htmlFor="law-filter" className="block font-semibold text-foreground">Show laws for</label>
        <BottomSheetSelect
          id="law-filter"
          value={value}
          onValueChange={onChange}
          options={OPTIONS}
          title="Show laws for"
          ariaLabel={`Show laws for: ${OPTIONS.find((o) => o.value === value)?.label}`}
          className="min-h-11"
        />
      </CardContent>
    </Card>
  );
}