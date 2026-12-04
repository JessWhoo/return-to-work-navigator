import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import LinkedInIcon from '@/components/community/LinkedInIcon';
import LinkedInShareCard from '@/components/community/LinkedInShareCard';

export default function LinkedInShareDialog({ initialText = '', label = 'Share on LinkedIn', variant = 'outline', size = 'default' }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant={variant} size={size} className="!whitespace-normal">
          <LinkedInIcon className="h-4 w-4" />
          {label}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LinkedInIcon className="h-5 w-5 text-brand-primary" />
            Share on LinkedIn
          </DialogTitle>
          <DialogDescription>
            Draft a work-focused update and review it in LinkedIn before posting.
          </DialogDescription>
        </DialogHeader>
        <LinkedInShareCard initialText={initialText} compact />
      </DialogContent>
    </Dialog>
  );
}