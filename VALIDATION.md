# v0.8.4 FamilyMart tracking-number OCR validation - 2026-11-30

- FamilyMart picking slips now show the carrier's 11-digit order number (訂單編號 in the shipping section) as the tracking number. The number comes from the existing local OCR pass and must appear on exactly one line, read with confidence of at least 70. The 蝦皮訂單編號 and 廠商編號 fields never match. A second reading of the isolated line, on a white border, must agree exactly at confidence of at least 60. Otherwise the slip keeps 單號請見寄件單 and the missing-tracking warning. The batch is never blocked, because the number is display-only. Order-ID reading and pairing are unchanged.
- All 39 automated tests (two new), TypeScript checking and production/offline builds passed. The new tests cover field selection (Shopee ID, vendor number, wrong length, duplicates, low confidence) and the reader flow. That flow includes an agreeing second reading, disagreeing, low-confidence and empty second readings, and the absence of an extra OCR call when no tracking line exists.
- In the dev-server browser, the six de-identified sample files were selected through the tool's own file input and converted into 4 orders / 8 pages / 17 units. No missing-tracking warning appeared, and the FamilyMart picking slip shows 全家 10000000004. The first OCR pass read that line at confidence 88; the isolated second reading agreed at 87. The same first pass misread the vendor number's last digit, which supports requiring two readings. `sample-output/` was regenerated.
- Installer built with the same Node v24.22.0 runtime. Public-package scan passed: 298 archive entries, 294 manifest files, zero configured private-identifier matches. The packaged bundle contains v0.8.4 and the FamilyMart tracking rule. The EXE SHA-256 `3edc023817e0dffb23cc04826149e7ebe821df1f05e0ab5b8436eb4ac7346a7d` matches its checksum file. The two-page PDF guide was rebuilt, and both pages were inspected.
- Not verified: real FamilyMart labels (only the de-identified sample was read), the automated installation lifecycle test, and an in-place update from v0.8.3.

No physical printer job was performed during validation.

## 繁體中文版

- 全家揀貨單現在會把寄件專用區的 11 碼「訂單編號」當作物流單號印出。單號取自原本的本機 OCR 結果，必須恰好只有一行符合，且信心值至少 70；「蝦皮訂單編號」與「廠商編號」不會被誤認。接著把那一行單獨裁下、加白邊再讀第二次，結果必須完全一致且信心值至少 60。否則揀貨單維持顯示「單號請見寄件單」並提醒缺少單號。因為單號只用於顯示，不會中止整批；蝦皮訂單編號的辨識與配對規則不變。
- 39 項自動測試（新增 2 項）、TypeScript 檢查及正式／離線建置全部通過。新測試涵蓋欄位判斷（蝦皮訂單編號、廠商編號、長度不符、重複、信心不足），以及完整辨識流程：第二次一致、不一致、信心不足或空白，還有沒有單號行時不會多做一次辨識。
- 在開發伺服器的瀏覽器中，透過工具本身的選檔欄位選入六份去識別化範例檔，轉成 4 筆訂單／8 頁／17 件。沒有出現缺少單號的警告，全家揀貨單顯示「全家 10000000004」。第一次辨識讀到這一行的信心值為 88，單獨裁切的第二次為 87 且一致。同一次辨識把廠商編號的最後一碼讀錯，說明需要讀兩次核對。`sample-output/` 已重新產生。
- 安裝檔使用同一個 Node v24.22.0 執行環境。公開版套件掃描通過：298 個封存項目、294 個清單檔案、0 筆設定的私人識別字。安裝包內含 v0.8.4 與全家單號辨識規則。EXE 的 SHA-256 `3edc023817e0dffb23cc04826149e7ebe821df1f05e0ab5b8436eb4ac7346a7d` 與校驗檔一致。兩頁 PDF 說明已重新產生，兩頁都已檢查。
- 尚未驗證：真實全家寄件單（只讀過去識別化範例）、自動安裝流程測試、從 v0.8.3 原地更新。

驗證期間未以實體印表機列印。

