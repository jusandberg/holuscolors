# Connect the Contact form with Google Apps Script

About 10 minutes, once. Free with a Google account.

1. In Google Drive, create a new **Google Sheet** called "hōlus. website enquiries".
2. In that sheet: **Extensions → Apps Script**.
3. Delete what's there, paste everything from `Code.gs`, and click **Save**.
4. Check `SEND_TO` at the top is the address you want enquiries sent to.
5. Click **Deploy → New deployment**. Choose type **Web app**.
   - Description: `Website contact form`
   - Execute as: **Me**
   - Who has access: **Anyone**
6. Click **Deploy**, then **Authorize access** and allow it (Google will warn it's an unverified app because you wrote it; choose Advanced → Go to project).
7. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/…/exec`.
8. Paste it into `brand-config.js` as `appsScriptUrl: 'https://script.google.com/macros/s/…/exec'` (or send it to Claude to do).

That's it. The form appears on the Contact page and each enquiry arrives by email (reply goes straight to the person) and is saved in the sheet.

To check it's live, open the Web app URL in a browser: it should say "hōlus. contact form is running."

**If you change the script later:** Deploy → Manage deployments → edit (pencil) → Version: New version → Deploy. The URL stays the same.

---

# Hōlus Digest sign-ups and sending (same script)

The same Apps Script also runs the Digest sign-up boxes on the homepage and Digest page.

**Turn it on (once):**
1. In the "hōlus. website enquiries" sheet: Extensions → Apps Script. Replace everything with the new `Code.gs` and Save.
2. At the top, replace `[Your mailing address]` in `BUSINESS_ADDRESS` with a mailing address (a PO box is fine). Canada's anti-spam law requires it in every email.
3. Deploy → Manage deployments → edit (pencil) → Version: **New version** → Deploy. The URL stays the same. Allow the new permissions if asked.
4. Tell Claude it's done, and the sign-up boxes get switched on (`digestSignup: true` in `brand-config.js`).

New subscribers land in the **Digest subscribers** tab and get a welcome email. Every email has an unsubscribe link that marks them Unsubscribed.

**Sending an edition each month:**
1. Open the **Digest draft** tab (it's created the first time you run it). Put the subject in A1 and the email text in A2 (blank lines start new paragraphs).
2. In Apps Script, choose `testDigest` and click Run: it emails only you.
3. Happy with it? Choose `sendDigest` and Run. B1 shows how many were sent.

Gmail allows about 100 emails a day on a personal Google account (more on Google Workspace). Once your list grows past that, it's time to move to an email tool like MailerLite.
