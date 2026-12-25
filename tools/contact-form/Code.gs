/**
 * hōlus. website contact form — Google Apps Script web app.
 *
 * Receives the Contact page form, emails it to you (reply goes straight to the
 * person), and keeps a copy in a Google Sheet. See SETUP.md for the steps.
 *
 * Only general enquiries: the form asks people not to include health information.
 *
 * Also runs the Hōlus Digest sign-up: people who join are saved in the
 * "Digest subscribers" tab, get a welcome email, and can unsubscribe with one click.
 * To send an edition, fill in the "Digest draft" tab and run sendDigest() (see SETUP.md).
 */

// ---- Settings: change these two if needed ----
var SEND_TO = 'hello@holus.ca';          // where enquiries are emailed
var SHEET_NAME = 'Website enquiries';     // tab name in the linked Google Sheet (created if missing)

// ---- Digest settings ----
var DIGEST_SHEET = 'Digest subscribers';
var DRAFT_SHEET = 'Digest draft';
var FROM_NAME = 'Hōlus Nutrition Counselling';
// Canada's anti-spam law needs a mailing address in every email. A PO box or business address is fine.
var BUSINESS_ADDRESS = '[Your mailing address], Ottawa, Ontario';
// Where the free guides live. Change to 'https://holus.ca' at launch.
var SITE_URL = 'https://jusandberg.github.io/holuscolors';

var TOPICS = {
  'intro-chat': 'Free 15-minute introductory chat',
  'initial-consultation': 'Initial consultation',
  'follow-up': 'Follow-up for an existing client',
  'package': 'Personalized nutrition package',
  'testing': 'Nutrition testing question',
  'general': 'General question'
};

function doPost(e) {
  try {
    var p = (e && e.parameter) || {};

    // Spam trap: real people never fill the hidden "_gotcha" field.
    if (p._gotcha) return reply_(true);

    if (p.form === 'digest') return digestSignup_(p);

    var name = clean_(p.first_name, 60);
    var email = clean_(p.email, 120);
    var topic = TOPICS[p.topic] ? p.topic : '';
    var message = clean_(p.message, 1000);

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !topic || message.length < 20 || p.consent !== 'yes') {
      return reply_(false, 'Please check the form and try again.');
    }

    // Light rate limit: the same email address can send at most 3 enquiries an hour.
    var cache = CacheService.getScriptCache();
    var key = 'n_' + email.toLowerCase();
    var count = Number(cache.get(key) || 0);
    if (count >= 3) return reply_(true); // already received several; don't email again
    cache.put(key, String(count + 1), 3600);

    MailApp.sendEmail({
      to: SEND_TO,
      replyTo: email,
      subject: 'Website enquiry: ' + TOPICS[topic] + ' (' + name + ')',
      body: 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + TOPICS[topic] + '\n\n' + message +
            '\n\n—\nSent from the contact form on holus.ca. Reply to this email to answer ' + name + ' directly.'
    });

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss) {
      var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) sheet.appendRow(['Received', 'First name', 'Email', 'Topic', 'Message']);
      sheet.appendRow([new Date(), name, email, TOPICS[topic], message]);
    }

    return reply_(true);
  } catch (err) {
    console.error(err);
    return reply_(false, 'Something went wrong. Please email hello@holus.ca.');
  }
}

// Visiting the web app URL in a browser shows this, so you can check it is live.
// The unsubscribe link in Digest emails also lands here.
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'unsubscribe' && p.id) {
    var done = setStatus_(p.id, 'Unsubscribed');
    return HtmlService.createHtmlOutput(page_(done ? 'You’re unsubscribed.' : 'This link has already been used.',
      done ? 'You won’t receive the Hōlus Digest anymore. You can sign up again anytime on holus.ca.' : 'If you still get emails, reply to any of them and I’ll remove you.'));
  }
  return ContentService.createTextOutput('hōlus. contact form is running.');
}

// Sends Digest emails from hello@holus.ca once it is a verified "Send mail as" address in Gmail.
// Until then (or if Gmail says no), it falls back to the normal sender with replies going to hello@holus.ca.
function mail_(o) {
  try {
    if (GmailApp.getAliases().indexOf(SEND_TO) > -1) {
      GmailApp.sendEmail(o.to, o.subject, 'This email is best viewed with images and formatting on.', { htmlBody: o.htmlBody, name: FROM_NAME, from: SEND_TO, replyTo: SEND_TO });
      return;
    }
  } catch (err) { console.warn('Send as hello@ failed, using default sender: ' + err); }
  MailApp.sendEmail(o);
}