# v0.8.3 picking-slip carrier and page-label validation - 2026-11-30

- The picking slip's recipient row is replaced by a carrier row: carrier name plus tracking number. Carriers are 蝦皮店到店 (shipping number), 新竹物流, 7-11 (delivery service code) and 全家. Unrecognised home-delivery labels show 其他物流. HCT prints its tracking number without a field label; it is read only when exactly one standalone 10-digit number appears in the shipping area. FamilyMart labels are image-only, so no tracking number is OCR'd or guessed; the slip shows 單號請見寄件單 and the batch warns that a tracking number is missing.
- Page numbering is simplified to one centered label below each page: `NN-1` for the shipping label, `NN-2` for the first picking slip, and `NN-3` onward for continuation pages. The top-right batch counter and both bottom-left footers were removed. `scripts/verify-multi-output.py` now groups pages by these labels; it was not run in this release because it needs local source PDFs.
- All 37 automated tests (one new), TypeScript checking and production/offline builds passed. The new test covers carrier naming, the carrier and tracking text, the missing-tracking placeholder and warning, and `NN-k` labels across a continued order. It also checks that the old counters are absent.
- In the dev-server browser, the full import pipeline converted the de-identified six-file sample batch into 4 orders / 8 pages. Carrier and tracking values read were: 蝦皮店到店 TW2600000000001, 新竹物流 5000000002, 7-11 H00000000003, and 全家 (none). All pages were rendered and inspected; `sample-output/` was regenerated from this run.
- Installer built with the Node v24.22.0 runtime taken from the existing installation; its OpenJS Foundation signature is valid. Public-package scan passed: 298 archive entries, 294 manifest files, zero configured private-identifier matches. The packaged bundle contains the new picking-slip text and v0.8.3. The EXE SHA-256 `503ffbc591d326bda7d4d730760c1e22a3a07346818a23607de194ca6107165a` matches its checksum file and the GitHub release asset digest.
- The automated installation lifecycle test was not run: it stops by design when a public installation already exists.
- The two-page PDF guide was built with reportlab 4.2.5 (Python 3.9), and both rendered pages were inspected. The GitHub release v0.8.3 has the installer, checksum, HTML guide and PDF guide attached.
- Installed copy on the development machine: version 0.8.3, state `complete`, and all 294 installed files match their recorded hashes. The local server started and served the v0.8.3 page; ports 53178–53187 were unavailable, so it selected port 50353.

No physical printer job was performed during validation.

## 繁體中文版

- 揀貨單的「收件人」欄改為「物流」欄，顯示物流名稱與物流單號：蝦皮店到店（寄件編號）、新竹物流、7-11（交貨便服務代碼）、全家。無法辨識的宅配物流顯示「其他物流」。新竹物流的單號沒有欄位名稱，只有寄件區內恰好出現一個獨立的 10 位數字時才讀取。全家寄件單是圖片，不 OCR、不猜單號，揀貨單顯示「單號請見寄件單」，並提醒本批有缺少物流單號的揀貨單。
- 頁碼簡化為每頁下方置中一個標示：`NN-1` 為寄件單、`NN-2` 為第一張揀貨單、`NN-3` 起為續頁。移除揀貨單右上角的批次編號與兩種頁面左下角的頁面標示。`scripts/verify-multi-output.py` 改為依新標示分組；本版未執行，因為需要本機原始 PDF。
- 37 項自動測試（新增 1 項）、TypeScript 檢查及正式／離線建置全部通過。新測試涵蓋物流名稱判斷、物流與單號文字、缺單號的提示文字與警告、續頁訂單的 `NN-k` 標示，並確認舊頁碼已移除。
- 在開發伺服器的瀏覽器中，以完整匯入流程將六份去識別化範例檔轉成 4 筆訂單／8 頁。讀到的物流與單號為：蝦皮店到店 TW2600000000001、新竹物流 5000000002、7-11 H00000000003、全家（無）。所有頁面都已算圖檢查，`sample-output/` 依這次結果重新產生。
- 安裝檔使用現有安裝內的 Node v24.22.0 執行環境，OpenJS Foundation 數位簽章有效。公開版套件掃描通過：298 個封存項目、294 個清單檔案、0 筆設定的私人識別字。安裝包內含新版揀貨單文字與 v0.8.3。EXE 的 SHA-256 `503ffbc591d326bda7d4d730760c1e22a3a07346818a23607de194ca6107165a` 與校驗檔及 GitHub 發行附件的摘要一致。
- 未執行自動安裝流程測試：本機已有公開版安裝時，該測試依設計會直接中止。
- 兩頁 PDF 說明以 reportlab 4.2.5（Python 3.9）產生，兩頁算圖都已檢查。GitHub 發行版 v0.8.3 附上安裝檔、校驗檔、HTML 說明與 PDF 說明。
- 開發電腦上的安裝：版本 0.8.3、狀態 `complete`，294 個已安裝檔案的雜湊全部與紀錄相符。本機服務已啟動並提供 v0.8.3 頁面；53178～53187 埠無法使用，因此自動改用 50353 埠。

