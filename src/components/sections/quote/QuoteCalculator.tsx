import { useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import BlurReveal from "@/components/kit/BlurReveal";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useSiteForm } from "@/components/kit/submitForm";
import { calculateQuote, type QuoteSelection } from "@/utils/quotePricing";
import { Check, ChevronRight, ChevronLeft, Shield, Sun, Sparkles, MapPin, Mail, Calendar, Car, HelpCircle } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const YEARS = ["2026", "2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015", "2010-2014", "Older / Classic"];
const MAKES = ["Tesla", "BMW", "Porsche", "Mercedes-Benz", "Audi", "Lexus", "Ford", "Chevrolet", "Dodge", "Toyota", "Honda", "Hyundai", "Kia", "Other"];

const BODY_STYLES = [
  { id: "sedan", label: "Sedan", desc: "4 Doors standard sedan", icon: "🚗" },
  { id: "coupe", label: "Coupe", desc: "2 Doors sports coupe", icon: "🏎️" },
  { id: "suv", label: "SUV / Crossover", desc: "4 Doors + large rear cargo glass", icon: "🚙" },
  { id: "truck", label: "Truck", desc: "Pickup / Crew Cab", icon: "🛻" },
  { id: "hatchback", label: "Hatchback", desc: "Compact 5-door hatchback", icon: "🚘" },
] as const;

const FILMS = [
  {
    id: "3m_ceramic",
    name: "3M Ceramic IR",
    badge: "Recommended",
    tagline: "Advanced Infrared Heat Rejection & Driving Clarity",
    features: [
      "Up to 95% Infrared Heat Block",
      "99% Harmful UV Ray Protection",
      "Superior Driving Comfort & Glare Defense",
      "Zero Electronic / GPS Signal Interference",
      "Lifetime Studio Craftsmanship Warranty",
    ],
  },
  {
    id: "carbon",
    name: "Carbon Window Tint",
    badge: "Sleek & Affordable",
    tagline: "Rich Matte Dark Appearance & Daily Privacy",
    features: [
      "Enhanced Cabin Privacy & Sleek Dark Look",
      "99% UV Ray Defense",
      "Clean Non-Reflective Finish",
      "No Metallic Signal Interference",
      "Affordable Daily Performance",
    ],
  },
  {
    id: "help",
    name: "Help Me Choose",
    badge: "Expert Advice",
    tagline: "Compare Film Specs or Ask Our HB Studio Technicians",
    features: [
      "Side-by-side spec comparison included",
      "Custom recommendations for CA heat",
      "Our team will help you decide at your visit",
    ],
  },
] as const;

const WINDOW_PACKAGES = [
  { id: "four_doors_and_rear", label: "Four doors and rear windshield", desc: "Most Popular: Complete sides and back glass", popular: true },
  { id: "complete_vehicle", label: "Complete vehicle including front windshield", desc: "Full 360° total heat defense and luxury protection" },
  { id: "two_front", label: "Two front doors", desc: "Front side driver and passenger glass" },
  { id: "two_rear", label: "Two rear doors", desc: "Rear passenger side windows" },
  { id: "four_doors", label: "Four doors", desc: "All four side door windows (excluding windshields)" },
  { id: "front_windshield", label: "Front windshield", desc: "Full front windshield ceramic or carbon visor" },
  { id: "rear_windshield", label: "Rear windshield", desc: "Rear backlight glass" },
  { id: "custom", label: "Custom window selection", desc: "Select specific individual windows for your vehicle" },
] as const;

const FRONT_SHADE_OPTIONS = [
  { value: "5%", name: "5% (Limo)", desc: "Maximum privacy & heavy dark shade" },
  { value: "15%", name: "15% (Dark)", desc: "Deep dark appearance, clean privacy" },
  { value: "20%", name: "20% (Medium)", desc: "Balanced dark shade, sleek automotive look" },
  { value: "35%", name: "35% (Moderate)", desc: "Moderate shade, clear interior visibility" },
  { value: "50%", name: "50% (Light)", desc: "Subtle dark shade, high transparency" },
  { value: "70%", name: "70% (CA Legal Front)", desc: "Subtle legal front side glass shade" },
];

