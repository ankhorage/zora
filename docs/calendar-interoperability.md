# Calendar interoperability boundary

ZORA normalizes calendar data into `TemporalEvent` for presentation. Its Calendar public API also
preserves raw iCalendar/ICS, jCal, iMIP, CalDAV, and provider payloads as serializable
`TemporalInteroperabilityData`. An adapter must retain those values losslessly when it maps to or
from the normalized event; ZORA does not parse, generate, or transmit them.

`TemporalInvitation` preserves iTIP method, UID, SEQUENCE, and presentation state. Participants
preserve RSVP, participation response, and delegation information. A presentation may return a
`TemporalInvitationResponse`, including a proposed range, but the adapter decides whether and how
to issue the resulting REQUEST, REPLY, COUNTER, DECLINECOUNTER, CANCEL, PUBLISH, REFRESH, or ADD.

`TemporalImipEnvelope` carries only the serializable `text/calendar` input and addressing needed
at an iMIP boundary. MIME construction and consumption, email delivery, sender authorization,
credentials, and retry policy remain outside ZORA. `TemporalCalDavResource` likewise preserves a
resource's calendar data and concurrency tags without performing WebDAV requests, storing
credentials, or selecting a CalDAV provider.

## #515 boundary status

| Boundary | Status in ZORA |
| --- | --- |
| iCalendar/ICS and jCal lossless source data | Supported as serializable interoperability data |
| iTIP invitation revision, method, RSVP, participant response, and delegation | Supported as normalized serializable presentation data |
| iMIP `text/calendar` envelope | Supported as a serializable adapter input; no MIME or email transport |
| CalDAV resource/concurrency data | Supported as a serializable adapter input; no client, auth, or WebDAV transport |
| Concrete CalDAV, email, and device-calendar adapters | Deferred: no concrete provider owner or published SDK contract is present in ZORA |
| Expo Calendar | Deferred and optional under #515; it is not required for this boundary |
