
export interface BirthdayMessage {
  text: string;
  tone: string;
}

export interface GiftIdea {
  title: string;
  description: string;
  reason: string;
}

export interface State {
  loading: boolean;
  message: string;
  giftIdeas: GiftIdea[];
  error: string | null;
}
