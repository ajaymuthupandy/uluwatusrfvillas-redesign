import Footer, { type Tone } from "./Footer";

/** Every page declares the tone of its final section; the footer continues that surface. */
export default function PageShell({ footerTone, children }: { footerTone: Tone; children: React.ReactNode }) {
  return (
    <>
      <main>{children}</main>
      <Footer tone={footerTone} />
    </>
  );
}
