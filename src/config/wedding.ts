export const wedding = {
  bride: 'Riya', groom: 'Krish', monogram: 'KR', date: '20 February 2027',
  dateISO: '2027-02-20T19:30:00+05:30', venue: 'The Royal Palace, Udaipur',
  maps: 'https://maps.google.com/?q=Udaipur,Rajasthan',
  ceremonies: [
    { id:'engagement', kicker:'The First Promise', title:'Ring Ceremony', date:'18 February 2027', time:'6:00 PM onwards', place:'Royal Palace, Udaipur', image:'/images/engagement.png', video:'/videos/engagement-motion.mp4', tone:'rose' },
    { id:'haldi', kicker:'Sunshine, Smiles & Haldi', title:'Haldi Ceremony', date:'19 February 2027', time:'10:00 AM onwards', place:'The Royal Courtyard', image:'/images/haldi.png', video:'/videos/haldi-motion.mp4', tone:'yellow' },
    { id:'sangeet', kicker:'A Night of Music & Magic', title:'Sangeet Ceremony', date:'19 February 2027', time:'7:00 PM onwards', place:'The Royal Ballroom', image:'/images/sangeet-night.png', video:'/videos/sangeet-twirl.mp4', tone:'blue' },
    { id:'mehendi', kicker:'Mehendi Hai Rachne Wali', title:'Mehendi Ceremony', date:'19 February 2027', time:'3:00 PM onwards', place:'The Royal Garden', image:'/images/mehendi.png', video:'/videos/mehendi-motion.mp4', tone:'green' },
    { id:'wedding', kicker:'Two Hearts. One Soul.', title:'॥ शुभ विवाह ॥', date:'20 February 2027', time:'7:30 PM onwards', place:'Royal Palace, Udaipur', image:'/images/wedding.png', video:'/videos/wedding-varmala.mp4', tone:'red' }
  ]
} as const;
