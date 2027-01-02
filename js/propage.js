// Daily Hishab — pro.html (a page shared OUTSIDE the app). Pro is bought with Google Play, inside the Android app (build 39):
// this fills in the link to the app (config.js → PLAY_URL) and the WhatsApp button for someone who has a problem with upgrading.
(function () {
  var c = window.DH_CONFIG || {}, play = document.getElementById('play'), wa = document.getElementById('wa'), n = String(c.WHATSAPP || '').replace(/\D/g, '');
  if (c.PLAY_URL && play) { play.href = c.PLAY_URL; play.hidden = false; }
  if (n.length >= 8 && wa) { wa.href = 'https://wa.me/' + n + '?text=' + encodeURIComponent('Assalamu alaikum. I need help upgrading to Daily Hishab Pro.\nMy Google account: '); wa.hidden = false; }
})();
