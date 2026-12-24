# Security Summary

**Reviewed Files**: 8 (`index.html`, `server.js`, `firestore.rules`, `firebase-blueprint.json`, `sw.js`, `privacidade.html`, `termos.html`, `package.json`)
**Issues Resolved**: 6

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| CSV Spreadsheet Injection | `index.html` | 1071 | User-entered employee names, roles, sectors, and swap notes starting with `=`, `+`, `-`, or `@` were exported raw into CSV files. | Medium | Fixed | Added `csvSafe()` neutralization prefixing leading formula trigger characters with `'` inside `csvText()`. |
| Cross-Unit Data Overwrite on Cancelled Switch | `index.html` | 2901 | Cancelling the confirmation dialog when switching to another cloud workspace still bound the local DB to the target workspace ID and listeners. | High | Fixed | Moved confirmation prompt before detaching active listeners or updating `cloudWorkspaceId`, aborting cleanly on cancel. |
| Unsafe JSON Backup Restoration & Detached Sync | `index.html` | 1133 | `validateBackup()` only checked truthiness rather than string/object types, assigned `db = o` directly, had no pre-restore safety snapshot, and wiped active `cloudWorkspaceId`. | Medium | Fixed | Enforced strict plain-object/type checks, normalized output keys, added automatic pre-restore snapshot (`efetivo19-pre-restore-v1`), preserved active cloud workspace link, and blocked read-only viewers inside `applyBackup()`. |
| Unbounded File Upload Reads | `index.html` | 2722 | Importing JSON/CSV/XLSX did not enforce a file size limit before reading into browser memory. | Low | Fixed | Added a 10 MB upper bound on `#import`, `#hsheet`, and `#sheet` file inputs. |
| Stale Cloud Workspace Index Link & Payload Size | `index.html` | 1244, 2911 | Removed members kept a stale link under `/users/{uid}/workspaces/{wsId}`, and large audit logs could push `state/current` near Firestore's 1 MiB ceiling. | Low | Fixed | Added self-cleanup of stale `/users/{uid}/workspaces/{wsId}` links on denied/missing workspace checks and bounded `buildCloudStatePayload()` to <= 850 KB by trimming oldest history entries if needed. |
| Missing HTTP Security Headers | `server.js` | 28 | Express server responses lacked `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers. | Low | Fixed | Added security headers middleware for all responses while keeping iframe preview compatibility. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| Cloud Database Isolation & RBAC | `firestore.rules` | Denies all access by default (`allow read, write: if false`), requires verified email (`request.auth.token.email_verified == true`), disables blanket collection listing on `/workspaces` and `/invites`, enforces membership for reads, restricts state updates to `owner`/`supervisor` (`viewer` blocked), and validates field allowlists and server timestamps. |
| DOM Output Encoding | `index.html` | All user-controlled strings (`name`, `role`, `sector`, `unit`, `note`, `holiday`) rendered via `esc()` HTML entity encoding or `.textContent`. |
| Google Drive Token Handling | `index.html` | Uses narrow `drive.file` scope; OAuth access token stays strictly in memory and is never persisted to `localStorage`. |
| Dependencies | `package.json`, `bun.lock` | `bun audit` checked 155 packages with 0 known vulnerabilities. |

## PoC Verification

### Cross-Unit Overwrite on Cancelled Cloud Switch

#### Summary
| Field | Value |
|---|---|
| Issue Type | State Binding Before User Confirmation |
| Impact | High |
| Affected File | `index.html:2901` |
| Test Scenario | Supervisor connected to Unit A clicks "Entrar no detalhe" on Unit B, then clicks "Cancelar" on the data replacement confirmation prompt. |

#### How It Was Fixed
`connectWorkspace()` now reads `workspaces/{id}`, `members/{uid}`, and `state/current` up front, prompts before detaching listeners or changing `db.prefs.cloudWorkspaceId`, and exits immediately if cancelled.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | User clicks "Entrar no detalhe" (`connectWorkspace(wsId, true)`) | Fetches remote metadata and checks `hasAnyData()` |
| 2 | Confirmation prompt appears and user clicks Cancel (`okLoad === false`) | Hits `if(!okLoad){setSyncState({busy:false});return}` at `index.html:2923` |
| 3 | Listeners and `db.prefs.cloudWorkspaceId` remain untouched | **Handled Safely** |

#### Conclusion
**Fix Verified** - Cancelling a unit switch leaves the previous local data and active unit connection completely intact without cross-unit overwrite risk.

### CSV Formula Injection Neutralization

#### Summary
| Field | Value |
|---|---|
| Issue Type | Spreadsheet Formula Injection |
| Impact | Medium |
| Affected File | `index.html:1071` |
| Test Scenario | Exporting a CSV containing a collaborator name or note set to `=1+1` or `@SUM(A1:A2)`. |

#### How It Was Fixed
`csvSafe()` inspects every cell passed to `csvText()` and prepends an apostrophe (`'`) whenever a value begins with optional whitespace/control characters followed by `=`, `+`, `-`, or `@`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `peopleCSV()` or `swapAuditCSV()` passes `=1+1` into `csvText()` | Cell enters `csvSafe()` |
| 2 | `/^[\t\r ]*[=+\-@]/.test(s)` matches at `index.html:1071` | Prefixed to `'=1+1` before CSV quoting |
| 3 | Spreadsheet application opens CSV | **Handled Safely** (treated as plain text) |

#### Conclusion
**Fix Verified** - Untrusted strings cannot be interpreted as active spreadsheet formulas on export.
