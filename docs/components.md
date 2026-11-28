# Components

Measurements are at 1440 wide unless marked phone. Values come from `tokens.json`.

| ID | Component | Anatomy | States |
|---|---|---|---|
| C-01 | Header | wordmark (plaque, 132 x 44), five links, phone, primary button; 73 px tall, 1 px line below | default, link current, scrolled (line stays), phone: wordmark, Book, menu button |
| C-02 | Mobile menu | full-height sheet, links at 22 px, phone, Book an appointment | closed, open, focus trapped while open |
| C-03 | Booking header | wordmark, "Exit booking" link right | default |
| C-04 | Footer | three link columns, address, hours, CQC line, legal links, company line | default |
| C-05 | Button | primary navy on white text, 44 px (56 px on booking); secondary 1 px navy outline; text link underlined 5 px offset | default, hover (navy-2), focus ring, disabled (booking only), busy |
| C-06 | Next-available panel | navy band, "Next available" label, date in display type, four rows (time in display type, doctor, arrow), "See all times this week" | loading, ready, fallback |
| C-07 | Service list | heading, rows with name left and bronze price right, 1 px lines | default, row hover underline |
| C-08 | Doctor card | 4:5 photo, name, "GP, GMC number" (and "known as Presh"), Book link | default; pair rendered Dr Sekaran first |
| C-09 | Price card | length, price in display type, one-line note, Book button | default |
| C-10 | Choice card | radio, title, note, price right; navy fill when chosen | default, chosen, focus |
| C-11 | Chip | 44 px, 1 px line; navy fill when pressed | default, pressed, focus |
| C-12 | Secure booking panel | 1 px frame, "Secure booking" label on the border, doctor chips, Semble iframe | loading (three grey lines and "Loading available times"), ready, error (message and phone), switching |
| C-13 | Step progress | "Step 1 of 3" and three bars | step 1, 2, 3 |
| C-14 | Summary | laptop: sticky card with choice and total; phone: bottom bar with total and button | default, changed (total flashes once, not under reduced motion) |
| C-15 | Question list | question rows, plus icon, answer below | closed, open |
| C-16 | Notice | emergency: emergency-red left rule, bold first sentence; info: surface band | emergency, info |
| C-17 | Find us | address, hours, parking, access, Copy address, Get directions | default, copied (toast "Address copied") |
| C-18 | Contact form | name, email, phone, topic, message, send | default, field error, sending, sent, failed |
| C-19 | Reason row | title, one-line description, bronze price, arrow; 64 px minimum; 1 px line below | default, hover underline, focus, chosen ("(chosen)" after title) |
| C-20 | Fixed service card | title, description, price; 2 px navy border | default |