// ---------- Hōlus Digest ----------

function digestSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(DIGEST_SHEET) || ss.insertSheet(DIGEST_SHEET);
  if (sh.getLastRow() === 0) sh.appendRow(['Joined', 'First name', 'Email', 'Status', 'Consent', 'Where', 'ID']);
  return sh;
}

function digestSignup_(p) {
  var name = clean_(p.first_name, 60);
  var email = clean_(p.email, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || p.consent !== 'yes') {
    return reply_(false, 'Please add your email and tick the box.');
  }
  var sh = digestSheet_();
  var rows = sh.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][2]).toLowerCase() === email) {
      if (rows[i][3] !== 'Active') sh.getRange(i + 1, 4).setValue('Active');
      return reply_(true); // already on the list
    }
  }
  var id = Utilities.getUuid();
  sh.appendRow([new Date(), name, email, 'Active',
    'Agreed on the website to receive the Hōlus Digest', clean_(p.where, 60), id]);
  mail_({
    to: email, name: FROM_NAME, replyTo: SEND_TO,
    subject: 'Welcome to the Hōlus Digest',
    htmlBody: emailHtml_('Welcome' + (name ? ', ' + name : '') + '.', welcomeInner_(), id)
  });
  return reply_(true);
}

function setStatus_(id, status) {
  var sh = digestSheet_();
  var rows = sh.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][6] === id) {
      if (rows[i][3] === status) return false;
      sh.getRange(i + 1, 4).setValue(status);
      return true;
    }
  }
  return false;
}

/**
 * Sends the edition in the "Digest draft" tab to every Active subscriber.
 * Draft tab: A1 = subject, A2 = email text (paste the email version; blank lines start new paragraphs).
 * Run testDigest() first to send it only to yourself.
 */
function sendDigest() { send_(false); }
function testDigest() { send_(true); }

function send_(testOnly) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var d = ss.getSheetByName(DRAFT_SHEET);
  if (!d) { ss.insertSheet(DRAFT_SHEET).getRange('A1:A2').setValues([['Subject goes here'], ['Email text goes here']]); throw new Error('Fill in the new "Digest draft" tab, then run again.'); }
  var subject = String(d.getRange('A1').getValue()).trim();
  var text = String(d.getRange('A2').getValue()).trim();
  if (!subject || !text || subject === 'Subject goes here') throw new Error('The Digest draft tab is empty.');
  var body = text.split(/\n\s*\n/).map(function (para) {
    return '<p>' + para.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>') + '</p>';
  }).join('');
  if (testOnly) {
    mail_({ to: SEND_TO, name: FROM_NAME, subject: '[Test] ' + subject, htmlBody: emailHtml_(subject, body, 'test') });
    return;
  }
  var rows = digestSheet_().getDataRange().getValues(), sent = 0;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][3] !== 'Active') continue;
    if (MailApp.getRemainingDailyQuota() < 1) throw new Error('Daily email limit reached after ' + sent + ' emails. Run sendDigest again tomorrow for the rest.');
    mail_({ to: rows[i][2], name: FROM_NAME, replyTo: SEND_TO, subject: subject, htmlBody: emailHtml_(subject, body, rows[i][6]) });
    sent++;
  }
  d.getRange('B1').setValue('Sent to ' + sent + ' on ' + new Date().toLocaleDateString('en-CA'));
}

// Email look: matches the website (white card on soft grey, charcoal text, palette dots).
var F_ = "font-family:Manrope,'Helvetica Neue',Helvetica,Arial,sans-serif;";

