# n8n ETL Pipeline for Student Data (Week 3 Day 3)

One n8n workflow that takes a messy `students.csv` from Google Drive, cleans it, filters it, and saves `students_clean.csv` back to the same Drive folder. Runs start to finish from one click, every node green.

## Workflow

Manual Trigger → Google Drive (Download) → Extract from File (CSV) → Code (clean) → Remove Duplicates → Filter → Convert to File (CSV) → Google Drive (Upload)

n8n 3.6.8, self-hosted with Docker on Windows. Google Drive connected with my own Google Cloud OAuth client.

## Decisions (made before building)

- **Duplicate rule:** same email = same student. Checked on the cleaned (trimmed, lowercased) email. Result: **no duplicates found** in this file. I did not add fake duplicates.
- **Bad emails:** no row is dropped for a bad email. A new `Email_Status` column says what happened:
  - `valid`: email was already correct (29)
  - `auto-fixed`: domain was there but `.com` was missing, e.g. `manojk@gmail` → `manojk@gmail.com` (10). Rule-based fix in the Code node.
  - `needs verification`: nothing after the `@`, or no `@` at all, e.g. `ravikumar@`, `karthik123` (11). Not guessed, because a guessed domain could be someone else's address.
- **Filter rule:** keep only students whose fee is paid (`Fee_Paid = Paid`).
- Missing phone or city is kept blank, not guessed.

## Cleaning done in the Code node

- Trim spaces on every field
- Names and cities in Title Case (`PRIYA S` → `Priya S`, `CHENNAI` → `Chennai`)
- Emails lowercased, then checked/fixed as above
- Course names unified (`ml`, `machine learning`, `ML` → `Machine Learning`; `PYTHON` → `Python`)
- `Fee_Paid`: yes/YES/Yes → `Paid`, everything else → `Not Paid`

Code: [`transform-code.js`](transform-code.js)

## Rows in and out

| Step | Rows |
|---|---|
| students.csv (in) | 50 |
| After Remove Duplicates (by email) | 50 (no duplicates found) |
| After Filter (Fee_Paid = Paid) | 33 kept, 17 not paid filtered out |
| students_clean.csv (out) | **33** |

## Files

- `students.csv`: messy input
- `students_clean.csv`: clean output
- `transform-code.js`: Code node JavaScript
- `screenshots/`: workflow canvas and before/after CSVs

## Demo video

[`video/n8n-ETL-Student-Pipeline.mp4`](video/n8n-ETL-Student-Pipeline.mp4): a 42-second walkthrough made from the screenshots (not a live run recording), showing the pipeline from messy input to 50 → 50 → 33 clean output.
