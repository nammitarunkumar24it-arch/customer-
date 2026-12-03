PRAGMA foreign_keys = ON;

INSERT INTO TICKET_TYPE (ticketTypeID, typeName) VALUES
  (1, 'Technical Issue'),
  (2, 'Billing Inquiry'),
  (3, 'Refund Request'),
  (4, 'Product Inquiry'),
  (5, 'Account Access');

INSERT INTO TICKET_CHANNEL (ticketChannelID, channelName) VALUES
  (1, 'Email'),
  (2, 'Live Chat'),
  (3, 'Phone'),
  (4, 'Web Portal'),
  (5, 'Social Media');

INSERT INTO TICKET_STATUS (ticketStatusID, statusName) VALUES
  (1, 'Open'),
  (2, 'In Progress'),
  (3, 'Pending Customer'),
  (4, 'Resolved'),
  (5, 'Closed');

INSERT INTO TICKET_PRIORITY (ticketPriorityID, priorityName) VALUES
  (1, 'Low'),
  (2, 'Medium'),
  (3, 'High'),
  (4, 'Critical');

INSERT INTO CUSTOMER (customerID, customerName, customerEmail, customerAge, customerGender) VALUES
  (1, 'Aarav Mehta', 'aarav.mehta@example.com', 29, 'Male'),
  (2, 'Priya Sharma', 'priya.sharma@example.com', 34, 'Female'),
  (3, 'Liam Chen', 'liam.chen@example.com', 26, 'Male'),
  (4, 'Elena Rostova', 'elena.rostova@example.com', 41, 'Female'),
  (5, 'Jordan Taylor', 'jordan.taylor@example.com', 31, 'Non-binary'),
  (6, 'Maya Nair', 'maya.nair@example.com', 38, 'Female');

INSERT INTO PRODUCT (productID, productName, dateOfPurchase) VALUES
  (1, 'NovaBook Pro 14', '2026-08-14'),
  (2, 'PulseWatch Ultra', '2026-09-22'),
  (3, 'CloudSync Home Hub', '2026-07-03'),
  (4, 'AeroBuds ANC', '2026-10-11'),
  (5, 'VisionTab S9', '2026-11-01');

INSERT INTO SUPPORT_TICKET (
  ticketID, customerID, productID, ticketTypeID, ticketChannelID,
  ticketStatusID, ticketPriorityID, ticketSubject, ticketDescription,
  resolution, firstResponseTime, timeToResolution, customerSatisfactionRating
) VALUES
  (101, 1, 1, 1, 2, 4, 3, 'Wi-Fi drops after sleep mode',
   'NovaBook Pro 14 disconnects from 5GHz Wi-Fi whenever waking from sleep.',
   'Updated WLAN firmware to v2.4.1 and reset power management profile.', 12, 95, 5),
  (102, 2, 2, 2, 1, 5, 2, 'Duplicate warranty renewal charge',
   'Charged twice on card ending in 4821 for annual PulseWatch care plan.',
   'Issued full refund for duplicate transaction #TX-89412.', 28, 180, 5),
  (103, 3, 3, 1, 4, 2, 4, 'Hub stuck in blinking amber boot loop',
   'After last night OTA update, CloudSync Home Hub fails to reach local network.',
   'Escalated to L2 firmware team; recovery USB image sent to customer.', 8, 0, NULL),
  (104, 4, 4, 3, 1, 3, 2, 'Left earbud battery drains in 40 mins',
   'Purchased AeroBuds ANC two weeks ago; left bud loses charge rapidly.',
   'Awaiting return shipping confirmation from customer for replacement.', 35, 0, NULL),
  (105, 5, 5, 5, 2, 4, 3, 'Cannot link VisionTab S9 to SSO account',
   'Receiving OAuth error 403 when signing into workspace profile on tablet.',
   'Cleared stale device certificate and re-provisioned SSO token.', 15, 62, 4),
  (106, 6, 1, 4, 3, 1, 1, 'USB-C dock compatibility question',
   'Checking if dual 4K 60Hz monitors are supported via single Thunderbolt port.',
   '', 0, 0, NULL),
  (107, 1, 4, 1, 5, 4, 2, 'Multipoint Bluetooth stutter on calls',
   'Audio cuts out briefly when switching between phone and laptop.',
   'Guided customer through multipoint reset and codec switch to AAC.', 22, 110, 4),
  (108, 2, 5, 1, 4, 1, 4, 'Stylus pressure sensitivity unresponsive',
   'Pen input registers taps only; tilt and pressure levels stay flat.',
   '', 5, 0, NULL);
