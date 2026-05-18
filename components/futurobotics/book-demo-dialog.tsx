"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const countryCodes = [
  { value: "+1", label: "US +1" },
  { value: "+44", label: "UK +44" },
  { value: "+91", label: "IN +91" },
  { value: "+61", label: "AU +61" },
  { value: "+49", label: "DE +49" },
  { value: "+81", label: "JP +81" },
  { value: "+971", label: "AE +971" },
];

type BookDemoDialogProps = {
  triggerClassName?: string;
  triggerLabel?: string;
  onOpenChange?: (open: boolean) => void;
};

export function BookDemoDialog({
  triggerClassName,
  triggerLabel = "Book a Demo",
  onOpenChange,
}: BookDemoDialogProps) {
  const [open, setOpen] = useState(false);
  const [countryCode, setCountryCode] = useState("+1");

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    onOpenChange?.(next);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    handleOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button className={cn("bg-white text-black hover:bg-zinc-200", triggerClassName)}>
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="border-zinc-800 bg-zinc-950 text-zinc-50 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-white">Book a Demo</DialogTitle>
          <DialogDescription className="text-zinc-400">
            Share your details and our team will reach out to schedule a walkthrough.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="demo-name" className="text-zinc-300">
              Name
            </Label>
            <Input
              id="demo-name"
              name="name"
              placeholder="Jane Cooper"
              required
              className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="demo-email" className="text-zinc-300">
              Email
            </Label>
            <Input
              id="demo-email"
              name="email"
              type="email"
              placeholder="jane@company.com"
              required
              className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="demo-phone" className="text-zinc-300">
              Phone number
            </Label>
            <div className="flex gap-2">
              <select
                id="demo-country-code"
                name="countryCode"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="h-9 shrink-0 rounded-md border border-zinc-700 bg-zinc-900 px-2 text-sm text-white outline-none focus-visible:border-zinc-500 focus-visible:ring-[3px] focus-visible:ring-zinc-500/40"
                aria-label="Country code"
              >
                {countryCodes.map((code) => (
                  <option key={code.value} value={code.value}>
                    {code.label}
                  </option>
                ))}
              </select>
              <Input
                id="demo-phone"
                name="phone"
                type="tel"
                placeholder="555 0100"
                required
                className="border-zinc-700 bg-zinc-900 text-white placeholder:text-zinc-500"
              />
            </div>
          </div>
          <DialogFooter className="gap-2 sm:gap-0">
            <Button
              type="button"
              variant="outline"
              className="border-zinc-700 bg-transparent text-white hover:bg-zinc-800 hover:text-white"
              onClick={() => handleOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" className="bg-white text-black hover:bg-zinc-200">
              Submit
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
