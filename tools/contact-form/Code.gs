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
var BUSINESS_ADDRESS = '[Street, unit, town, Ontario, postal code]';
// Where the website, the guides and the email pictures live. Change to 'https://holus.ca' at launch.
var SITE_URL = 'https://jusandberg.github.io/holuscolors/golden';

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
      // Already on the list: send the welcome email and guides again, at most once an hour per address.
      var c = CacheService.getScriptCache(), k = 'w_' + email;
      if (!c.get(k)) { c.put(k, '1', 3600); sendWelcome_(email, name || clean_(rows[i][1], 60), rows[i][6]); }
      return reply_(true);
    }
  }
  var id = Utilities.getUuid();
  sh.appendRow([new Date(), name, email, 'Active',
    'Agreed on the website to receive the Hōlus Digest', clean_(p.where, 60), id]);
  sendWelcome_(email, name, id);
  return reply_(true);
}

function sendWelcome_(email, name, id) {
  mail_({
    to: email, name: FROM_NAME, replyTo: SEND_TO,
    subject: 'Welcome to the Hōlus Digest',
    htmlBody: emailHtml_('Welcome' + (name ? ', ' + safe_(name) : '') + '.', welcomeInner_(), id)
  });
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

/** Sends the welcome email to you only, so you can see it before anyone else does. */
function testWelcome() {
  mail_({ to: SEND_TO, name: FROM_NAME, replyTo: SEND_TO, subject: '[Test] Welcome to the Hōlus Digest', htmlBody: emailHtml_('Welcome, Juliana.', welcomeInner_(), 'test') });
}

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
    mail_({ to: SEND_TO, name: FROM_NAME, subject: '[Test] ' + subject, htmlBody: emailHtml_(safe_(subject), body, 'test') });
    return;
  }
  var rows = digestSheet_().getDataRange().getValues(), sent = 0;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][3] !== 'Active') continue;
    if (MailApp.getRemainingDailyQuota() < 1) throw new Error('Daily email limit reached after ' + sent + ' emails. Run sendDigest again tomorrow for the rest.');
    mail_({ to: rows[i][2], name: FROM_NAME, replyTo: SEND_TO, subject: subject, htmlBody: emailHtml_(safe_(subject), body, rows[i][6]) });
    sent++;
  }
  d.getRange('B1').setValue('Sent to ' + sent + ' on ' + new Date().toLocaleDateString('en-CA'));
}

// Email look: Golden Grainy, like the website (charcoal top with the orange, cream page, gold for small titles).
var F_ = "font-family:Manrope,'Helvetica Neue',Helvetica,Arial,sans-serif;";
var B_ = "font-family:Inter,'Helvetica Neue',Helvetica,Arial,sans-serif;";

function welcomeInner_() {
  var g = [['build-your-plate', 'plate', 'Build your plate', 'A simple way to put a balanced meal together.'],
           ['in-season-ontario', 'season', 'In season in Ontario', 'What’s fresh each month, all year.'],
           ['pantry-staples', 'pantry', 'Pantry staples', 'A starter list for easy meals on busy days.']];
  var rows = g.map(function (x) {
    var url = SITE_URL + '/guides/' + x[0] + '.pdf';
    return '<tr><td width="84" valign="middle" style="padding:0 0 22px"><a href="' + url + '"><img src="' + SITE_URL + '/img/email-' + x[1] + '.jpg" width="66" height="85" alt="" style="display:block;border:0;border-radius:6px"></a></td>' +
      '<td valign="middle" style="padding:0 0 22px;' + B_ + 'font-size:16px;line-height:1.45;color:#3c4247">' +
      '<div style="' + F_ + 'font-size:19px;font-weight:700;letter-spacing:-.5px;color:#16191c">' + x[2] + '</div>' + x[3] + '<br>' +
      '<a href="' + url + '" style="color:#16191c;font-weight:600;text-decoration:underline">Open the guide</a></td></tr>';
  }).join('');
  return '<p style="margin:0 0 34px">Thanks for joining. I’ll write when there’s something worth sharing: new research in plain words, food that’s in season, and simple things you can use.</p>' +
    '<p style="margin:0 0 18px;' + F_ + 'font-size:17px;font-weight:700;letter-spacing:-.3px;color:#7d6226">Your three free guides</p>' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' + rows + '</table>' +
    '<table role="presentation" cellpadding="0" cellspacing="0" style="margin:14px 0 36px"><tr><td bgcolor="#16191c" style="background:#16191c;border-radius:999px">' +
    '<a href="' + SITE_URL + '/#digest" style="display:inline-block;padding:15px 28px;' + F_ + 'font-size:16px;font-weight:700;letter-spacing:-.2px;color:#ffffff;text-decoration:none">Read the Digest</a></td></tr></table>' +
    '<p style="margin:0">Talk soon,</p><p style="margin:4px 0 0;color:#16191c"><strong style="' + F_ + '">Juliana dos Santos</strong><br><span style="color:#3c4247">Nutrition Counsellor</span></p>';
}

function emailHtml_(heading, inner, id) {
  var unsub = ScriptApp.getService().getUrl() + '?action=unsubscribe&id=' + encodeURIComponent(id);
  return '<div style="margin:0;padding:0;background:#f8f5ef">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f8f5ef" style="background:#f8f5ef"><tr><td align="center">' +
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">' +
    '<tr><td bgcolor="#16191c" style="background:#16191c"><a href="' + SITE_URL + '/" style="text-decoration:none;' + F_ + 'font-size:30px;color:#ffffff">' +
      '<img src="' + SITE_URL + '/img/email-top.jpg" width="600" alt="hōlus. Nutrition Counselling" style="display:block;width:100%;height:auto;border:0"></a></td></tr>' +
    '<tr><td style="padding:40px 34px 20px;' + B_ + 'font-size:17px;line-height:1.6;color:#3c4247">' +
      '<h1 style="margin:0 0 14px;' + F_ + 'font-size:36px;line-height:1.08;font-weight:700;letter-spacing:-1.7px;color:#16191c">' + heading + '</h1>' + inner +
    '</td></tr>' +
    '<tr><td style="padding:34px 34px 44px;' + B_ + 'font-size:13px;line-height:1.65;color:#6b6a63">' +
      FROM_NAME + '<br>' + BUSINESS_ADDRESS + '<br><a href="mailto:' + SEND_TO + '" style="color:#6b6a63">' + SEND_TO + '</a><br><br>' +
      'You’re getting this because you joined the Hōlus Digest on holus.ca. <a href="' + unsub + '" style="color:#6b6a63">Unsubscribe</a></td></tr>' +
    '</table></td></tr></table></div>';
}

function page_(title, text) {
  return '<meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0;background:#16191c}</style><div style="' + F_ + 'max-width:480px;margin:18vh auto;padding:0 24px;color:#ffffff">' +
    '<p style="font-size:34px;font-weight:300;letter-spacing:-1.6px;margin:0 0 40px">hōlus.</p><h1 style="font-size:32px;letter-spacing:-1.4px;line-height:1.1;margin:0 0 12px">' + title + '</h1><p style="font-size:17px;line-height:1.6;color:#d9dde0">' + text + '</p></div>';
}

function safe_(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

function clean_(v, max) {
  return String(v || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
}

function reply_(ok, error) {
  return ContentService.createTextOutput(JSON.stringify(ok ? { ok: true } : { ok: false, error: error }))
    .setMimeType(ContentService.MimeType.JSON);
}
