export type Language = 'el' | 'en';

export interface Content {
  nav: {
    home: string;
    about: string;
    expertise: string;
    faq: string;
    contact: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  availability: {
    title: string;
    description: string;
    label: string;
  };
  expertise: {
    title: string;
    immigration: {
      title: string;
      desc: string;
    };
    criminal: {
      title: string;
      desc: string;
    };
    family: {
      title: string;
      desc: string;
    };
  };
  approach: {
    title: string;
    steps: {
      title: string;
      desc: string;
    }[];
  };
  footer: {
    location: string;
    phone: string;
    rights: string;
  };
}
