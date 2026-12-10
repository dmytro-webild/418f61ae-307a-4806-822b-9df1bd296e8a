import HeroDotField from "@/components/sections/hero/HeroDotField";
import ServicesDotCells from "@/components/sections/features/ServicesDotCells";
import PricingTiltColumns from "@/components/sections/pricing/PricingTiltColumns";
import GalleryHalftoneRail from "@/components/sections/gallery/GalleryHalftoneRail";
import FaqCellRows from "@/components/sections/faq/FaqCellRows";
import ContactSplitCell from "@/components/sections/contact/ContactSplitCell";
import QuoteCalculator from "@/components/sections/quote/QuoteCalculator";
import LoaderFrameDraw from "@/components/loaders/LoaderFrameDraw";

export default function HomePage() {
  return (
    <>
      <LoaderFrameDraw
        introDelay={1}
      />

      <div id="hero" data-webild-section="HeroDotField" data-webild-section-id="HeroDotField-1" data-section="hero" data-scene>
        <HeroDotField
          tag={{
            text: "By appointment only",
            href: "#calculator"
          }}
          title="Premium shade. Pure comfort."
          description="Premium automotive window tinting in Huntington Beach. Heat rejection and UV protection."
          primaryButton={{
            text: "Get My Quote",
            href: "#calculator"
          }}
          secondaryButton={{
            text: "Book Appointment",
            href: "#calculator"
          }}
          introDelay={1}
        />
      </div>

      <div id="services" data-webild-section="ServicesDotCells" data-webild-section-id="ServicesDotCells-1" data-section="services">
        <ServicesDotCells
          title="Engineered for clarity and comfort"
          items={[
            {
              title: "Carbon Window Tint",
              description: "Deep non-reflective dark finish with 99% UV protection and lasting daily privacy.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796898274538-pu8lr31k.jpg",
              imageAlt: "Carbon Window Tint on orange sports car",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "3M Ceramic IR Tint",
              description: "Maximum infrared heat rejection with zero signal interference for peak cabin comfort.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796898129372-so04i94g.jpg?_wi=1",
              imageAlt: "3M Ceramic IR window tint on blue sports car",
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingTiltColumns" data-webild-section-id="PricingTiltColumns-1" data-section="pricing">
        <PricingTiltColumns
          label="Film Packages"
          title="Select Your Window Film Package"
          description="High-performance Carbon and Ceramic IR films engineered for comfort, privacy, and heat protection."
          items={[
            {
              title: "Carbon Film",
              description: "Enhanced privacy and UV protection with a sleek matte finish.",
              freeLabel: "Custom Quote",
              features: [
                "Enhanced privacy",
                "99% UV protection",
                "Clean dark appearance",
                "Affordable performance",
                "No signal interference"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "3M Ceramic IR",
              description: "Advanced infrared heat rejection for peak climate control and driving clarity.",
              freeLabel: "Custom Quote",
              features: [
                "Advanced heat rejection",
                "Infrared rejection",
                "99% UV protection",
                "Superior driving comfort",
                "No signal interference"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            },
            {
              title: "Full Vehicle",
              description: "Complete window tinting coverage engineered specifically for luxury automotive glass.",
              freeLabel: "Custom Quote",
              features: [
                "Carbon or Ceramic IR",
                "Side glass and rear window",
                "99% UV protection",
                "By appointment only",
                "Custom computer-cut fit"
              ],
              button: {
                text: "Get My Quote",
                href: "#calculator"
              }
            }
          ]}
        />
      </div>

      <div id="calculator" data-webild-section="QuoteCalculator" data-webild-section-id="QuoteCalculator-1" data-section="quote">
        <QuoteCalculator />
      </div>

      <div id="gallery" data-webild-section="GalleryHalftoneRail" data-webild-section-id="GalleryHalftoneRail-1" data-section="gallery" data-scene>
        <GalleryHalftoneRail
          label="Installation Gallery"
          title="Automotive tinting showcase"
          description="Completed window film installations for luxury and performance vehicles."
          items={[
            {
              title: "3M Ceramic IR Tint",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796898129372-so04i94g.jpg?_wi=2",
              imageAlt: "3M Ceramic IR window tint on blue sports car"
            },
            {
              title: "Full Carbon Tint Finish",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796898274538-pu8lr31k.jpg?_wi=2",
              imageAlt: "Carbon Window Tint on orange sports car"
            },
            {
              title: "Precision Coupe Finish",
              imageSrc: "https://img.b2bpic.net/free-photo/bike-shop-with-shop-assistant_23-2148138793.jpg",
              imageAlt: "Bike shop with shop assistant"
            },
            {
              title: "IR Heat Rejection Glass",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-black-new-car-with-doors-opened_23-2148332902.jpg",
              imageAlt: "Front view black new car with doors opened"
            },
            {
              title: "Custom Shade Application",
              imageSrc: "https://img.b2bpic.net/free-photo/man-working-car-detailing-coating-car_1303-30600.jpg",
              imageAlt: "Man working car detailing and coating car"
            },
            {
              title: "Precision Seamless Fit",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-car-care-process_23-2149193145.jpg",
              imageAlt: "Close up on car care process"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqCellRows" data-webild-section-id="FaqCellRows-1" data-section="faq">
        <FaqCellRows
          title="Before you book."
          items={[
            {
              title: "Where are window tinting installations performed?",
              description: "All installations are performed at our dust-controlled studio located in Huntington Beach, CA to guarantee clean, flawless, bubble-free results."
            },
            {
              title: "Can I walk in for a quote or tint installation?",
              description: "We operate strictly by appointment only so every vehicle receives dedicated studio time and complete care. We do not accept walk-ins."
            },
            {
              title: "What is the legal window tint limit in California?",
              description: "California law permits 70% VLT on front side windows when paired with factory glass, while rear side and rear windows can be as dark as desired. We help you choose compliant films."
            },
            {
              title: "What is the difference between Carbon and 3M Ceramic IR film?",
              description: "Carbon tint delivers enhanced privacy and 99% UV protection with a sleek dark look, whereas 3M Ceramic IR film adds high-performance heat and infrared rejection without electronic signal interference."
            },
            {
              title: "How do I schedule an appointment for my vehicle?",
              description: "Use our online Quote Calculator & Booking tool above, or email us at octint.US@Gmail.com. All service visits require advance appointment confirmation."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactSplitCell" data-webild-section-id="ContactSplitCell-1" data-section="contact">
        <ContactSplitCell
          title="Questions or custom inquiries?"
          address="Huntington Beach, CA"
          submitText="Send message"
          successText="Thank you. We will reply to your inquiry shortly."
          imageSrc="https://img.b2bpic.net/free-photo/young-black-auto-mechanic-manager-discussing-about-car-breakdown-repair-workshop_637285-4241.jpg"
          imageAlt="Young black auto mechanic and manager discussing about car breakdown in repair workshop"
          sendingText="Submitting..."
          errorText="Unable to submit. Please try again."
          labels={{
            name: "Full Name",
            email: "Email Address",
            phone: "Phone Number",
            company: "Vehicle Model",
            message: "Inquiry or Notes"
          }}
        />
      </div>
    </>
  );
}
