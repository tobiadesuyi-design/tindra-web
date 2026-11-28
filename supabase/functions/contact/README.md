# contact

Sends a contact message to the clinic inbox. Stores nothing.

- Method: POST JSON `{ name, email, phone?, topic, message, website }`. `website` is a hidden honeypot; if filled, return 200 and send nothing.
- Validate: name 1 to 100, email valid, message 1 to 2,000 characters, topic one of `booking`, `prices`, `peels`, `health-checks`, `other`.
- Rate limit: 5 per IP per hour.
- Secrets: `RESEND_API_KEY`, `CONTACT_TO`.
- Sends plain text from `website@tindrahealth.co.uk`, reply-to the sender, subject "Website: <topic>".
- Never log the body. Return 200 or 400 with a field name; 502 if Resend fails.
