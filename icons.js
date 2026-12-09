/* أيقونات سَمْرة: بدل الإيموجيات، كل الأيقونات بخط واحد ونفس السماكة.
   أي إيموجي ينكتب داخل اللعبة يتحوّل تلقائيًا لأيقونته هنا (ما نحتاج نعدّل كل نص بيدنا). */
(function(){
const P={
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  xc:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  tick:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.2 9.6"/>',
  bolt:'<path d="M13.5 2.5L4.5 14h7l-1 7.5 9-11.5h-7z"/>',
  refresh:'<path d="M20 12a8 8 0 0 1-14.3 4.9M4 12a8 8 0 0 1 14.3-4.9"/><path d="M18.5 3v4.3h-4.3M5.5 21v-4.3h4.3"/>',
  shuffle:'<path d="M3 7h3.5c2.2 0 3.6 1 4.8 3l1.4 2.4c1.2 2 2.6 3 4.8 3H21M3 17h3.5c1.6 0 2.8-.5 3.8-1.6M14.2 8.6c1-1.1 2.2-1.6 3.8-1.6H21"/><path d="M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/>',
  medic:'<path d="M12 3l7.5 3v5.5c0 4.8-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.7-7.5-9.5V6z"/><path d="M12 9v6M9 12h6"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  music:'<path d="M9 18V5.5l11-2.5v12.5"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="15.5" r="2.5"/><path d="M9 9.5l11-2.5"/>',
  vol:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.4a8 8 0 0 1 0 11.2"/>',
  volLow:'<path d="M5 9.5h3.5L13 5.5v13l-4.5-4H5z"/><path d="M16.5 9.5a3.5 3.5 0 0 1 0 5"/>',
  mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  hush:'<circle cx="12" cy="12" r="9"/><path d="M8 15h8"/><path d="M10 15v-1.2M12 15v-1.2M14 15v-1.2"/><circle cx="9" cy="10" r=".9" fill="currentColor"/><circle cx="15" cy="10" r=".9" fill="currentColor"/>',
  shh:'<circle cx="11" cy="12" r="8.5"/><circle cx="8" cy="10" r=".9" fill="currentColor"/><circle cx="14" cy="10" r=".9" fill="currentColor"/><path d="M9 15.5h4"/><path d="M19.5 9v9"/>',
  detect:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.8-4.8"/><path d="M7.5 10.5s1.2-2 3-2 3 2 3 2-1.2 2-3 2-3-2-3-2z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  dagger:'<path d="M20 4c-.2 3.6-3 7.6-6.2 10.6l-4.4-4.4C12.4 7 16.4 4.2 20 4z"/><path d="M7.6 12l4.4 4.4M9.8 14.2L4.5 19.5"/><circle cx="4" cy="20" r="1"/>',
  trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4.5v1.5A3.5 3.5 0 0 0 8 11M17 6h2.5v1.5A3.5 3.5 0 0 1 16 11"/><path d="M12 14v3.5M8.5 21h7l-.8-3.5H9.3z"/>',
  mask:'<path d="M3 8.5c0-1 .8-1.5 1.8-1.5h14.4c1 0 1.8.5 1.8 1.5v2.2c0 3.2-2 5.3-4.6 5.3-1.8 0-3.1-1-4.4-3-1.3 2-2.6 3-4.4 3C5 16 3 13.9 3 10.7z"/><path d="M7 11.3c.6-.6 1.4-.8 2.2-.5M17 11.3c-.6-.6-1.4-.8-2.2-.5"/>',
  letters:'<path d="M8 3.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M16 3.5l3.5 2v4l-3.5 2-3.5-2v-4z"/><path d="M12 11.5l3.5 2v4l-3.5 2-3.5-2v-4z"/>',
  moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/><path d="M16.5 3.5v3M15 5h3"/>',
  sun:'<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>',
  ballot:'<path d="M4 13h16v7H4z"/><path d="M7 13V4h10v9"/><path d="M9.5 8.5l1.8 1.8 3.2-3.3"/>',
  spark:'<path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z"/><path d="M19 16l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7z"/>',
  dice:'<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><circle cx="8.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.2" fill="currentColor"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.2" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.2" fill="currentColor"/>',
  cart:'<path d="M3 4h2.5l2.2 11h10.8l2-7.5H6.6"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
  house:'<path d="M3.5 11L12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
  skull:'<path d="M12 3a8 8 0 0 0-8 8c0 2.8 1.4 4.6 3.4 5.6V20a1 1 0 0 0 1 1h7.2a1 1 0 0 0 1-1v-3.4c2-1 3.4-2.8 3.4-5.6a8 8 0 0 0-8-8z"/><circle cx="9" cy="11.5" r="1.7"/><circle cx="15" cy="11.5" r="1.7"/><path d="M10.5 21v-2.5M13.5 21v-2.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  party:'<path d="M4 20l4.5-12.5 8 8z"/><path d="M8.5 7.5l8 8"/><path d="M14 4.5c.4 1.3 0 2.3-1 3M19.5 10c-1.3-.4-2.3 0-3 1M17 3.5v2M20.5 7h-2M20 14.5l.8.8"/>',
  star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
  hands:'<path d="M2.5 11.5L6 8l3.5 1.5L12 8h3.5L21.5 13"/><path d="M9.5 9.5l-2 2.5a1.6 1.6 0 0 0 2.5 2l2-2 4 4a1.4 1.4 0 0 1-2 2l-1-1M13 17.5l-1 1a1.4 1.4 0 0 1-2-2M8.5 19l-1-1M2.5 11.5l3.5 3.5"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.8l1.6 2.4 2.8-.7.7 2.8 2.4 1.6-1.3 2.6 1.3 2.6-2.4 1.6-.7 2.8-2.8-.7L12 21.2l-1.6-2.4-2.8.7-.7-2.8L4.5 15.1l1.3-2.6-1.3-2.6 2.4-1.6.7-2.8 2.8.7z"/>',
  speak:'<path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z"/><path d="M8 9.5h8M8 12.5h5"/>',
  pad:'<path d="M7 7h10a4.5 4.5 0 0 1 4.4 5.4l-.9 4.4a2.6 2.6 0 0 1-4.5 1.2L14 16h-4l-2 2a2.6 2.6 0 0 1-4.5-1.2l-.9-4.4A4.5 4.5 0 0 1 7 7z"/><path d="M8 10v3.5M6.3 11.8h3.5"/><circle cx="15.5" cy="11" r=".9" fill="currentColor"/><circle cx="17.5" cy="13" r=".9" fill="currentColor"/>',
  full:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff:'<path d="M3 3l18 18"/><path d="M10.6 5.6c.5-.1.9-.1 1.4-.1 6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.9 3.7M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  door:'<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h9A1.5 1.5 0 0 1 17 4.5V21"/><path d="M3 21h18"/><circle cx="13.5" cy="12.5" r=".9" fill="currentColor"/><path d="M20 8v6"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14.2a4.8 4.8 0 0 0 8 0"/><circle cx="9" cy="9.8" r=".9" fill="currentColor"/><circle cx="15" cy="9.8" r=".9" fill="currentColor"/>',
  book:'<path d="M12 6.5C10 5 7.5 4.5 3.5 4.8v13.4c4-.3 6.5.2 8.5 1.8 2-1.6 4.5-2.1 8.5-1.8V4.8c-4-.3-6.5.2-8.5 1.7z"/><path d="M12 6.5V20"/>',
  scroll:'<path d="M7 4h11.5A2.5 2.5 0 0 1 21 6.5V8h-3"/><path d="M18 6.5V18a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 18v-1H14v1a2.5 2.5 0 0 0 2.5 2.5"/><path d="M7 4a2.5 2.5 0 0 0-2.5 2.5V17M9 9h6M9 12.5h5"/>',
  ban:'<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  up:'<path d="M7.5 10.5V20H4.5V10.5z"/><path d="M7.5 10.5L11 3.5c1.4 0 2.3 1 2 2.4l-.8 3.6h6a2 2 0 0 1 2 2.4l-1.4 6.2a2.5 2.5 0 0 1-2.5 1.9H7.5"/>',
  down:'<path d="M7.5 13.5V4H4.5v9.5z"/><path d="M7.5 13.5L11 20.5c1.4 0 2.3-1 2-2.4l-.8-3.6h6a2 2 0 0 0 2-2.4l-1.4-6.2A2.5 2.5 0 0 0 16.3 4H7.5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  pen:'<path d="M16.5 3.5l4 4L8 20H4v-4z"/><path d="M14 6l4 4"/>',
  menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
  save:'<path d="M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5z"/><path d="M7.5 3.5v5h8v-5M7.5 20.5v-6h9v6"/>',
  hand:'<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.6 7-6.4 7-2.4 0-3.9-1-5.2-2.8L3 14.6a1.5 1.5 0 0 1 2.4-1.8L8 15.5"/>',
  tv:'<rect x="2.5" y="6" width="19" height="13" rx="2.5"/><path d="M8 2.5L12 6l4-3.5M8 22h8"/>',
  puzzle:'<path d="M5 7h3.5a2.3 2.3 0 1 1 4.5 0H16.5v3.5a2.3 2.3 0 1 1 0 4.5V19H13a2.3 2.3 0 1 0-4.5 0H5v-3.5a2.3 2.3 0 1 0 0-4.5z"/>',
  key:'<circle cx="8" cy="15" r="4.5"/><path d="M11.2 11.8L20 3M16.5 6.5l3 3M14 9l2 2"/>',
  gift:'<rect x="3.5" y="8.5" width="17" height="4" rx="1"/><path d="M5 12.5V20h14v-7.5M12 8.5V20"/><path d="M12 8.5C10.5 5 7 4.5 7 6.6 7 8 9 8.5 12 8.5zM12 8.5c1.5-3.5 5-4 5-1.9 0 1.4-2 1.9-5 1.9z"/>',
  signal:'<path d="M5 19v-3M9.7 19v-6.5M14.3 19V9M19 19V5"/>',
  lock:'<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.8" r="1.3" fill="currentColor"/>',
  unlock:'<rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/><circle cx="12" cy="15.8" r="1.3" fill="currentColor"/>',
  bell:'<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>',
  hourglass:'<path d="M6.5 3h11M6.5 21h11"/><path d="M7.5 3v2.5a4.5 4.5 0 0 0 2 3.7L12 11l2.5-1.8a4.5 4.5 0 0 0 2-3.7V3"/><path d="M7.5 21v-2.5a4.5 4.5 0 0 1 2-3.7L12 13l2.5 1.8a4.5 4.5 0 0 1 2 3.7V21"/>',
  alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5"/><circle cx="12" cy="16.3" r=".9" fill="currentColor"/>',
  ghost:'<path d="M5 20.5V11a7 7 0 0 1 14 0v9.5l-2.4-1.8-2.3 1.8-2.3-1.8-2.3 1.8-2.3-1.8z"/><circle cx="9.5" cy="11" r=".9" fill="currentColor"/><circle cx="14.5" cy="11" r=".9" fill="currentColor"/>',
  sleep:'<path d="M17 15.5A7.5 7.5 0 1 1 8.5 6a6 6 0 0 0 8.5 9.5z"/><path d="M14 3h5l-5 5h5"/>',
  phone:'<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
  camera:'<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.5L9 4.5h6L16.5 7H19a1.5 1.5 0 0 1 1.5 1.5v10A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5z"/><circle cx="12" cy="13" r="3.5"/>',
  laptop:'<rect x="4.5" y="5" width="15" height="10.5" rx="1.5"/><path d="M2.5 19h19l-1.5-3.5H4z"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3z"/>',
  earth:'<circle cx="12" cy="12" r="9"/><path d="M5 6.5c1.8.5 2.3 1.8 2 3.3-.3 1.4.8 2.2 2 2.4 1.5.3 1.6 1.7 1 3-.6 1.2 0 2.7.8 3.6"/><path d="M15 3.6c-.6 1.3-.1 2.6 1.2 2.9 1.4.3 1.7 1.8 1.1 2.9-.5 1 .2 2.2 1.4 2.3h2.2M16 20c-.3-1.6.4-3 2-3.5"/>',
  rocket:'<path d="M14.5 4.5c2.5-1.3 4.6-1.5 5.5-1.5 0 .9-.2 3-1.5 5.5L13 14l-3-3z"/><path d="M10 11l-4-.5 3-3.5 4.5.5M13 14l.5 4-3.5 3-.5-4"/><circle cx="15.5" cy="8.5" r="1.4"/><path d="M6.5 15c-2 .5-3 2.5-3 5.5 3 0 5-1 5.5-3"/>',
  brain:'<path d="M12 5.5A3 3 0 0 0 6.5 4.6 3 3 0 0 0 4 9a3.3 3.3 0 0 0 0 5.4A3.2 3.2 0 0 0 7 19.4 3 3 0 0 0 12 19z"/><path d="M12 5.5A3 3 0 0 1 17.5 4.6 3 3 0 0 1 20 9a3.3 3.3 0 0 1 0 5.4 3.2 3.2 0 0 1-3 5A3 3 0 0 1 12 19z"/><path d="M12 5.5V19M8 9.5c1 0 2 .6 2 2M16 9.5c-1 0-2 .6-2 2M8.5 15h-1M15.5 15h1"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 2.9-1.5 4.6h-5L8 10.4z"/><path d="M12 7.5V3.2M16 10.4l4.2-1.3M14.5 15l2.6 3.6M9.5 15l-2.6 3.6M8 10.4L3.8 9.1"/>',
  micro:'<path d="M8.5 3.5l4 2.3-3.5 6-4-2.3z"/><path d="M10.7 4.8l1.5-2.6M7 10.8l-1.2 2"/><path d="M11 9.5a5.5 5.5 0 0 1 2.5 10.5M4 20.5h15M8 17.5h7"/>',
  flag:'<path d="M5 21V3.5"/><path d="M5 4h13.5l-2 4 2 4H5"/><path d="M9 4v8M12.8 4v8M5 8h13.5"/>',
  mosque:'<path d="M12 3.5v1.5M7.5 12a4.5 4.5 0 0 1 9 0"/><path d="M12 5c1.8 1.3 4.5 2.8 4.5 7H7.5c0-4.2 2.7-5.7 4.5-7z"/><path d="M5.5 21v-9h13v9M3 21h18M10.5 21v-4a1.5 1.5 0 0 1 3 0v4"/><path d="M3.5 21v-10l1-1.5 1 1.5"/><path d="M20.5 21v-10l-1-1.5-1 1.5"/>',
  dunes:'<path d="M2.5 18c3-4.5 6.5-6.5 10.5-6.5 3.2 0 6 1.4 8.5 4"/><path d="M2.5 20.5h19M8 18c2.2-1.9 4.7-2.6 7.5-2"/><circle cx="17" cy="6" r="2.5"/>',
  camel:'<path d="M2.5 9.2l1.4-2h2.4l1.2 1.2c.8 1.6 1.5 2.6 2.7 2.6.6-3.2 2-4.8 3.6-4.8s3 1.7 3.7 4.8c1.4.2 2.4 1.3 2.4 3.2"/><path d="M7.4 9.6c.1 2.6 1.2 4.6 3.4 5h7.3c1 0 1.7-.6 1.9-1.6M20 12.5l1 2.5"/><path d="M10.5 14.6V20.5M13.5 14.8V20.5M16 14.8V20.5M18.5 14.4V20.5"/>',
  pot:'<path d="M4 11h16v2.5a6.5 6.5 0 0 1-6.5 6.5h-3A6.5 6.5 0 0 1 4 13.5z"/><path d="M2.5 11h19M9 7.5c-.5-1 .5-2 0-3.5M12.5 7.5c-.5-1 .5-2 0-3.5M16 7.5c-.5-1 .5-2 0-3.5"/>',
  car:'<path d="M3 15.5v-2.8L5.5 11l2.4-3.6A2 2 0 0 1 9.6 6.5h4.2a2 2 0 0 1 1.5.7L18.5 11l1.8.4a1.6 1.6 0 0 1 1.2 1.6v2.5H19"/><path d="M15.4 15.5H8.6M5 15.5H3"/><circle cx="6.8" cy="15.8" r="1.9"/><circle cx="17.2" cy="15.8" r="1.9"/><path d="M5.5 11h13M11.5 6.5V11"/>',
  pin:'<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.5"/>',
  coins:'<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 15.3v2.2c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5c0-1.4-2.5-2.5-5.5-2.5"/><path d="M9.5 15.3c1.2.6 3.4.9 5.5.9 3 0 5.5-1.1 5.5-2.5"/>',
  helmet:'<path d="M4 16a8 8 0 0 1 16 0"/><path d="M2.5 16h19v2.5h-19zM10 8.5V5h4v3.5"/>',
  palette:'<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 1.5-2.2-.6-1.4.2-2.8 1.7-2.8H17a4 4 0 0 0 4-4c0-5-4-9-9-9z"/><circle cx="7.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="10" cy="7.3" r="1.2" fill="currentColor"/><circle cx="15" cy="7.5" r="1.2" fill="currentColor"/>',
  sofa:'<path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 12.5a2 2 0 0 1 4 0V15h10v-2.5a2 2 0 0 1 4 0V18H3z"/><path d="M5 18v2M19 18v2"/>',
  shock:'<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.5" r="1.4"/><circle cx="15" cy="9.5" r="1.4"/><ellipse cx="12" cy="15.5" rx="2" ry="2.6"/>',
  sweat:'<circle cx="12" cy="12" r="9"/><path d="M8 14.2a4.8 4.8 0 0 0 8 0"/><path d="M8 10h2M14 10h2"/><path d="M18.5 4.5s1.6 2 1.6 3a1.6 1.6 0 0 1-3.2 0c0-1 1.6-3 1.6-3z"/>',
  play:'<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
  film:'<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><path d="M3 9h18M3 15h18M8 4.5v4.5M16 4.5v4.5M8 15v4.5M16 15v4.5"/>',
  next:'<path d="M5 6l7 6-7 6z"/><path d="M12 6l7 6-7 6z"/><path d="M20 5.5v13"/>',
  watch:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M10 2.5h4M18.5 6.5l1.5-1.5"/>',
  alarm:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9.5V13l2.5 2M4 5.5l3-2.5M20 5.5l-3-2.5"/>',
  dot:'<circle cx="12" cy="12" r="7.5" fill="currentColor" stroke="none"/>'
};
/* الإيموجي ← الأيقونة (ولون خاص لو يحتاج) */
const MAP={'✕':'x','✖':'x','✗':'xc','❌':'xc','✓':'tick','✔':'tick','✅':'check','⚡':'bolt','🔄':'refresh','🔁':'refresh','🔀':'shuffle',
 '🩺':'medic','🎯':'target','🎵':'music','🔈':'volLow','🔊':'vol','🔇':'mute','🤐':'hush','🤫':'shh','🕵':'detect','🔎':'detect','🔍':'search',
 '🔪':'dagger','🏆':'trophy','🫣':'mask','🎭':'mask','🔠':'letters','🔤':'letters','🌙':'moon','☀':'sun','🗳':'ballot','✨':'spark','🙌':'spark','🎲':'dice',
 '🛒':'cart','🏠':'house','💀':'skull','➕':'plus','🎉':'party','⭐':'star','🤝':'hands','⚙':'gear','🗣':'speak','🎮':'pad','⛶':'full','👀':'eye',
 '🙈':'eyeOff','🚪':'door','😄':'smile','📖':'book','📜':'scroll','🚫':'ban','⛔':'ban','👍':'up','👎':'down','🎙':'mic','✍':'pen','☰':'menu','💾':'save',
 '👋':'hand','📺':'tv','🧩':'puzzle','🔑':'key','🎁':'gift','📶':'signal','🔒':'lock','🔓':'unlock','🔔':'bell','⏳':'hourglass','😱':'shock','😬':'alert',
 '😅':'sweat','👻':'ghost','😴':'sleep','📱':'phone','📷':'camera','💻':'laptop','🌍':'earth','🌐':'globe','🚀':'rocket','🧠':'brain','⚽':'ball',
 '🔬':'micro','🏁':'flag','🕌':'mosque','🏜':'dunes','🐪':'camel','🍲':'pot','🍛':'pot','🏎':'car','📍':'pin','💰':'coins','👷':'helmet','🎨':'palette',
 '🛋':'sofa','▶':'play','🎬':'film','⏭':'next','⏱':'watch','⏰':'alarm','🟠':'dot:#ff9a3c','🟢':'dot:#3ddc84'};
const svg=(k,col)=>`<svg class="ei ei-${k}" viewBox="0 0 24 24" aria-hidden="true"${col?` style="color:${col}"`:''}>${P[k]}</svg>`;
const RE=/(\p{Extended_Pictographic}|[✕✖✗✓✔☰⛶▶])[️‍]*/gu;
const look=ch=>{const v=MAP[ch.replace(/[️‍]/g,'')];if(!v)return null;const[k,c]=v.split(':');return P[k]?{k,c}:null};
const SKIP=/^(SCRIPT|STYLE|TEXTAREA|INPUT|TITLE|svg|SVG)$/;
function fixText(n){
  const t=n.nodeValue;if(!t||!RE.test(t))return;RE.lastIndex=0;
  const par=n.parentNode;if(!par||SKIP.test(par.nodeName)||par.closest&&par.closest('svg,[contenteditable]'))return;
  if(par.nodeName==='OPTION'){n.nodeValue=t.replace(RE,'').replace(/\s{2,}/g,' ').trim();return}
  const f=document.createDocumentFragment();let last=0,m,any=false;
  while((m=RE.exec(t))){const ic=look(m[0]);if(!ic)continue;any=true;
    if(m.index>last)f.append(t.slice(last,m.index));
    const s=document.createElement('span');s.className='eiw';s.innerHTML=svg(ic.k,ic.c);f.append(s.firstChild);last=m.index+m[0].length}
  RE.lastIndex=0;if(!any)return;
  if(last<t.length)f.append(t.slice(last));const made=[...f.childNodes].filter(x=>x.nodeName==="svg");par.replaceChild(f,n);
  if(par.isConnected&&parseFloat(getComputedStyle(par).fontSize)>=40)made.forEach(s=>s.classList.add("big"));
}
function scan(root){
  if(root.nodeType===3)return fixText(root);
  if(root.nodeType!==1||SKIP.test(root.nodeName))return;
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(fixText);
}
window.SICON={svg:(k,c)=>P[k]?svg(k,c):'',scan};
function start(){
  scan(document.body);
  new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')fixText(m.target);else m.addedNodes.forEach(scan)}})
    .observe(document.body,{childList:true,subtree:true,characterData:true});
}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
})();