驗證期間未以實體印表機列印。

# v0.8.2 FamilyMart OCR and multi-label PDF validation - 2026-11-11

- FamilyMart confirmation now reads unchanged ID pixels in a separate image with a small source margin and white border. The supplied page's browser confirmation previously inserted an extra character at confidence 53; both ID readings now match at confidence 83. Existing confidence thresholds and exact character matching remain unchanged.
- Original 7-Eleven A4 sheets are separated by their carrier grid before reading each order ID, service code and named recipient. Original packing sheets with one table in each page half are parsed separately, including their notes. Nonblank unreadable cells, text crossing regions, incomplete tables, duplicate documents and missing counterparts still stop the whole batch.
- All 36 automated tests, TypeScript checking and production/offline builds passed. Coverage includes the padded OCR image, conflicting/low-confidence confirmations, off-center and short cutting guides, cell isolation, two packing tables and notes, blank/unreadable cells, and existing matching/layout guards.
- The final v0.8.2 production browser converted the supplied six-file batch into 22 orders / 44 pages / 28 product rows / 86 units. The PDF was downloaded through the browser. Independent pdfplumber extraction matched every product name, specification, SKU and quantity. All 64 barcode/QR occurrences in the 203 dpi output matched the 300 dpi source reference; every output page measures 100 x 150 mm. All pages were rendered, with a contact sheet and detailed FamilyMart and both 7-Eleven groups inspected.
- Earlier single-label FamilyMart and 7-Eleven fixtures still produce two matched orders / four pages. Browser missing-packing and duplicate-shipping checks block the batch and clear the download link. Source PDFs, rendered previews and local receipts remain excluded from Git and the installer.
- The v0.8.2 installer package scan passed with 298 archive entries and no configured private-identifier matches. All 294 manifest files match their hashes, and all 229 packaged application files match the tested build. The included Node runtime has a valid OpenJS Foundation signature. Installer code is unchanged. The user subsequently reported a successful installation and operation; the local installed manifest confirms v0.8.2 with state `complete`. A new automated installation lifecycle test was not run.

No physical printer job was performed during validation.

# v0.8.1 PDF-only workflow validation - 2026-11-09