const REAR_SHADE_OPTIONS = [
  { value: "5%", name: "5% (Limo)", desc: "Maximum privacy & heavy dark shade" },
  { value: "15%", name: "15% (Dark)", desc: "Deep dark appearance, clean privacy" },
  { value: "20%", name: "20% (Medium)", desc: "Balanced dark shade, sleek automotive look" },
  { value: "35%", name: "35% (Moderate)", desc: "Moderate shade, clear interior visibility" },
  { value: "50%", name: "50% (Light)", desc: "Subtle dark shade, high transparency" },
  { value: "70%", name: "70% (Light Tint)", desc: "Subtle dark shade, high transparency" },
];

const WINDSHIELD_SHADE_OPTIONS = [
  { value: "70%", name: "70% (Subtle / CA Legal)", desc: "High clarity, supreme heat rejection" },
  { value: "80%", name: "80% (Clear IR)", desc: "Virtually invisible ceramic heat shield" },
  { value: "50%", name: "50% (Light)", desc: "Light custom windshield shade" },
  { value: "35%", name: "35% (Moderate)", desc: "Moderate windshield shade" },
];

export default function QuoteCalculator() {
  const [step, setStep] = useState<number>(1);
  const [showComparison, setShowComparison] = useState(false);

  // Form & Quote Selection state
  const [selection, setSelection] = useState<QuoteSelection>({
    year: "2024",
    make: "Tesla",
    model: "Model Y",
    bodyStyle: "suv",
    film: "3m_ceramic",
    windows: "four_doors_and_rear",
    customWindows: {
      frontDoors: false,
      rearDoors: false,
      rearWindshield: false,
      frontWindshield: false,
    },
    shades: {
      frontWindows: "35%",
      rearWindows: "15%",
      rearWindshield: "15%",
      frontWindshield: "70%",
    },
  });

  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("Morning (8:00 AM - 12:00 PM)");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerNotes, setCustomerNotes] = useState("");

  const form = useSiteForm();

  const quoteResult = calculateQuote(selection);

  const getWindowLabel = (id: string) => {
    const pkg = WINDOW_PACKAGES.find((p) => p.id === id);
    return pkg ? pkg.label : id;
  };

  const getFilmLabel = (id: string) => {
    if (id === "3m_ceramic") return "3M Ceramic IR Window Tint";
    if (id === "carbon") return "Carbon Window Tint";
    return "3M Ceramic IR (Recommended)";
  };

  const isStep1Valid = Boolean(selection.year && selection.make && selection.model && selection.bodyStyle);

  const handleNextStep = () => {
    if (step < 5) setStep((prev) => prev + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep((prev) => prev - 1);
  };

  return (
    <section id="calculator" className="relative bg-background py-[var(--section-space)] text-foreground">
      <div className="mx-auto w-[var(--container)]">
        {/* Section Header */}
        <div className="mb-[clamp(1.5rem,3vw,2.5rem)] flex flex-col items-center gap-[0.75rem] border border-dashed border-border px-[clamp(1.25rem,3vw,2.5rem)] py-[clamp(2rem,4vw,3.5rem)] text-center">
          <TerminalTitleSweep
            text="By Appointment Only • Huntington Beach, CA"
            tag="p"
            from="color-mix(in srgb, var(--accent) 20%, var(--background))"
            final="var(--accent)"
            className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent"
          />
          <TerminalTitleSweep
            text="Personalized Quote & Appointment Request"
            tag="h2"
            className="max-w-[20em] text-balance text-[length:var(--text-h1)] [overflow-wrap:anywhere]"
          />
          <p className="max-w-[34em] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">
            Configure your vehicle details, film choice, and window tint shades to calculate your custom quote and schedule an appointment at our dust-controlled studio.
          </p>
        </div>

        {/* Progress Step Indicator */}
        <div className="kit-card mb-[clamp(1.5rem,2.5vw,2rem)] border border-dashed border-border p-[clamp(1rem,2vw,1.5rem)]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-border pb-[0.75rem]">
            <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              Step {step} of 5: {step === 1 ? "Vehicle Info" : step === 2 ? "Film Selection" : step === 3 ? "Window Selection" : step === 4 ? "Tint Shades" : "Instant Quote & Booking"}
            </span>
            <span className="font-mono text-[length:var(--text-label)] text-accent font-medium">
              {Math.round((step / 5) * 100)}% Completed
            </span>
          </div>
          <div className="mt-[0.75rem] grid grid-cols-5 gap-[0.5rem]">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  if (s < step || (s === step + 1 && isStep1Valid)) setStep(s);
                }}
                disabled={s > step && !isStep1Valid}
                className={cn(
                  "h-1.5 w-full transition-all duration-300",
                  s <= step ? "bg-accent" : "bg-muted hover:bg-muted-foreground/30"
                )}
                title={`Go to step ${s}`}
              />
            ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="kit-card border border-dashed border-border p-[clamp(1.5rem,3vw,2.5rem)]">
          {form.sent ? (
            /* Thank You State */
            <div className="space-y-6 text-center py-6">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-accent/20 text-accent">
                <Check className="size-7" />
              </div>
              <h3 className="text-[length:var(--text-h2)] font-bold text-foreground">
                Quote & Appointment Request Received!
              </h3>
              <p className="mx-auto max-w-[32em] text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground">
                Thank you, <span className="text-foreground font-semibold">{customerName || "valued customer"}</span>! We have received your tint request for your{" "}
                <span className="text-foreground font-semibold">{selection.year} {selection.make} {selection.model}</span> with{" "}
                <span className="text-foreground font-semibold">{getFilmLabel(selection.film)}</span>.
              </p>
              <div className="mx-auto max-w-xl kit-card border border-dashed border-accent bg-accent/5 p-6 text-left space-y-3">
                <div className="flex items-center justify-between border-b border-dashed border-border pb-2">
                  <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Estimated Quote:</span>
                  <span className="text-xl font-bold text-accent">{quoteResult.formattedPrice}</span>
                </div>
                <div className="flex items-center justify-between border-b border-dashed border-border pb-2 text-[length:var(--text-small)]">
                  <span className="text-muted-foreground">Window Package:</span>
                  <span className="text-foreground font-medium">{getWindowLabel(selection.windows)}</span>
                </div>
                <div className="flex items-center justify-between text-[length:var(--text-small)]">
                  <span className="text-muted-foreground">Requested Time:</span>
                  <span className="text-foreground font-medium">{appointmentDate ? `${appointmentDate} (${appointmentTime})` : appointmentTime}</span>
                </div>
              </div>

              <div className="mx-auto max-w-xl kit-card border border-dashed border-border p-6 text-left space-y-4">
                <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent flex items-center gap-2">
                  <MapPin className="size-4" /> Studio Location & Business Details
                </h4>
                <div className="space-y-1 text-[length:var(--text-small)] text-foreground">
                  <p className="font-bold text-[length:var(--text-body)]">OC Tint</p>
                  <p>Huntington Beach, CA</p>
                  <p className="text-accent font-semibold">Strictly By Appointment Only • No Walk-Ins</p>
                  <p className="text-muted-foreground flex items-center gap-1.5 mt-2">
                    <Mail className="size-3.5" /> Email: octint.US@Gmail.com
                  </p>
                </div>
              </div>

              <p className="text-[length:var(--text-small)] text-muted-foreground">
                Our technician will review your selections and reply to <span className="text-foreground underline">{customerEmail}</span> / {customerPhone ? <span className="text-foreground underline">{customerPhone}</span> : "phone"} to confirm your exact appointment window.
              </p>

              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  window.location.reload();
                }}
                className="btn-secondary mt-4"
              >
                <span className="btn-label">Submit Another Vehicle Request</span>
              </button>
            </div>
          ) : (
            <form onSubmit={form.onSubmit} className="space-y-8">
              {form.honeypot}

              {/* Recipient email configuration */}
              <input type="hidden" name="recipient_email" value="octint.US@Gmail.com" />
              <input type="hidden" name="to_email" value="octint.US@Gmail.com" />

              {/* Hidden payload inputs for submission via submitForm */}
              <input type="hidden" name="vehicle_year" value={selection.year} />
              <input type="hidden" name="vehicle_make" value={selection.make} />
              <input type="hidden" name="vehicle_model" value={selection.model} />
              <input type="hidden" name="vehicle_body_style" value={selection.bodyStyle} />
              <input type="hidden" name="selected_film" value={getFilmLabel(selection.film)} />
              <input type="hidden" name="selected_windows" value={getWindowLabel(selection.windows)} />
              <input type="hidden" name="selected_shades" value={`Front Sides: ${selection.shades.frontWindows || '35%'}, Rear Sides/Back: ${selection.shades.rearWindows || '15%'}${selection.windows === 'complete_vehicle' || selection.windows === 'front_windshield' || selection.customWindows?.frontWindshield ? `, Windshield: ${selection.shades.frontWindshield || '70%'}` : ''}`} />
              <input type="hidden" name="calculated_quote" value={quoteResult.formattedPrice} />
              <input type="hidden" name="quote_is_estimate" value={quoteResult.isEstimateOnly ? "Yes" : "No"} />
              <input type="hidden" name="customer_phone" value={customerPhone} />
              <input type="hidden" name="phone" value={customerPhone} />

              {/* STEP 1: VEHICLE INFORMATION */}
              {step === 1 && (
                <BlurReveal key="step1" blur={false} y={30} duration={1.2} className="space-y-6">
                  <div>
                    <h3 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                      <Car className="size-5 text-accent" /> Step 1: Vehicle Information
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Specify your vehicle specs so we can select the exact computer-cut window film templates.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="veh-year" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Year *
                      </label>
                      <select
                        id="veh-year"
                        value={selection.year}
                        onChange={(e) => setSelection({ ...selection, year: e.target.value })}
                        className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                      >
                        {YEARS.map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="veh-make" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Make *
                      </label>
                      <select
                        id="veh-make"
                        value={selection.make}
                        onChange={(e) => setSelection({ ...selection, make: e.target.value })}
                        className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                      >
                        {MAKES.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="veh-model" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Model *
                      </label>
                      <input
                        id="veh-model"
                        type="text"
                        placeholder="e.g. Model Y, M3, 911"
                        value={selection.model}
                        onChange={(e) => setSelection({ ...selection, model: e.target.value })}
                        required
                        className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                      />
                    </div>
                  </div>

                  {/* Body Style Selector */}
                  <div className="space-y-3">
                    <label className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      Body Style *
                    </label>
                    <div className="grid grid-cols-2 gap-[0.75rem] sm:grid-cols-3 lg:grid-cols-5">
                      {BODY_STYLES.map((bs) => {
                        const isSelected = selection.bodyStyle === bs.id;
                        return (
                          <button
                            key={bs.id}
                            type="button"
                            onClick={() => setSelection({ ...selection, bodyStyle: bs.id })}
                            className={cn(
                              "kit-card flex flex-col items-center justify-center border p-[1rem] text-center transition-all duration-200 cursor-pointer",
                              isSelected
                                ? "border-dashed border-accent bg-accent/10 text-foreground"
                                : "border-dashed border-border bg-card hover:border-foreground/40 text-muted-foreground hover:text-foreground"
                            )}
                          >
                            <span className="text-2xl mb-1">{bs.icon}</span>
                            <span className="font-semibold text-[length:var(--text-small)] text-foreground">{bs.label}</span>
                            <span className="text-[11px] text-muted-foreground mt-1 line-clamp-1">{bs.desc}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </BlurReveal>
              )}

              {/* STEP 2: SELECT WINDOW FILM */}
              {step === 2 && (
                <BlurReveal key="step2" blur={false} y={30} duration={1.2} className="space-y-6">
                  <div>
                    <h3 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                      <Shield className="size-5 text-accent" /> Step 2: Select Window Film
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Choose between our high-performance 3M Ceramic IR or Carbon window film lines.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-[1rem] lg:grid-cols-3">
                    {FILMS.map((film) => {
                      const isSelected = selection.film === film.id;
                      return (
                        <div
                          key={film.id}
                          onClick={() => setSelection({ ...selection, film: film.id })}
                          className={cn(
                            "kit-card relative flex cursor-pointer flex-col justify-between border p-[clamp(1.25rem,2vw,1.5rem)] transition-all duration-200",
                            isSelected
                              ? "border-dashed border-accent bg-accent/10"
                              : "border-dashed border-border bg-card hover:border-foreground/40"
                          )}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                                {film.badge}
                              </span>
                              {isSelected && (
                                <span className="flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                                  <Check className="size-3" />
                                </span>
                              )}
                            </div>
                            <h4 className="mt-3 text-[length:var(--text-h3)] text-foreground">{film.name}</h4>
                            <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">{film.tagline}</p>
                            <ul className="mt-4 space-y-2 text-[length:var(--text-small)] text-foreground/90">
                              {film.features.map((feat, i) => (
                                <li key={i} className="flex items-start gap-2">
                                  <Check className="mt-0.5 size-4 text-accent shrink-0" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {film.id === "help" ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setShowComparison(true);
                              }}
                              className="btn-secondary mt-5 w-full text-[length:var(--text-small)]"
                            >
                              <span className="btn-label flex items-center justify-center gap-1.5">
                                <HelpCircle className="size-4" /> Compare Specs Side-by-Side
                              </span>
                            </button>
                          ) : (
                            <div className="mt-5 pt-3 border-t border-dashed border-border/60 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                              {isSelected ? "Selected Film Line" : "Click to select"}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Spec Modal / Expander */}
                  {showComparison && (
                    <div className="kit-card border border-dashed border-accent bg-card p-[clamp(1.25rem,2vw,1.5rem)] space-y-4">
                      <div className="flex items-center justify-between border-b border-dashed border-border pb-3">
                        <h4 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                          <Sparkles className="size-4 text-accent" /> Carbon vs. 3M Ceramic IR Comparison
                        </h4>
                        <button
                          type="button"
                          onClick={() => setShowComparison(false)}
                          className="btn-link"
                        >
                          Close
                        </button>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-[length:var(--text-small)] border-collapse">
                          <thead>
                            <tr className="border-b border-dashed border-border text-muted-foreground">
                              <th className="py-2 pr-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">Feature</th>
                              <th className="py-2 px-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">3M Ceramic IR</th>
                              <th className="py-2 pl-4 font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">Carbon Tint</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-dashed divide-border/50 text-foreground">
                            <tr>
                              <td className="py-2.5 pr-4 font-medium">Infrared Heat Rejection</td>
                              <td className="py-2.5 px-4 text-accent font-semibold">Up to 95% IR Block</td>
                              <td className="py-2.5 pl-4 text-muted-foreground">Up to 45% IR Block</td>
                            </tr>
                            <tr>
                              <td className="py-2.5 pr-4 font-medium">UV Ray Protection</td>
                              <td className="py-2.5 px-4 text-accent font-semibold">99% UV Block</td>
                              <td className="py-2.5 pl-4">99% UV Block</td>
                            </tr>
                            <tr>
                              <td className="py-2.5 pr-4 font-medium">Signal Interference</td>
                              <td className="py-2.5 px-4 text-accent font-semibold">Zero (Non-Metallic)</td>
                              <td className="py-2.5 pl-4">Zero (Non-Metallic)</td>
                            </tr>
                            <tr>
                              <td className="py-2.5 pr-4 font-medium">Best For</td>
                              <td className="py-2.5 px-4 text-accent font-semibold">Maximum Heat Relief & Comfort</td>
                              <td className="py-2.5 pl-4">Classic Dark Appearance & Style</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </BlurReveal>
              )}

              {/* STEP 3: SELECT WINDOWS */}
              {step === 3 && (
                <BlurReveal key="step3" blur={false} y={30} duration={1.2} className="space-y-6">
                  <div>
                    <h3 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                      <Sun className="size-5 text-accent" /> Step 3: Select Windows
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Choose which glass areas on your vehicle you would like to tint.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-[0.75rem] sm:grid-cols-2 lg:grid-cols-2">
                    {WINDOW_PACKAGES.map((pkg) => {
                      const isSelected = selection.windows === pkg.id;
                      return (
                        <div
                          key={pkg.id}
                          onClick={() => setSelection({ ...selection, windows: pkg.id as QuoteSelection['windows'] })}
                          className={cn(
                            "kit-card relative flex cursor-pointer flex-col justify-between border p-[1rem] transition-all duration-200",
                            isSelected
                              ? "border-dashed border-accent bg-accent/10"
                              : "border-dashed border-border bg-card hover:border-foreground/40"
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="font-bold text-[length:var(--text-body)] text-foreground">{pkg.label}</h4>
                                {"popular" in pkg && pkg.popular && (
                                  <span className="font-mono text-[10px] uppercase tracking-[var(--label-tracking)] text-accent font-semibold border border-accent/40 bg-accent/10 px-2 py-0.5">
                                    Popular
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-[length:var(--text-small)] text-muted-foreground">{pkg.desc}</p>
                              {pkg.id === "custom" && (
                                <p className="mt-1.5 font-mono text-[11px] text-accent italic">
                                  *quarter windows or small windows are included
                                </p>
                              )}
                            </div>
                            <span
                              className={cn(
                                "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                                isSelected ? "border-accent bg-accent text-accent-foreground" : "border-border"
                              )}
                            >
                              {isSelected && <Check className="size-3" />}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Custom Window Checkboxes if Custom selected */}
                  {selection.windows === "custom" && (
                    <div className="kit-card border border-dashed border-accent bg-card p-4 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                          Select Specific Glass Panes:
                        </h4>
                        <span className="font-mono text-[11px] text-muted-foreground italic">
                          *quarter windows or small windows are included
                        </span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-[length:var(--text-small)]">
                        {[
                          { id: "frontDoors", label: "Front Doors" },
                          { id: "rearDoors", label: "Rear Doors" },
                          { id: "rearWindshield", label: "Rear Windshield" },
                          { id: "frontWindshield", label: "Front Windshield" },
                        ].map((cw) => {
                          const checked = Boolean(selection.customWindows?.[cw.id as keyof typeof selection.customWindows]);
                          return (
                            <label key={cw.id} className="flex items-center gap-2 cursor-pointer bg-secondary/50 p-2.5 rounded border border-dashed border-border">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={(e) => {
                                  setSelection({
                                    ...selection,
                                    customWindows: {
                                      ...selection.customWindows,
                                      [cw.id]: e.target.checked,
                                    },
                                  });
                                }}
                                className="rounded border-border text-accent focus:ring-accent"
                              />
                              <span className="text-foreground">{cw.label}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </BlurReveal>
              )}

              {/* STEP 4: SELECT TINT SHADE */}
              {step === 4 && (
                <BlurReveal key="step4" blur={false} y={30} duration={1.2} className="space-y-6">
                  <div>
                    <h3 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                      <Sparkles className="size-5 text-accent" /> Step 4: Select Tint Shade
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Choose your preferred darkness percentages for your front and rear windows. You can always refine your shade selection in-person with our film swatches.
                    </p>
                  </div>

                  <div className="space-y-6">
                    {/* Front Side Windows Shade Selection */}
                    <div className="flex flex-col gap-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold flex items-center gap-2">
                          Front Side Windows Tint Shade *
                        </label>
                        <span className="font-mono text-[11px] text-muted-foreground italic">
                          Popular: 35% or 70% (CA Legal)
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[0.5rem]">
                        {FRONT_SHADE_OPTIONS.map((shade) => {
                          const isSelected = (selection.shades.frontWindows || "35%") === shade.value;
                          return (
                            <button
                              key={`front-${shade.value}`}
                              type="button"
                              onClick={() => {
                                setSelection({
                                  ...selection,
                                  shades: {
                                    ...selection.shades,
                                    frontWindows: shade.value,
                                  },
                                });
                              }}
                              className={cn(
                                "kit-card flex flex-col items-start p-[0.875rem] border text-left transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-dashed border-accent bg-accent/10 text-foreground"
                                  : "border-dashed border-border bg-card hover:border-foreground/40 text-muted-foreground hover:text-foreground"
                              )}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span className="font-bold text-[length:var(--text-small)] text-foreground">{shade.name}</span>
                                {isSelected && <Check className="size-3.5 text-accent shrink-0" />}
                              </div>
                              <span className="text-[11px] text-muted-foreground mt-0.5">{shade.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Rear Side & Rear Windows Shade Selection */}
                    <div className="flex flex-col gap-2.5 pt-4 border-t border-dashed border-border">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold flex items-center gap-2">
                          Rear Side & Rear Windows Tint Shade *
                        </label>
                        <span className="font-mono text-[11px] text-muted-foreground italic">
                          Popular: 5% (Limo) or 15% (Dark)
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-[0.5rem]">
                        {REAR_SHADE_OPTIONS.map((shade) => {
                          const isSelected = (selection.shades.rearWindows || "15%") === shade.value;
                          return (
                            <button
                              key={`rear-${shade.value}`}
                              type="button"
                              onClick={() => {
                                setSelection({
                                  ...selection,
                                  shades: {
                                    ...selection.shades,
                                    rearWindows: shade.value,
                                    rearWindshield: shade.value,
                                  },
                                });
                              }}
                              className={cn(
                                "kit-card flex flex-col items-start p-[0.875rem] border text-left transition-all duration-200 cursor-pointer",
                                isSelected
                                  ? "border-dashed border-accent bg-accent/10 text-foreground"
                                  : "border-dashed border-border bg-card hover:border-foreground/40 text-muted-foreground hover:text-foreground"
                              )}
                            >
                              <div className="flex items-center justify-between w-full">
                                <span className="font-bold text-[length:var(--text-small)] text-foreground">{shade.name}</span>
                                {isSelected && <Check className="size-3.5 text-accent shrink-0" />}
                              </div>
                              <span className="text-[11px] text-muted-foreground mt-0.5">{shade.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Front Windshield Shade Preference if applicable */}
                    {(selection.windows === "complete_vehicle" || selection.windows === "front_windshield" || selection.customWindows?.frontWindshield) && (
                      <div className="flex flex-col gap-2.5 pt-4 border-t border-dashed border-border">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <label htmlFor="shade-windshield" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                            Front Windshield Tint Shade *
                          </label>
                          <span className="font-mono text-[11px] text-muted-foreground italic">
                            Popular: 70% or 80% Clear IR
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[0.5rem]">
                          {WINDSHIELD_SHADE_OPTIONS.map((shade) => {
                            const isSelected = (selection.shades.frontWindshield || "70%") === shade.value;
                            return (
                              <button
                                key={`windshield-${shade.value}`}
                                type="button"
                                onClick={() => {
                                  setSelection({
                                    ...selection,
                                    shades: {
                                      ...selection.shades,
                                      frontWindshield: shade.value,
                                    },
                                  });
                                }}
                                className={cn(
                                  "kit-card flex flex-col items-start p-[0.875rem] border text-left transition-all duration-200 cursor-pointer",
                                  isSelected
                                    ? "border-dashed border-accent bg-accent/10 text-foreground"
                                    : "border-dashed border-border bg-card hover:border-foreground/40 text-muted-foreground hover:text-foreground"
                                )}
                              >
                                <div className="flex items-center justify-between w-full">
                                  <span className="font-bold text-[length:var(--text-small)] text-foreground">{shade.name}</span>
                                  {isSelected && <Check className="size-3.5 text-accent shrink-0" />}
                                </div>
                                <span className="text-[11px] text-muted-foreground mt-0.5">{shade.desc}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </BlurReveal>
              )}

              {/* STEP 5: DISPLAY PERSONALIZED QUOTE & APPOINTMENT REQUEST FORM */}
              {step === 5 && (
                <BlurReveal key="step5" blur={false} y={30} duration={1.2} className="space-y-6">
                  <div>
                    <h3 className="text-[length:var(--text-h3)] text-foreground flex items-center gap-2">
                      <Check className="size-5 text-accent" /> Step 5: Instant Quote & Appointment Booking
                    </h3>
                    <p className="text-[length:var(--text-small)] text-muted-foreground mt-1">
                      Review your personalized total quote and select your preferred studio appointment slot.
                    </p>
                  </div>

                  {/* Calculated Quote Box */}
                  <div className="kit-card border border-dashed border-accent bg-accent/5 p-[clamp(1.25rem,2vw,1.75rem)] space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dashed border-border/60 pb-4">
                      <div>
                        <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground block">
                          Total Configuration Quote
                        </span>
                        <h4 className="text-3xl font-extrabold text-foreground mt-1">
                          {quoteResult.formattedPrice}
                        </h4>
                      </div>
                      {quoteResult.isEstimateOnly && (
                        <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent border border-accent/40 bg-accent/10 px-3 py-1">
                          {quoteResult.notes || "Pending shop confirmation"}
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[length:var(--text-small)] text-muted-foreground">
                      <div>
                        <span className="font-semibold text-foreground">Vehicle:</span> {selection.year} {selection.make} {selection.model} ({selection.bodyStyle.toUpperCase()})
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Film Line:</span> {getFilmLabel(selection.film)}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Glass Package:</span> {getWindowLabel(selection.windows)}
                      </div>
                      <div>
                        <span className="font-semibold text-foreground">Selected Shades:</span> Front Sides: {selection.shades.frontWindows || "35%"}, Rear Sides/Back: {selection.shades.rearWindows || "15%"}
                        {(selection.windows === "complete_vehicle" || selection.windows === "front_windshield" || selection.customWindows?.frontWindshield) && (
                          <>, Windshield: {selection.shades.frontWindshield || "70%"}</>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Appointment Details & Contact Inputs */}
                  <div className="space-y-4 pt-2">
                    <h4 className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent flex items-center gap-2">
                      <Calendar className="size-4" /> Schedule Preferred Appointment
                    </h4>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="app-date" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Preferred Date *
                        </label>
                        <input
                          id="app-date"
                          name="appointment_date"
                          type="date"
                          value={appointmentDate}
                          min={new Date().toISOString().split("T")[0]}
                          onChange={(e) => setAppointmentDate(e.target.value)}
                          required
                          className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="app-time" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Preferred Time Slot *
                        </label>
                        <select
                          id="app-time"
                          name="appointment_time"
                          value={appointmentTime}
                          onChange={(e) => setAppointmentTime(e.target.value)}
                          required
                          className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                        >
                          <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                          <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12:00 PM - 4:00 PM)</option>
                          <option value="Late Afternoon (4:00 PM - 6:00 PM)">Late Afternoon (4:00 PM - 6:00 PM)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="cust-name" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Full Name *
                        </label>
                        <input
                          id="cust-name"
                          name="customer_name"
                          type="text"
                          placeholder="Your Name"
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          required
                          className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="cust-email" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Email Address *
                        </label>
                        <input
                          id="cust-email"
                          name="customer_email"
                          type="email"
                          placeholder=""
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          required
                          className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="cust-phone" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                          Phone Number *
                        </label>
                        <input
                          id="cust-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder=""
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          required
                          className="w-full rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="cust-notes" className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                        Additional Notes / Special Instructions
                      </label>
                      <textarea
                        id="cust-notes"
                        name="customer_notes"
                        rows={3}
                        placeholder="e.g. Existing tint removal needed, specific shade preference..."
                        value={customerNotes}
                        onChange={(e) => setCustomerNotes(e.target.value)}
                        className="w-full resize-none rounded-[var(--radius)] border border-transparent bg-secondary px-[0.875rem] py-[0.75rem] text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-dashed focus:border-foreground/50"
                      />
                    </div>
                  </div>

                  {/* Studio Location Note */}
                  <div className="kit-card border border-dashed border-border p-4 flex flex-wrap items-center justify-between gap-2 text-[length:var(--text-small)] text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <MapPin className="size-4 text-accent shrink-0" />
                      <span>Huntington Beach, CA</span>
                    </div>
                    <span className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent font-semibold">
                      By Appointment Only • No Walk-Ins
                    </span>
                  </div>
                </BlurReveal>
              )}

              {/* Navigation Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-dashed border-border">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="btn-secondary"
                  >
                    <span className="btn-label flex items-center gap-1.5">
                      <ChevronLeft className="size-4" /> Back
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    disabled={!isStep1Valid}
                    className="btn-primary"
                  >
                    <span className="btn-label flex items-center gap-1.5">
                      Continue <ChevronRight className="size-4" />
                    </span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={form.sending}
                    className="btn-primary"
                  >
                    <span className="btn-label">
                      {form.sending ? "Submitting Request..." : form.failed ? "Try Again" : "Submit Quote & Book Appointment"}
                    </span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
