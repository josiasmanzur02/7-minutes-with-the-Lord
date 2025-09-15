import { PrayerType } from '@/types/prayer';

export interface PrayerCategory {
  type: PrayerType;
  title: string;
  defaultMinutes: number;
  defaultSeconds: number;
  scripture: {
    reference: string;
    text: string;
  };
}

export const prayerCategories: PrayerCategory[] = [
  {
    type: 'call',
    title: "Call on the Lord's Name",
    defaultMinutes: 0,
    defaultSeconds: 30,
    scripture: {
      reference: 'Romans 10:12',
      text: 'For there is no distinction between Jew and Greek; for the same Lord is Lord of all, abounding in riches to all who call upon Him.'
    }
  },
  {
    type: 'pray',
    title: 'Pray',
    defaultMinutes: 1,
    defaultSeconds: 0,
    scripture: {
      reference: 'Philippians 4:6',
      text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God'
    }
  },
  {
    type: 'pray-read',
    title: 'Pray-Read',
    defaultMinutes: 2,
    defaultSeconds: 30,
    scripture: {
      reference: 'Romans 10:12',
      text: 'Rejoicing in hope, enduring in tribulation, persevering in prayer.'
    }
  },
  {
    type: 'confession',
    title: 'Confession',
    defaultMinutes: 1,
    defaultSeconds: 0,
    scripture: {
      reference: '1 John 1:9',
      text: 'If we confess our sins, He is faithful and righteous to forgive us our sins and cleanse us from all unrighteousness.'
    }
  },
  {
    type: 'consecration',
    title: 'Consecration',
    defaultMinutes: 0,
    defaultSeconds: 30,
    scripture: {
      reference: 'Romans 12:1',
      text: 'I beseech you therefore, brothers, by the compassions of God, to present your bodies a living sacrifice, holy, well pleasing to God, which is your rational service.'
    }
  },
  {
    type: 'thanks',
    title: 'Give Thanks',
    defaultMinutes: 0,
    defaultSeconds: 30,
    scripture: {
      reference: 'Philippians 4:6',
      text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God'
    }
  },
  {
    type: 'petition',
    title: 'Petition',
    defaultMinutes: 1,
    defaultSeconds: 0,
    scripture: {
      reference: 'Philippians 4:6',
      text: 'In nothing be anxious, but in everything, by prayer and petition with thanksgiving, let your requests be made known to God'
    }
  }
];

export const quotes = [
  {
    text: "He who began in you a good work will complete it.",
    reference: "Philippians 1:6"
  },
  {
    text: "But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
    reference: "Isaiah 40:31"
  }
];