- Simplified the main screen and moved download instructions, pairing rules, printing guidance and privacy details into a separate local help page. Help is included in development, production, offline precaching and the installer from one HTML source.
- Removed the PDF + Excel mode, workbook parser, Excel-only matcher and legacy shipping reader. Removed SheetJS from the dependency tree and package. Five retired Excel-only tests were removed; PDF composition fixtures now use plain typed objects. The main JavaScript bundle decreased from approximately 1,616.55 kB to 1,245.90 kB after removal.
- All 29 remaining automated tests, TypeScript checking and production/offline builds passed. Coverage includes PDF limits, missing/duplicate/conflicting documents, matching order, five-product labels and continuation pages, and FamilyMart quadrant/identity guards.
- FamilyMart original image-only A4 labels are split in row-major quadrant order, with blank cells skipped. Local Traditional Chinese OCR reads the explicit Shopee order-ID field twice and requires agreement; it does not guess ambiguous characters or match by packing order. The preceding local v0.8.0 validation used one supplied real order and a synthetic four-plus-one multi-page fixture. Source documents and private receipts are excluded from this repository.
- Final installed v0.8.1 browser check: two synthetic PDFs, with reversed packing pages first, produced 5 matched orders / 10 pages / 15 units and two preview canvases per order. There is no import-mode selector. Opening help preserved the files and the output link. Help reloaded successfully while that tab's network was emulated offline; the override was then removed.
- Desktop UI and a 390 px responsive layout were inspected; no horizontal overflow. The final desktop screenshot shows the PDF-only controls. Screenshots and synthetic document artifacts remain outside the repository.
- In-place update from v0.8.0 succeeded. All 294 installed files matched their manifest; help is served locally and the obsolete Excel package is absent. Installer extraction cleanup succeeded. The existing shipping app remains available through its desktop shortcut.
- Final public-package scan passed: 298 archive entries, zero configured private-identifier matches, and no source-order files. A separate source/installer check found no supplied real-order identifiers or common credential patterns. Both pages of the revised PDF guide were rendered and inspected.
- Task-owned temporary preview services were stopped; installer build staging is disposable and cleaned after preserving the verified EXE, ZIP, checksum and guides. Unrelated services are untouched.

No physical XP-420B print was sent in this UI update. Earlier real-document output checks remain separate from the final synthetic browser test.

# Historical v0.7.1 branding validation - 2026-11-06

- Replaced the footprint artwork with an image-generated cream/pink paw mascot. Updated app/favicons, PWA maskable artwork, header/help/empty-state visuals, Windows setup artwork, versioned shortcut icons, and guide branding. Parsing, matching, cropping and PDF composition source files are unchanged from v0.7.0.
- All 28 automated tests, TypeScript and production/offline builds passed. The first test attempt failed inside the restricted Windows user-info sandbox before executing tests; the normal local execution passed.
- Local update from v0.7.0 to v0.7.1 completed successfully. The installer removed its own extraction directory. The installed manifest and shortcut are verified separately in a local receipt.
- The production browser displayed v0.7.1 with all four mascot/icon images loaded. Desktop layout was visually inspected; the 390 px responsive check reported 375 px document width and a 339 px input card, with no horizontal overflow. Old open tabs may keep the prior offline worker active until closed.
- No new real-order browser conversion is claimed for this visual-only update: the browser file chooser timed out before selecting files. Existing v0.7.0 real-document verification remains below; synthetic pairing and layout tests were rerun successfully.
- The two-page PDF guide was rendered and visually inspected. The sharing-package scanner inspected 272 package entries and found zero configured private-data matches; the installer payload contains no PDF/Excel order fixtures.
- FamilyMart split-file support is not implemented: standalone shipping identification still requires a 7-Eleven service code. A reusable order-ID pairing layer and earlier simulated combined-page tests do not establish support for the actual FamilyMart download format.
- User-authorized GitHub release preparation includes the verified installer, checksum, two-page PDF guide, standalone HTML guide and public validation summary. Original customer documents and local verification receipts remain excluded.

# v0.7.0 validation - 2026-11-06

