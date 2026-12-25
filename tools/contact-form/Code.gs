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
    'Agreed on the website to receive the monthly Hōlus Digest', clean_(p.where, 60), id]);
  MailApp.sendEmail({
    to: email, name: FROM_NAME, replyTo: SEND_TO,
    subject: 'Welcome to the Hōlus Digest',
    htmlBody: emailHtml_('Welcome' + (name ? ', ' + name : '') + '!',
      '<p>Thanks for joining. Once a month you’ll get one short, useful read about food and your body, a myth cleared up, and what’s in season in Ontario.</p>' +
      '<p><strong>Your free guides:</strong></p><ul>' +
      '<li><a href="' + SITE_URL + '/assets/guides/build-your-plate.pdf">Build your plate</a></li>' +
      '<li><a href="' + SITE_URL + '/assets/guides/in-season-ontario.pdf">In season in Ontario</a></li>' +
      '<li><a href="' + SITE_URL + '/assets/guides/pantry-staples.pdf">Pantry staples</a></li></ul>' +
      '<p>No spam, and you can leave anytime.</p><p>Juliana</p>', id)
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
    MailApp.sendEmail({ to: SEND_TO, name: FROM_NAME, subject: '[Test] ' + subject, htmlBody: emailHtml_(subject, body, 'test') });
    return;
  }
  var rows = digestSheet_().getDataRange().getValues(), sent = 0;
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][3] !== 'Active') continue;
    if (MailApp.getRemainingDailyQuota() < 1) throw new Error('Daily email limit reached after ' + sent + ' emails. Run sendDigest again tomorrow for the rest.');
    MailApp.sendEmail({ to: rows[i][2], name: FROM_NAME, replyTo: SEND_TO, subject: subject, htmlBody: emailHtml_(subject, body, rows[i][6]) });
    sent++;
  }
  d.getRange('B1').setValue('Sent to ' + sent + ' on ' + new Date().toLocaleDateString('en-CA'));
}

function emailHtml_(heading, inner, id) {
  var unsub = ScriptApp.getService().getUrl() + '?action=unsubscribe&id=' + encodeURIComponent(id);
  return '<div style="font-family:Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#16191c;line-height:1.6">' +
    '<p style="font-size:26px;font-weight:300;letter-spacing:-1px;margin:0 0 4px">hōlus.</p>' +
    '<p style="font-size:10px;letter-spacing:2px;color:#4b5d49;margin:0 0 24px">NUTRITION COUNSELLING</p>' +
    '<h1 style="font-size:22px;margin:0 0 12px">' + heading + '</h1>' + inner +
    '<hr style="border:0;border-top:1px solid #e8e8ed;margin:28px 0 12px">' +
    '<p style="font-size:12px;color:#6e6e73">' + FROM_NAME + ' · ' + BUSINESS_ADDRESS + ' · <a href="https://holus.ca" style="color:#6e6e73">holus.ca</a><br>' +
    'You’re getting this because you joined the Hōlus Digest. <a href="' + unsub + '" style="color:#6e6e73">Unsubscribe</a></p></div>';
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
