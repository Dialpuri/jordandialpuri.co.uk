/**
 * What each page puts in <head> for search engines and link previews: title,
 * description, canonical URL, Open Graph and Twitter cards, and the JSON-LD
 * structured data. Read by the page files in src/app (see src/metadata.ts).
 */

export interface PageHead {
  /** The page's URL path, with a trailing slash, e.g. "/coot/commands/". */
  path: string;
  title: string;
  /** The meta description. */
  description: string;
  /** The Open Graph and Twitter description, when it differs. */
  socialDescription?: string;
  openGraphType: "profile" | "website";
  /** Absolute URL of the Open Graph and Twitter image. */
  image: string;
  /** "summary_large_image" for a wide 1200 x 630 image; defaults to "summary". */
  twitterCard?: "summary" | "summary_large_image";
  /** schema.org JSON-LD for the page. */
  structuredData: Record<string, unknown>;
}

export const siteUrl = "https://jordandialpuri.co.uk";

const author = {
  "@type": "Person",
  name: "Jordan Dialpuri",
  url: "https://jordandialpuri.co.uk/",
};

const website = {
  "@type": "WebSite",
  name: "Jordan Dialpuri",
  url: "https://jordandialpuri.co.uk/",
};

const coot = {
  "@type": "SoftwareApplication",
  name: "Coot",
  applicationCategory: "ScientificApplication",
  operatingSystem: "Linux, macOS, Windows",
  url: "https://www2.mrc-lmb.cam.ac.uk/personal/pemsley/coot/",
  sameAs: "https://github.com/pemsley/coot",
};

function breadcrumbs(trail: [name: string, url: string][]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, url], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: url,
    })),
  };
}

const homeCrumb: [string, string] = ["Home", "https://jordandialpuri.co.uk/"];
const cootCrumb: [string, string] = [
  "Coot",
  "https://jordandialpuri.co.uk/coot/",
];

const homeDescription =
  "Postdoctoral scientist at the MRC LMB, developing machine learning and software for structural biology, including Coot, NucleoFind, Sails and Privateer.";

export const homeHead: PageHead = {
  path: "/",
  title: "Jordan Dialpuri — Machine learning for structural biology",
  description: homeDescription,
  socialDescription:
    "Postdoctoral scientist at the MRC Laboratory of Molecular Biology. I develop machine learning methods and software for macromolecular structure determination.",
  openGraphType: "profile",
  image: "https://jordandialpuri.co.uk/og-image.png",
  twitterCard: "summary_large_image",
  structuredData: {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jordan Dialpuri",
    url: "https://jordandialpuri.co.uk",
    image: "https://jordandialpuri.co.uk/memoji.png",
    jobTitle: "Postdoctoral Scientist",
    worksFor: {
      "@type": "Organization",
      name: "MRC Laboratory of Molecular Biology",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of York",
    },
    knowsAbout: [
      "Machine learning",
      "Deep learning",
      "Scientific software engineering",
      "C++",
      "Python",
      "Structural biology",
      "X-ray crystallography",
    ],
    sameAs: [
      "https://github.com/Dialpuri",
      "https://scholar.google.com/citations?hl=en&user=xz6r-DMAAAAJ",
      "https://linkedin.com/in/jordan-dialpuri",
      "https://orcid.org/0000-0002-6205-2661",
    ],
  },
};

const presentationsDescription =
  "Slides from talks and workshop lectures given by Jordan Dialpuri on automated model building, Coot and Moorhen, available to download as PDFs.";

export const presentationsHead: PageHead = {
  path: "/presentations/",
  title: "Presentations — Jordan Dialpuri",
  description: presentationsDescription,
  socialDescription:
    "Slides from talks and workshop lectures on automated model building, Coot and Moorhen, available to download as PDFs.",
  openGraphType: "website",
  image: "https://jordandialpuri.co.uk/memoji.png",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Presentations",
        url: "https://jordandialpuri.co.uk/presentations/",
        description: presentationsDescription,
        inLanguage: "en-GB",
        author,
        isPartOf: website,
      },
      breadcrumbs([
        homeCrumb,
        ["Presentations", "https://jordandialpuri.co.uk/presentations/"],
      ]),
    ],
  },
};

const cootOverviewDescription =
  "The command terminal I have been developing for Coot: short English phrases for model building, refinement and validation, with plain-English selections.";

export const cootOverviewHead: PageHead = {
  path: "/coot/",
  title: "Coot command terminal — Jordan Dialpuri",
  description: cootOverviewDescription,
  openGraphType: "website",
  image: "https://jordandialpuri.co.uk/memoji.png",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: "Coot command terminal",
        url: "https://jordandialpuri.co.uk/coot/",
        description: cootOverviewDescription,
        inLanguage: "en-GB",
        author,
        isPartOf: website,
        about: coot,
      },
      breadcrumbs([homeCrumb, cootCrumb]),
    ],
  },
};

const cootSelectionsDescription =
  "A guide to the plain-English selection language of Coot's command terminal, such as residues near the ligand or Ramachandran outliers in chain B.";

export const cootSelectionsHead: PageHead = {
  path: "/coot/selections/",
  title: "Selections in Coot — Jordan Dialpuri",
  description: cootSelectionsDescription,
  openGraphType: "website",
  image: "https://jordandialpuri.co.uk/memoji.png",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        name: "Selections in Coot",
        url: "https://jordandialpuri.co.uk/coot/selections/",
        description: cootSelectionsDescription,
        inLanguage: "en-GB",
        author,
        isPartOf: website,
        headline: "Selections in Coot",
        about: coot,
      },
      breadcrumbs([
        homeCrumb,
        cootCrumb,
        ["Selections", "https://jordandialpuri.co.uk/coot/selections/"],
      ]),
    ],
  },
};

const cootCommandsDescription =
  "Every command understood by Coot's command terminal, generated directly from the Coot source code, with the command lists of earlier Coot releases.";

export const cootCommandsHead: PageHead = {
  path: "/coot/commands/",
  title: "Coot command reference — Jordan Dialpuri",
  description: cootCommandsDescription,
  openGraphType: "website",
  image: "https://jordandialpuri.co.uk/memoji.png",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        name: "Coot command reference",
        url: "https://jordandialpuri.co.uk/coot/commands/",
        description: cootCommandsDescription,
        inLanguage: "en-GB",
        author,
        isPartOf: website,
        headline: "Coot command reference",
        about: coot,
      },
      breadcrumbs([
        homeCrumb,
        cootCrumb,
        ["Commands", "https://jordandialpuri.co.uk/coot/commands/"],
      ]),
    ],
  },
};

const cootTutorialDescription =
  "Coot 1 Tutorial 1, rewritten so that every step is a command typed into Coot's command terminal, with Coot's reply to each.";

export const cootTutorialHead: PageHead = {
  path: "/coot/tutorial/",
  title: "The Coot tutorial, in commands — Jordan Dialpuri",
  description: cootTutorialDescription,
  openGraphType: "website",
  image: "https://jordandialpuri.co.uk/memoji.png",
  structuredData: {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        name: "The Coot tutorial, in commands",
        url: "https://jordandialpuri.co.uk/coot/tutorial/",
        description: cootTutorialDescription,
        inLanguage: "en-GB",
        author,
        isPartOf: website,
        headline: "The Coot tutorial, in commands",
        about: coot,
      },
      breadcrumbs([
        homeCrumb,
        cootCrumb,
        ["Tutorial", "https://jordandialpuri.co.uk/coot/tutorial/"],
      ]),
    ],
  },
};
