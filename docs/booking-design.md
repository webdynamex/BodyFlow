# Booking design — implementation contract

Timezone: Europe/Sofia. Store instants as Firestore timestamps; calculate working hours and calendar dates in the studio timezone, including DST. EUR prices use integer cents.

Collections (proposed, not yet populated):
- services: enabled, name, variants (duration, price), buffer, eligible staff.
- staff: enabled, service permissions, weekly hours, date exceptions.
- rooms: enabled and compatible services.
- bookings: service snapshot, staff, room, start/end timestamps, status, contact details, server timestamps.
- resourceLocks: deterministic staff/room + UTC interval keys, created/released only in a server transaction.
- administrators: explicitly provisioned Firebase UID and role; browser cannot create these records.

Availability must be derived on the server from enabled services, staff/room schedules, breaks, exceptions and existing locks. Never accept price, duration, status, staff permissions or room capacity from the browser as authoritative. Public availability responses expose no customer information.

For creation: validate request and abuse protection, resolve service and resources, validate future time and studio policies, read every affected staff and room lock in one Firestore transaction, then create all locks and booking atomically. Use a consistent interval granularity validated for every configured duration and buffer; reject unsupported values. Use idempotency keys to prevent duplicate submissions. Locks cover the full duration plus buffer, including pending bookings if approval is required.

For cancellation/rescheduling: require verified administrator privileges or a short-lived signed customer management token. Validate cancellation rules; transactionally update booking and release or replace resource locks. Never delete locks based solely on client-supplied intervals. Retries must be idempotent.

Email sends happen after commit through an idempotent outbox/job, never inside a retryable transaction. Missing delivery cannot undo a confirmed reservation. No real bookings until these flows and concurrent-request tests pass.

Outstanding studio decisions: service duration/price variants, staff eligibility, room capacity, weekly schedules, lead time and booking horizon, buffers, automatic confirmation vs approval, deposit, cancellation and retention policy.
