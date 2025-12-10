export interface Video {
  id: string;
  title: string;
  thumbnail: string;
  channelName: string;
  channelAvatar: string;
  views: string;
  timestamp: string;
  duration: string;
  description: string;
  category: string;
}

export enum ViewState {
  HOME = 'HOME',
  SHORTS = 'SHORTS',
  SUBSCRIPTIONS = 'SUBSCRIPTIONS',
  LIBRARY = 'LIBRARY'
}

export interface VideoInsight {
  summary: string;
  tags: string[];
  sentiment: string;
}