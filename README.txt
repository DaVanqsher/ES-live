PRIVATE GOOGLE SHEETS DASHBOARD — ONE-TIME SETUP

Your Sheet stays restricted. The dashboard uses the Google account that deploys it
and the Google Sheets read-only API. No data is written back to Google Sheets.
Deploy to Only myself; do not choose Anyone for business-confidential data.

1. Open https://script.google.com/ with the Google account that can open your Sheet.
2. Create a New project. Name it Daily Business Dashboard.
3. Replace the contents of Code.gs with the contents of the supplied Code.gs.
4. Click + beside Files, choose HTML, name it Dashboard, and replace the entire
   contents with the supplied Dashboard.html (open using a text editor).
5. In Project Settings, check Show "appsscript.json" manifest file in editor.
   Return to Editor; replace appsscript.json with the supplied appsscript.json.
   This adds the Sheets advanced service and restricts OAuth to read-only Sheets.
   If the service is unavailable, under Services click + and add Google Sheets API.
   For a standard Cloud project, enable Google Sheets API in that project's console.
6. Save. Click Deploy > New deployment > Web app. Set Execute as: Me and
   Who has access: Only myself. Deploy and authorize the requested read-only
   Google Sheets permission in your own account. Open the deployment URL.
7. The dashboard automatically attempts to fetch the existing linked worksheet
   (gid=0). If the tab lacks a Date or Report Date column, open Connection settings,
   enter the actual date of the report, then click Save & connect.
   Set Header row if needed. Use Refresh from Sheet any time.

Every 5 minutes by default (when the dashboard tab is visible), it fetches the
sheet again, validates the required fields and updates dated snapshots. Manual
refresh can be used at any time. If sync fails, the previous report stays visible.

The compact hosted HTML includes the original report and tracker metadata,
but omits embedded product photos to make setup lighter. To recover the images,
open the original/downloaded live HTML first, click Backup data and save the JSON;
then open the private hosted dashboard, use Restore backup, and refresh the Sheet.
Or import your SKU Image Tracker. Excel, CSV, PDF and image chart exports are retained.
Google may limit browser downloads inside a web app; use the visible download link.

Sheet URL preconfigured:
https://docs.google.com/spreadsheets/d/166YZ-RTlPoDNtiez-SMKDrKZ8LvfX4k1xDeVoB_-YtQ/edit?gid=0#gid=0

Expected columns: ASIN, Order, Sales, Session, Spend, DRR, FC, Flex (godown).
Dates: YYYY-MM-DD or DD-MM-YYYY. One row per ASIN per date.
The private workbook was not accessible to the assistant, so no actual live
read or Apps Script deployment could be verified. The existing dashboard
schema is used and data is validated before it can replace a snapshot.