function welcomeInner_() {
  var g = [['build-your-plate', 'Build your plate', 'A simple way to put a balanced meal together'],
           ['in-season-ontario', 'In season in Ontario', 'What’s fresh each month, all year'],
           ['pantry-staples', 'Pantry staples', 'A starter list for easy meals on busy days']];
  var rows = g.map(function (x) {
    return '<tr><td style="padding:0 0 10px"><a href="' + SITE_URL + '/assets/guides/' + x[0] + '.pdf" style="text-decoration:none;color:#16191c">' +
      '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;border-radius:16px"><tr>' +
      '<td width="64" style="padding:12px 0 12px 12px"><img src="' + SITE_URL + '/assets/shop/' + x[0] + '.jpg" width="44" height="57" alt="" style="display:block;border-radius:6px;border:0"></td>' +
      '<td style="padding:12px 14px;' + F_ + '"><div style="font-size:15px;font-weight:700;color:#16191c">' + x[1] + '</div>' +
      '<div style="font-size:13px;color:#6e6e73;margin-top:2px">' + x[2] + '</div></td>' +
      '<td width="44" align="right" style="padding:12px 14px 12px 0"><div style="width:30px;height:30px;line-height:30px;border-radius:50%;background:#ffffff;text-align:center;' + F_ + 'font-size:15px;font-weight:700;color:#16191c">↓</div></td>' +
      '</tr></table></a></td></tr>';
  }).join('');
  return '<p style="margin:0 0 22px">Thanks for joining. You’ll get the latest in nutrition, food and research in plain language, a myth cleared up, and what’s in season in Ontario.</p>' +
    '<p style="margin:0 0 12px;font-size:11px;font-weight:700;letter-spacing:2px;color:#6e6e73">YOUR FREE GUIDES</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + rows + '</table>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:18px 0 26px"><tr><td style="background:#16191c;border-radius:999px">' +
    '<a href="' + SITE_URL + '/digest/" style="display:inline-block;padding:13px 24px;' + F_ + 'font-size:14px;font-weight:700;color:#ffffff;text-decoration:none">Explore the Digest</a></td></tr></table>' +
    '<p style="margin:0">Talk soon,</p><p style="margin:4px 0 0"><strong>Juliana dos Santos</strong><br><span style="color:#6e6e73">Nutrition Counsellor · hōlus.</span></p>';
}

function emailHtml_(heading, inner, id) {
  var unsub = ScriptApp.getService().getUrl() + '?action=unsubscribe&id=' + encodeURIComponent(id);
  var dots = ['#71836d', '#8aa3b0', '#9c8aa2', '#b4877b', '#c7b07a'].map(function (c) {
    return '<td style="padding-right:6px"><div style="width:8px;height:8px;border-radius:50%;background:' + c + '"></div></td>';
  }).join('');
  return '<div style="margin:0;padding:0;background:#f5f5f7">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7"><tr><td align="center" style="padding:32px 14px">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">' +
    '<tr><td style="padding:0 6px 18px;' + F_ + '"><a href="https://holus.ca" style="text-decoration:none;color:#16191c">' +
      '<div style="font-size:30px;font-weight:300;letter-spacing:-1.3px;line-height:1">hōlus.</div>' +
      '<div style="font-size:9px;font-weight:700;letter-spacing:2.4px;color:#4b5d49;margin-top:7px">NUTRITION COUNSELLING</div></a></td></tr>' +
    '<tr><td style="background:#ffffff;border-radius:24px;padding:30px 24px;' + F_ + 'font-size:15px;line-height:1.6;color:#16191c">' +
      '<table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:18px"><tr>' + dots + '</tr></table>' +
      '<h1 style="margin:0 0 14px;font-size:28px;line-height:1.1;font-weight:800;letter-spacing:-1px;color:#16191c">' + heading + '</h1>' + inner +
    '</td></tr>' +
    '<tr><td align="center" style="padding:22px 10px 0;' + F_ + 'font-size:12px;line-height:1.6;color:#8a8f94">' +
      FROM_NAME + ' · ' + BUSINESS_ADDRESS + '<br>' +
      'You’re getting this because you joined the Hōlus Digest on <a href="https://holus.ca" style="color:#8a8f94">holus.ca</a>.<br>' +
      '<a href="' + unsub + '" style="color:#8a8f94">Unsubscribe</a></td></tr>' +
    '</table></td></tr></table></div>';
}

function page_(title, text) {
  return '<meta name="viewport" content="width=device-width,initial-scale=1"><div style="font-family:Helvetica,Arial,sans-serif;max-width:480px;margin:15vh auto;padding:0 20px;color:#16191c;text-align:center">' +
    '<p style="font-size:30px;font-weight:300;letter-spacing:-1px;margin:0">hōlus.</p><h1 style="font-size:22px">' + title + '</h1><p style="color:#6e6e73">' + text + '</p></div>';
}

function clean_(v, max) {
  return String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}

function reply_(ok, error) {
  return ContentService.createTextOutput(JSON.stringify(ok ? { ok: true } : { ok: false, error: error }))
    .setMimeType(ContentService.MimeType.JSON);
}
