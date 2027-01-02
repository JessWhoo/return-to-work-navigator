import React, { useState } from 'react';
import { Dialog, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import DialogContent from '@/components/resources/ResourceDialogContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Sparkles } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { toast } from 'sonner';
import { hasSessionToken, isUnauthorizedError } from '@/lib/sessionGuard';
import BottomSheetSelect from '@/components/ui/bottom-sheet-select';

export default function SuggestResourceDialog() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    url: '',
    description: '',
    category: '',
    type: 'WEBSITE',
    suggested_topics: [],
    notes: ''
  });
  const [topicInput, setTopicInput] = useState('');

  const submitSuggestionMutation = useMutation({
    mutationFn: (/** @type {any} */ data) => base44.entities.ResourceSuggestion.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['resourceSuggestions'] });
      toast.success('Thank you! Your suggestion has been submitted for review.');
      setOpen(false);
      resetForm();
    },
    onError: (error) => toast.error(
      isUnauthorizedError(error) || !hasSessionToken()
        ? 'Please sign in to suggest a resource.'
        : "Your suggestion couldn't be sent. Please try again."
    ),
  });

  const resetForm = () => {
    setFormData({
      name: '',
      organization: '',
      url: '',
      description: '',
      category: '',
      type: 'WEBSITE',
      suggested_topics: [],
      notes: ''
    });
    setTopicInput('');
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.url || !formData.description || !formData.category) {
      toast.error('Please fill in all required fields');
      return;
    }

    submitSuggestionMutation.mutate(formData);
  };

  const addTopic = () => {
    if (topicInput.trim() && !formData.suggested_topics.includes(topicInput.trim())) {
      setFormData(prev => ({
        ...prev,
        suggested_topics: [...prev.suggested_topics, topicInput.trim()]
      }));
      setTopicInput('');
    }
  };

  const removeTopic = (topic) => {
    setFormData(prev => ({
      ...prev,
      suggested_topics: prev.suggested_topics.filter(t => t !== topic)
    }));
  };

  const categories = [
    'Cancer Organizations',
    'Financial Assistance',
    'Government Resources',
    'Articles & Publications',
    'Video Resources',
    'Support Groups',
    'Expert Interviews & Podcasts',
    'Professional Services',
    'Mental Health & Wellness',
    'Workshops & Webinars',
    'Stress Reduction & Mindfulness'
  ];

  const resourceTypes = [
    'WEBSITE', 'ARTICLE', 'VIDEO', 'GUIDE', 'PODCAST',
    'SUPPORT_GROUP', 'WORKSHOP', 'MEDITATION', 'TOOL', 'SERVICE'
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="!whitespace-normal">
          <Plus className="h-4 w-4 mr-2" />
          Suggest a Resource
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5 text-brand-primary" />
            <span>Suggest a New Resource</span>
          </DialogTitle>
          <p className="text-sm text-brand-muted-foreground mt-2">
            Help others by suggesting valuable resources. Your submission will be reviewed before being added to the library.
          </p>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Resource Name *</label>
              <Input
                aria-label="Resource name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g., Cancer and Careers Toolkit"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Organization</label>
              <Input
                aria-label="Organization"
                value={formData.organization}
                onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                placeholder="e.g., Cancer and Careers"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">URL *</label>
            <Input
              aria-label="URL"
              value={formData.url}
              onChange={(e) => setFormData({ ...formData, url: e.target.value })}
              placeholder="https://..."
              type="url"
            />
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Description *</label>
            <Textarea
              aria-label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of what this resource provides..."
              className="min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category *</label>
              <BottomSheetSelect
                value={formData.category}
                onValueChange={(v) => setFormData({ ...formData, category: v })}
                title="Category"
                placeholder="Select category..."
                className="text-sm"
                options={[
                  { value: '', label: 'Select category...' },
                  ...categories.map(cat => ({ value: cat, label: cat })),
                ]}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Type *</label>
              <BottomSheetSelect
                value={formData.type}
                onValueChange={(v) => setFormData({ ...formData, type: v })}
                title="Resource type"
                className="text-sm"
                options={resourceTypes.map(type => ({ value: type, label: type }))}
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Topics</label>
            <div className="flex gap-2 mb-2">
              <Input
                aria-label="Add topics"
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTopic())}
                placeholder="Add topics (e.g., fatigue, legal rights)"
              />
              <Button type="button" onClick={addTopic} size="sm">
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.suggested_topics.map(topic => (
                <Badge
                  key={topic}
                  variant="secondary"
                  className="cursor-pointer hover:bg-destructive/10"
                  onClick={() => removeTopic(topic)}
                >
                  {topic} ×
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Additional Notes</label>
            <Textarea
              aria-label="Additional notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="Any additional context about why this resource would be helpful..."
              className="min-h-[60px]"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-brand-border">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              className="flex-1 !whitespace-normal"
              onClick={handleSubmit}
              disabled={submitSuggestionMutation.isPending}
            >
              {submitSuggestionMutation.isPending ? 'Submitting...' : 'Submit Suggestion'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}