- Mixed import now recognizes original combined A4 pages, standalone 7-Eleven A4 shipping labels, and standalone packing tables. The entire selection is paired by exact Shopee order ID and ordered by shipping-page position. Page offsets count every input page, including standalone packing pages.
- The supplied four-file batch contained 8 store-delivery orders, 1 HCT order and 1 7-Eleven order. It produced 10 orders / 20 pages / 15 product rows / 22 units. The separate 7-Eleven documents form one order; filenames and packing-file position do not determine pairing.
- A new package-number guard initially misread content-stream concatenation of HCT's `package 1` and a separate carrier number. It now reads spatial lines with separators. The actual HCT page and a synthetic regression case pass. All 28 automated tests, TypeScript and production/offline builds passed.
- Production browser conversion passed with the packing file first and last. Removing its counterpart and adding a duplicate both blocked the entire batch and cleared the old download link. The browser adapter could not export blob downloads; the retained PDF was saved using the same production conversion/composition functions with a local PDF.js/Canvas adapter, rather than claiming a browser-download test passed.
- Independent pdfplumber extraction matched every product name, specification, SKU and quantity. All 28 source barcode/QR occurrences decoded identically at 203 dpi. Picking slips contain no newly added barcodes. Every output page measures 100 x 150 mm. All pages were rendered; the contact sheet and detailed 7-Eleven shipping/picking pages were visually inspected.
- Public EXE v0.7.0 was compiled with the previously verified official Node runtime and original license. The runtime hash and OpenJS signature were checked. The public package scan passed with 269 archive files and zero configured private-identifier matches; order PDFs and private QA data are excluded. The two-page guide and embedded UI explain separate 7-Eleven downloads.
- The installed v0.5.1 copy was upgraded in place to v0.7.0. A modified old guide was backed up before updating. Installation completed, all 265 installed files matched their manifest, and the updated installed app converted the same four-file batch into 10 orders / 20 pages / 22 units. No new uninstall test was performed; the installer implementation is unchanged from the previously tested release.
- Retained local results: `output/share/0.7.0`, `output/pdf`, and `output/private-qa/mixed-070`. Customer-bearing source PDFs, generated labels, screenshots and private QA data are excluded from Git and release assets. Automated fixtures use synthetic identifiers and products.
- The release privacy audit checked candidate source files and reachable Git history against identifiers extracted from the supplied orders, and scanned the decompressed installer payload and guide text/metadata. No known order identifiers, credential patterns or personal absolute paths were found. The embedded production files matched a fresh build. Release attachments are limited to the installer, its checksum, PDF/HTML guides and the public validation summary.
- The disposable preview process on port 5189 and temporary build/extraction directories were cleaned up. The updated installed application and its local server were retained for normal use. Resource receipts remain local; unrelated applications and older release assets were not changed.

No physical XP-420B print job was sent. Continue to select the actual 4 x 6 stock and actual size / 100% for a first hardware trial. FamilyMart still lacks an original real-order sample.

## Historical v0.6.0 validation - 2026-10-28

- Picking slips now use a black-grid table with recipient, order ID, product name, specification/SKU and quantity, plus existing notes and unit totals. They do not add order barcodes, store names, phone numbers, delivery-method or monetary fields. Shipping artwork and its existing codes remain intact. Sparse orders do not receive enlarged type; dense ordinary five-product orders fit on one picking page, while long notes still continue within their order.
- Recipient extraction requires an explicit recipient label and readable text. It supports differently sized text sharing one visual row, including the provided 7-Eleven artwork. Missing, unlabelled, bitmap or ambiguous names display a visible referral to the shipping label. No name OCR is attempted.
- 7-Eleven's service code is distinguished from its logistics barcode. Generic numeric carrier order identifiers do not replace Shopee IDs; conflicting shipping/packing IDs still fail closed.
- TypeScript and production/offline build passed, with 20 automated tests. The production browser converted the retained real PDF + Excel fixture into 2 orders / 4 pages / 6 units. Independent table extraction matched every product name, specification, SKU and quantity.
- The new 7-Eleven and FamilyMart files supplied by the user are already rearranged labels. Original Shopee A4 downloads were unavailable. Private synthetic A4 fixtures combine their real shipping artwork with clearly marked test products; these produced 2 orders / 4 pages / 10 product rows / 30 units. Each picking page contains five products. This verifies the assumed geometry, not every real carrier A4 layout.
- Independent rendering and decoding at 203 dpi matched all 12 barcode/QR occurrences across the real legacy and simulated-carrier results. No new barcode appeared on any picking page. Every output page measures 100 x 150 mm; product text stayed within printable bounds. All output labels and both guide pages were rendered and visually inspected.
- Browser checks passed for multi-file conversion, stale-download clearing, duplicate blocking, and rejection of already rearranged 10 x 15 files in A4 mode. The latter intentionally does not attempt to reconstruct garbled product text from the reference samples.
- Public EXE v0.6.0 passed the privacy/manifest scan (269 package files, no configured private identifiers or order files). Isolated fresh install, bundled Node startup, file hashes, four test shortcuts, update and uninstall passed. Added test user files survived update/uninstall; the pre-existing real installation registry was unchanged.
- Shareable EXE and two-page guide: `output/share/0.6.0`. Private output examples: `output/pdf`. Evidence and simulation fixtures: `output/private-qa/layout-060`. Customer-bearing samples and test PDFs are excluded from Git and the installer.
- Task-owned browser and preview server were closed; port 5188 has no listener. Verified disposable package staging, isolated install data and QA package caches were removed by exact path. Results and cleanup receipts were retained; no existing application, container or printer setting was changed.

