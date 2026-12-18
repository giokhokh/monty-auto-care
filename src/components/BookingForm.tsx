import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2 } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { bookingSchema } from "@/lib/booking";
import { submitBooking } from "@/lib/booking.functions";
import type { Content, Lang } from "@/lib/content";

type Props = { lang: Lang; t: Content["form"] };

export function BookingForm({ lang, t }: Props) {
  const send = useServerFn(submitBooking);
  const [problem, setProblem] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (result.ok) setDone(true);
      else setProblem(t.error);
    },
    onError: () => setProblem(t.error),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    const form = new FormData(event.currentTarget);
    const read = (key: string) => {
      const value = form.get(key);
      return typeof value === "string" ? value : "";
    };
    const parsed = bookingSchema.safeParse({
      name: read("name"),
      phone: read("phone"),
      vehicle: read("vehicle"),
      message: read("message"),
      language: lang,
      trap: read("company"),
    });
    if (!parsed.success) {
      setProblem(t.invalid);
      return;
    }
    setProblem(null);
    mutation.mutate({ data: parsed.data });
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex flex-col items-start gap-4 rounded-sm border border-primary bg-card p-8"
      >
        <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
        <h3 className="font-display text-3xl uppercase tracking-wide">{t.successTitle}</h3>
        <p className="text-muted-foreground">{t.successText}</p>
        <button
          type="button"
          onClick={() => {
            setDone(false);
            mutation.reset();
          }}
          className="text-sm font-bold uppercase tracking-widest text-primary underline-offset-4 hover:underline"
        >
          {t.again}
        </button>
      </div>
    );
  }

  const fieldClass = "h-12 rounded-sm border-border bg-background text-base";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="grid gap-5 rounded-sm border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="booking-name">{t.name}</Label>
          <Input
            id="booking-name"
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className={fieldClass}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="booking-phone">{t.phone}</Label>
          <Input
            id="booking-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            required
            className={fieldClass}
          />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-vehicle">{t.vehicle}</Label>
        <Input
          id="booking-vehicle"
          name="vehicle"
          maxLength={120}
          placeholder={t.vehiclePlaceholder}
          className={fieldClass}
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="booking-message">{t.message}</Label>
        <Textarea
          id="booking-message"
          name="message"
          rows={4}
          maxLength={1000}
          placeholder={t.messagePlaceholder}
          className="rounded-sm border-border bg-background text-base"
        />
      </div>
      {/* Hidden from people; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="booking-company">Company</label>
        <input id="booking-company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      {problem ? (
        <p role="alert" className="text-sm font-semibold text-destructive">
          {problem}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="inline-flex items-center justify-center rounded-sm bg-primary px-6 py-4 font-display text-xl uppercase tracking-wide text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
      >
        {mutation.isPending ? t.sending : t.submit}
      </button>
    </form>
  );
}
