# Security Specification & Threat Model

This document outlines the security architecture and validation tests for the **Robiul Hossain Portfolio** cloud database collections (`experiences`, `skills`, `resume_config`, `messages`), following Attribute-Based Access Control and Zero-Trust standards.

---

## 1. Data Invariants & Access Matrix

| Collection | Path | Read Rights (List/Get) | Write Rights (Create) | Write Rights (Update/Delete) |
| :--- | :--- | :--- | :--- | :--- |
| **experiences** | `/experiences/{id}` | **Public** (Anyone) | **Admin Only** | **Admin Only** |
| **skills** | `/skills/{id}` | **Public** (Anyone) | **Admin Only** | **Admin Only** |
| **resume_config** | `/resume_config/{id}` | **Public** (Anyone) | **Admin Only** | **Admin Only** |
| **messages** | `/messages/{id}` | **Admin Only** | **Public** (Anyone) | **Admin Only** (No deletes by anonymous visitors, admin updates only `isRead`) |

### Invariant Rules
1. **Admin Authorization**: Only authenticated users whose Google Account credentials match the designated Admin email of Robiul Hossain (`robiulhossain.contact@gmail.com` or `robiulhossain460@gmail.com`) can mutate professional record collections.
2. **Contact Protection**: Visitors writing to `/messages` are restricted to a creation rate block, cannot read preexisting messages sent by other visitors, and cannot modify or erase sent data.
3. **Immutability of Audit Fields**: Values like `createdAt` must match server-time synchronously during transaction creation.
4. **Strict Key Bounds**: Standard update payloads must strictly affect whitelisted properties to block ghost fields and state hijacking.

---

## 2. The "Dirty Dozen" Malicious Payloads

These 12 scenarios represent attacks trying to bypass database security limits.

### T1: Experience Injection (Privilege Escalation)
* **Payload**: `auth: { uid: "malicious_visitor" }` / Create to `/experiences/hijack`
* **Data**: `{"role": "CEO", "company": "Globe Soft Drinks", "period": "2026", "order": 1, "ghost_field": "unlocked"}`
* **Intent**: Malicious unregistered guest tries to inject achievements or fake entries.
* **Result**: **REJECTED (Permission Denied)**

### T2: Experience Shadow Update
* **Payload**: `auth: { uid: "authenticated_visitor" }` / Update to `/experiences/exp_1`
* **Data**: `{"isVerified": true, "extraData": "shadow_injection"}`
* **Intent**: Visitor attempts to inject keys not declared in the allowed schema to compromise layout integrity.
* **Result**: **REJECTED (Permission Denied)**

### T3: Skill Level Overwrite
* **Payload**: `auth: null` / Update to `/skills/cat_sales_mktg`
* **Data**: `{"skills": [{"name": "Meta Ads", "proficiency": 999999}]}`
* **Intent**: Anonymous consumer tries to overwrite skill proficiency structures.
* **Result**: **REJECTED (Permission Denied)**

### T4: Lead Poisoning (Data Spam)
* **Payload**: `auth: null` / Create to `/messages/spam`
* **Data**: `{"name": "A".repeat(10000), "email": "scam@bot.com", "subject": "Buy bitcoin", "message": "Spam message", "createdAt": "2026-05-27T10:17:00Z", "isRead": false}`
* **Intent**: Attacker pushes extremely large strings as a name to crash database memory pages (denial of wallet).
* **Result**: **REJECTED (Size boundary check failed)**

### T5: Message Scraping (PII Theft)
* **Payload**: `auth: { uid: "other_user" }` / Get or List to `/messages`
* **Intent**: Authenticated user attempt to retrieve contact leads submitted by competitors or other guests.
* **Result**: **REJECTED (Permission Denied)**

### T6: Spoofing Creation Timing
* **Payload**: `auth: null` / Create to `/messages/spoofed_time`
* **Data**: `{"name": "Zihad", "email": "zihad@test.com", "subject": "Web Dev", "message": "Interested", "createdAt": "1999-12-31T23:59:59Z", "isRead": false}`
* **Intent**: Visitor injects an early creation timestamp to skip filter triggers.
* **Result**: **REJECTED (Timestamp value mismatch with server timestamp)**

### T7: Message Tampering (Delete Leads)
* **Payload**: `auth: null` / Delete `/messages/msg_123`
* **Intent**: Sender or third-party attempts to delete their sent contact record to hide proof or interrupt administrative review.
* **Result**: **REJECTED (Permission Denied)**

### T8: Admin Role Self-Assignment
* **Payload**: `auth: { uid: "hacker_uid" }` / Create to `/admins/hacker_uid`
* **Data**: `{"isAdmin": true}`
* **Intent**: User tries to register their UID in the admin collection to gain system access.
* **Result**: **REJECTED (Permission Denied)**

### T9: ID Character Poisoning
* **Payload**: `auth: { uid: "robiulhossain" }` / Create to `/experiences/invalid%20character%20with%20slashes%2f`
* **Intent**: Inject weird Unicode glyphs and URL encodings into the ID path to disrupt routing indices.
* **Result**: **REJECTED (ID fails regex guard check)**

### T10: Message Status Bypass
* **Payload**: `auth: null` / Update to `/messages/msg_123`
* **Data**: `{"isRead": true}`
* **Intent**: Visitor attempts to mark their own message as read, interfering with lead priority workflows.
* **Result**: **REJECTED (Permission Denied, updating isRead is Admin Only)**

### T11: Resume URL Redirection Hijack
* **Payload**: `auth: { uid: "guest" }` / Set `/resume_config/singleton`
* **Data**: `{"pdfUrl": "https://malicious-scam-site.com/exploit.exe", "lastUpdated": "2026-05-27T10:17:00Z"}`
* **Intent**: Malicious guest changes Robiul's CV link to point to high-risk malware.
* **Result**: **REJECTED (Permission Denied)**

### T12: Unbounded Array Ingestion
* **Payload**: `auth: { uid: "robiul_admin" }` / Create to `/skills/cat_over`
* **Data**: `{"name": "Oversized", "skills": [{ "name": "Proficiency Spike", "proficiency": 100 }].repeat(500)}`
* **Intent**: Push massive array blocks to trigger quota exceptions on database reads.
* **Result**: **REJECTED (List size exceeds bounds restriction of MAX 30 items per category)**

---

## 3. Test Simulation Framework (Local Assertions)

In our portfolio architecture, security is guaranteed twice:
- **Server-Side**: Safe firestore rules enforcing access restrictions (implemented below).
- **Client-Side**: Input sanitization, reCAPTCHA-like security guards, and precise auth state evaluations.
