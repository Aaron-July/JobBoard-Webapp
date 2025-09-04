import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

interface SubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SubscriptionModal({ open, onOpenChange }: SubscriptionModalProps) {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubscribe = async () => {
    setIsLoading(true);
    // In a real app, this would integrate with a payment provider
    // For now, just close the modal after a delay
    setTimeout(() => {
      setIsLoading(false);
      onOpenChange(false);
      alert("Subscription feature coming soon! This is a demo version.");
    }, 2000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]" data-testid="subscription-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">
            {t('subscription.title')}
          </DialogTitle>
          <DialogDescription className="text-center text-muted-foreground">
            {t('subscription.subtitle')}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="text-center">
            <div className="inline-flex items-baseline">
              <span className="text-4xl font-bold text-primary">{t('subscription.price')}</span>
              <span className="text-lg text-muted-foreground ml-1">{t('subscription.period')}</span>
            </div>
            <Badge variant="secondary" className="ml-2">{t('subscription.mostPopular')}</Badge>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm">{t('subscription.features.foreignJobs')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm">{t('subscription.features.priorityProcessing')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm">{t('subscription.features.advancedFilters')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                <Check className="w-3 h-3 text-primary" />
              </div>
              <span className="text-sm">{t('subscription.features.resumeOptimization')}</span>
            </div>
          </div>
        </div>

        <DialogFooter className="flex flex-col gap-2">
          <Button 
            onClick={handleSubscribe} 
            disabled={isLoading}
            className="w-full"
            data-testid="button-subscribe"
          >
            {isLoading ? "Processing..." : t('subscription.startSubscription')}
          </Button>
          <Button 
            variant="ghost" 
            onClick={() => onOpenChange(false)}
            className="w-full text-muted-foreground"
            data-testid="button-cancel"
          >
            {t('subscription.maybeLater')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}