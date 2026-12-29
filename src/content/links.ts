// Every external URL on the site. An empty string renders a disabled
// "link coming soon" placeholder, so nothing silently points nowhere.
export const links = {
  whatsappCommunity: 'https://chat.whatsapp.com/DC1b41N5Uhl6cqADb8ZNKB',
  // Ikon Pass app (Day Activities > Ikon Pass tip)
  ikonAppApple: 'https://apps.apple.com/us/app/ikon-pass/id1482191120',
  ikonAppGoogle: 'https://play.google.com/store/apps/details?id=com.alterramtnco.ikonpass&hl=en_US&pli=1',
  whatsappGroupLessons:'https://chat.whatsapp.com/H4pu5j1WMKj7lWIbzrack9?mode=gi_t', // Ski/Snowboard Group Lesson chat (Lessons tab note)
  limelight: 'https://www.limelighthotels.com/mammoth?gclsrc=aw.ds&gad_source=1&gad_campaignid=23168276798&gbraid=0AAAABAh9F58rqtaMgypuPaQm5tXXJK3vp&gclid=CjwKCAjwx-zHBhBhEiwA7Kjq613WaDDFzOent2pRemttNZYVXP_hCZcXkJ40bTgFjKJSNhu9Wqsd7RoCtMQQAvD_BwE',
  // Directions by hotel name (no street address needed); each opens the maps app on phones
  limelightAppleMaps: 'https://maps.apple.com/?daddr=Limelight+Hotel+Mammoth+Lakes+CA',
  limelightGoogleMaps: 'https://www.google.com/maps/dir/?api=1&destination=Limelight+Hotel+Mammoth+Lakes+CA',
  // Directions to the Mammoth Mountain lodges, also by name
  canyonLodgeAppleMaps: 'https://maps.apple.com/?daddr=Canyon+Lodge+Mammoth+Lakes+CA',
  canyonLodgeGoogleMaps: 'https://www.google.com/maps/dir/?api=1&destination=Canyon+Lodge+Mammoth+Lakes+CA',
  mainLodgeAppleMaps: 'https://maps.apple.com/?daddr=Main+Lodge+Mammoth+Mountain+Mammoth+Lakes+CA',
  mainLodgeGoogleMaps: 'https://www.google.com/maps/dir/?api=1&destination=Main+Lodge+Mammoth+Mountain+Mammoth+Lakes+CA',
  eagleLodgeAppleMaps: 'https://maps.apple.com/?daddr=Eagle+Lodge+Mammoth+Lakes+CA',
  eagleLodgeGoogleMaps: 'https://www.google.com/maps/dir/?api=1&destination=Eagle+Lodge+Mammoth+Lakes+CA',
  limelightLounge:'https://www.limelighthotels.com/mammoth/dining',
  limelightAmenities: 'https://www.limelighthotels.com/mammoth/stay/amenities',
  roomBlockBooking: "https://www.limelighthotels.com/mammoth/reservations#/booking/step-1?data=('hGhd!'limelight-mammoth'~aeE0DdtE5Dfs.rGat!2~cn!0~cg.alCpo3co3gp!'1549596'~rn.rm3rt*)Bry3rk3re.rr3ss.de.oFBax!0~cy3ds!('pHls3as3st3hHeF~myCsHcHad3nF*!null.AB3*~8%2F2A!%5BB%5D~C!false~D8027'~E!'018Fe*)GsA('He3%01HGFEDCBA83.*_",
  airbnbWishlist: 'https://www.airbnb.com/wishlists/invite/b7c8c8bc-f3e2-4e88-bcd9-12bc18475115?s=67&unique_share_id=3f51e8bb-120f-40a7-aca7-f0726e4dddb1', // Accommodations > Airbnb
  // Hotel search for the trip dates, sorted by price. Ad and tracking parameters (utm_*, gclid, etc.) removed on purpose.
  expedia: 'https://www.expedia.com/Hotel-Search?selected=983564&startDate=2027-01-22&endDate=2027-01-24&adults=2&destination=Mammoth+Lakes%2C+California%2C+United+States+of+America&regionId=2363&sort=PRICE_LOW_TO_HIGH', // Accommodations > Airbnb & carpool with friends
  ridesRoomsSheet: 'https://docs.google.com/spreadsheets/d/1fk0f9R_po547a53NYTdwzDqVoSc0AK1WOhO-SUe6o5g/edit?usp=sharing', // Accommodations > Airbnb & Carpool with friends > Room & Ride sign-up (opens the Start here tab)
  freshTracks: 'https://freshtracksentertainment.com', // PJ Party > Music (the DJ's website)
  // Getting There (driving, chains, road conditions). Caltrans and Mammoth's own pages first; Les Schwab is a retailer.
  quickMap: 'https://quickmap.dot.ca.gov/', // Caltrans: live chain controls, closures, cameras
  caltransChainControls: 'https://dot.ca.gov/travel/winter-driving-tips/chain-controls', // R1 / R2 / R3 definitions and chain rules
  caltransChainChart: 'https://dot.ca.gov/-/media/dot-media/documents/chainrequire-a11y.pdf', // PDF: where the chains go on the wheels
  caltransWinterVideo: 'https://www.youtube.com/watch?v=ssgAWdMfqz0', // Caltrans "Winter Driving Tips" (2:40)
  lesSchwabChains: 'https://www.lesschwab.com/article/how-to-put-on-snow-chains-and-drive-safely.html', // video + steps for putting chains on
  visitMammothChains: 'https://www.visitmammoth.com/blogs/snow-chains', // chain rules, how to install, where to buy in Mammoth
  visitMammothDriving: 'https://www.visitmammoth.com/blogs/winter-driving/', // snow-smart driving checklist
  campusGroupsPjParty: 'https://cglink.me/2cV/r1930194',
  mountainReport: 'https://www.mammothmountain.com/on-the-mountain/mountain-report',
  roadConditions: 'https://www.mammothmountain.com/on-the-mountain/road-conditions',
  ticketTransferForm: 'https://docs.google.com/spreadsheets/d/1uf5cOn-5MbvAfWkSK0Q5irmxgvvVDKzPN_DKjedt7LY/edit?gid=0#gid=0',
  merchPreOrder: '',
  // Alternative activities (Day Activities)
  snowTubing: 'https://www.mammothmountain.com/things-to-do/activities/tube-park',
  bowling: 'https://www.mammothrocknbowl.com',
  hotSprings: 'https://brittsbellavita.com/natural-hot-springs-mammoth-lakes/',
  winterHiking: 'https://www.visitmammoth.com/blogs/8-places-winter-hiking-mammoth-lakes/',
  spas: 'https://www.visitmammoth.com/things-to-do/spas-fitness/',
  preOrderForm: 'https://forms.gle/aTXvdHZbLTLgjq217',
}