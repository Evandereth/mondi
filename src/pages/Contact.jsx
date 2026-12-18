import PageHero from "../components/ui/PageHero";
import Wrap from "../components/ui/Wrap";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import MapBlock from "../components/contact/MapBlock";

export default function Contact() {
  return (
    <>
      <PageHero
        crumb="Contact"
        title="Contact Us"
        sub="Tell us about your project or supply requirement and our team will get back to you."
      />
      <section className="py-20 md:py-24">
        <Wrap>
          <div className="grid gap-12 lg:grid-cols-[1.25fr_.75fr]">
            <ContactForm />
            <ContactInfo />
          </div>
          <MapBlock />
        </Wrap>
      </section>
    </>
  );
}
