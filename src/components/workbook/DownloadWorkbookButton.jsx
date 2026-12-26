import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Loader2, Printer } from 'lucide-react';
import { toast } from 'sonner';
import { generateWorkbookPdf } from './generateWorkbookPdf';

/**
 * Downloads the printable Return-to-Work Workbook — the checklist and guide as
 * one PDF, for printing and keeping.
 */
export default function DownloadWorkbookButton({ completedIds = [], className = '' }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    setLoading(true);
    try {
      generateWorkbookPdf({ completedIds });
      toast.success('Workbook downloaded — ready to print.');
    } catch (err) {
      toast.error('Could not generate the workbook: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button variant="outline" onClick={handleDownload} disabled={loading} className={`!whitespace-normal ${className}`}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Printer className="h-4 w-4" />}
      <span className="hidden sm:inline">Download printable workbook</span>
      <span className="sm:hidden">Printable workbook</span>
    </Button>
  );
}