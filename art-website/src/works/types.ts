export type WorkLink = { label: string; href: string };

export type BodyBlock =
  | { type: "text"; title: string; paragraphs: string[] }
  | { type: "line"; title: string; paragraphs: string[] }
  | { type: "img"; file: string; alt: string; cap?: string }
  | { type: "pair"; files: [string, string]; alts?: [string, string]; cap?: string }
  | { type: "row"; files: string[]; alts?: string[]; cap?: string }
  | {
      type: "slider";
      files: string[];
      alts?: string[];
      captions?: (string | null)[];
      title?: string;
      subtitle?: string;
      cap?: string;
    }
  | {
      type: "vid";
      vimeo: string;
      poster: string;
      title: string;
      duration: string;
      cap?: string;
      hoverPlay?: boolean;
    }
  | {
      type: "three";
      items: { file: string; vimeo: string; label: string; n: string }[];
    };

/** One work = one record. The grid and the page both read this. */
export type WorkRecord = {
  slug: string;
  title: string;
  year: string;
  medium: string;
  cover: string;
  coverAlt?: string;
  href: string;
  group?: string;
  external?: boolean;
  url?: string;
  order?: number;
  lead: string;
  spec: [string, string][];
  credits: string;
  links?: WorkLink[];
  about?: { title?: string; paragraphs: string[] };
  blocks: BodyBlock[];
  history: [string, string, string][];
};