No physical printer job or production deployment was performed. Continue using actual size / 100% and the real 4 x 6 inch stock selection on the XP-420B. Carrier support still needs confirmation against the first available original Shopee A4 file.

## Historical v0.5.1 validation - 2026-10-27

- Both label types use 2.5 mm side margins (95 mm content width instead of 92 mm). Shipping artwork is proportionally enlarged and aligned to the top; source crop safety padding is 1.5 mm. Square artwork keeps its aspect ratio and therefore leaves space below.
- Picking-slip typography is unchanged. Independent comparison of all 40 real picking pages confirmed the exact same font sizes as v0.5.0. No new large-font mode for small orders was added. The existing five-product and long-content pagination tests pass.
- TypeScript and the Vite/offline production build passed; all 16 automated tests passed. PDFs request actual-size printing and paper selection by PDF page size, but printer dialogs may override these preferences.
- Real HCT and Shopee input produced 40 orders / 80 pages / 54 product rows / 171 units. Independent extraction matched all names, SKUs, variants, order sequence and quantities; all 115 barcode / QR occurrences decoded identically at 203 dpi. All pages were rendered and inspected, including detailed samples from both carriers.
- Legacy PDF + Excel produced 2 orders / 4 pages / 6 units; all six source barcode / QR occurrences matched at 203 dpi after the crop change.
- Every output page measures 100 x 150 mm. A four-page, two-carrier trial PDF is supplied separately from the public package. The customer-free calibration PDF has independently checked 50 x 50 mm and 95 x 145 mm rectangles; its preview was inspected.
- Public v0.5.1 EXE passed isolated fresh-install, bundled-runtime startup, file-hash, shortcut, update and uninstall checks. The existing installation registry was unchanged; added synthetic user files survived update/uninstall. Public package privacy scan passed with 269 files and zero configured private-identifier matches.
- The updated two-page public guide was rendered and inspected. Release artifacts are in `output/share/0.5.1`, trial/calibration PDFs in `output/pdf`, and private verification receipts in `output/private-qa/layout-051`.

No physical print was sent. The photo suggests additional print scaling: the old PDF already had 92 mm-wide picking rules, much wider than they appeared on the stock. This is an inference, not a confirmed driver diagnosis. The newly installed XP-420B initially reported USER paper at about 80 x 130 mm and only 76 mm printable width. A generic DEVMODE change did not survive independent readback, so the original defaults were restored from the saved local backup. The user then selected the driver's 4 x 6 stock (101.6 x 152.4 mm, with 1.3 mm exposed liner on each side) in the preferences UI. The user is handling that dialog; saving the new default remains unverified. The guide now supports selecting either real stock size, with actual-size / 100% printing and one PDF page per sheet. The calibration square must measure 50 x 50 mm on either stock. Hardware feed, printable area and scanner readability still require an XP-420B trial.

## Historical v0.5.0 validation — 2026-10-27

