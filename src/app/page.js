
import Banner from "@/components/home/Banner";
import LatestWork from "@/components/home/LatestWork";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rabiul Hossain",
  url: "https://portfolio-three-neon-phdz3voyrj.vercel.app",
  jobTitle: "Full-Stack Developer",
  address: {
    "@type": "PostalAddress",
    addressCountry: "BD",
  },
  sameAs: [
    "https://github.com/Rabiul-Hossain5761",
  ],
};

export default function Home() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Banner />
      <LatestWork />
    </div>
  );
}
