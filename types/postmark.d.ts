import "react";

declare global {
  interface Window {
    paintCover?: (canvas: HTMLCanvasElement, index: number) => Promise<void>;
  }
}

export interface PostmarkWriterElement extends HTMLElement {
  onSend?: (payload: {
    text: string;
    signature: string;
    theme: number;
  }) => Promise<void>;
  paper?: HTMLTextAreaElement;
  theme?: (index: number) => void;
}

export interface PostmarkReaderElement extends HTMLElement {
  notes: { text: string; theme: number }[];
  index: number;
  render?: () => void;
}

export interface PostmarkWallElement extends HTMLElement {
  count: number;
  themes?: number[];
}

export interface PostmarkInboxElement extends HTMLElement {
  letters: {
    id: string;
    sender: string;
    text: string;
    theme: number;
    opened: boolean;
  }[];
}

export interface PostmarkArchiveElement extends HTMLElement {
  notes: { id?: string; text: string; theme: number; star?: boolean }[];
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "postmark-writer": React.DetailedHTMLProps<
        React.HTMLAttributes<PostmarkWriterElement> & {
          recipient?: string;
          theme?: string;
        },
        PostmarkWriterElement
      >;
      "postmark-reader": React.DetailedHTMLProps<
        React.HTMLAttributes<PostmarkReaderElement> & { recipient?: string },
        PostmarkReaderElement
      >;
      "postmark-wall": React.DetailedHTMLProps<
        React.HTMLAttributes<PostmarkWallElement> & {
          until?: string;
          "show-all"?: string;
        },
        PostmarkWallElement
      >;
      "postmark-inbox": React.DetailedHTMLProps<
        React.HTMLAttributes<PostmarkInboxElement> & {
          recipient?: string;
          "hide-header"?: string;
        },
        PostmarkInboxElement
      >;
      "postmark-ideas": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      >;
      "postmark-draft": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          for?: string;
          "link-id"?: string;
        },
        HTMLElement
      >;
      "postmark-archive": React.DetailedHTMLProps<
        React.HTMLAttributes<PostmarkArchiveElement>,
        PostmarkArchiveElement
      >;
      "postmark-invite": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          "public-url"?: string;
          recipient?: string;
          "default-question"?: string;
        },
        HTMLElement
      >;
    }
  }
}