- TypeScript / Vite production build passed; 16 automated tests passed. New cases cover generic carrier layouts, missing and conflicting identifiers, separator/crop boundaries, and batch input limits.
- Actual HCT input: 5 orders / 10 output pages / 7 product rows / 70 units. Actual Shopee store-delivery input: 35 orders / 70 output pages / 47 product rows / 101 units.
- Merged output: 40 orders / 80 pages / 54 product rows / 171 units. Independent extraction matched order sequence, product names, SKUs, variants and quantities; every page measures 100 × 150 mm.
- All 115 source barcode / QR occurrences decoded identically in the output at 203 dpi. All output pages were rendered; the contact sheet and detailed shipping/picking pages were inspected.
- HCT shipping artwork is retained from the original PDF. When its tracking number has no recognizable field label, the picking page says to consult the original shipping label rather than guessing; the order ID remains the matching key.
- Synthetic FamilyMart / 7-Eleven fixtures using the assumed A4 upper-left label and lower packing table produced 2 orders / 4 pages / 5 units with both barcodes preserved. These are layout simulations, not validation of real carrier documents.
- Browser checks passed: individual files, combined files, append/reorder/remove, stale-result clearing, duplicate-order rejection, whole-batch failure on an invalid second file, and mode changes. Legacy PDF + Excel retained 2 orders / 4 pages / 6 units.
- Production-build offline reload and conversion of the real 40-order batch passed. No external requests occurred during conversion; localStorage and sessionStorage remained empty. No horizontal overflow at 390 px.
- Public EXE was tested in an isolated path with Chinese characters and spaces: fresh install, bundled Node startup, installed file hashes, four test shortcuts, update, and uninstall passed. Added user files survived update/uninstall; the pre-existing installation registry was unchanged.
- This Windows host excludes every port in the preferred 53178–53187 range. The installer successfully selected an available port without changing Windows exclusions or stopping other services. The selected port is retained for later launches.
- Public package privacy scan passed (269 package files, zero configured private-identifier matches). Customer/order fixtures and generated label PDFs remain outside Git and the public package.
- The updated two-page PDF guide was rendered and checked. Release artifacts are under `output/share/0.5.0`; private verification receipts are under `output/private-qa/2026-10-27`.

No physical XP-420B print was sent. First print one complete order at actual size / 100% on 100 × 150 mm stock and check feeding, margins and scanner readability. Real FamilyMart and 7-Eleven PDFs still need a first-sample check; unsupported or ambiguous layouts fail instead of silently omitting orders.

## Historical v0.4.0 validation — 2026-10-22

- TypeScript / Vite production build passed.
- 12 automated tests passed: glyph-aware column splitting, wrapped SKU, five rows, malformed quantities, missing headers, duplicates, legacy matching and label pagination.
- A supplied combined PDF produced 7 orders / 14 labels / 10 product rows / 11 units. Source and result are excluded from Git and releases.
- Independent pdfplumber extraction matched names, SKUs, variants and totals on all seven picking pages.
- All pages measure 100 × 150 mm. All 21 source barcode / QR occurrences decoded identically in the output at 203 dpi.
- Rendered all 14 labels and inspected the contact sheet and detailed picking page.
- Edge UI: single-file import/download, unsupported input blocking, mode changes and clearing passed. No horizontal overflow at 390 px.
- Legacy PDF + Excel mode retained 2 orders / 4 pages / 6 units in the local sample.
- Offline reload and conversion passed. No external resource requests or order values in localStorage/sessionStorage.
- Public EXE: fresh install, bundled runtime, port conflict fallback, repeat launch reuse, file hashes, shortcuts, registry, update and uninstall passed. Added synthetic user files survived update/removal.
- Public v0.3.1 to v0.4.0 upgrade passed: retired shortcuts removed, new paw icon linked, user file retained.
- Existing unrelated service retained with the same process and start time.
- Installer and two-page guide use the new name and paw icon. Package privacy scan found no configured private identifiers or order/customer files.

No physical XP-420B print was sent. Verify paper feed, darkness, margins and scanning on the printer before bulk printing. Only the documented store-delivery PDF layout has been validated; other logistics layouts require samples.
