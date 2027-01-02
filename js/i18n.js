// Daily Hishab — Bangla (build 38). Settings → Language: English or বাংলা, kept on this device.
// The app writes its screens in English. In Bangla mode this file reads what is put on the screen and shows the fixed words
// — the menus, the names of the pages, the buttons, the types of entry, the labels of the forms, the figures' names — in
// Bangla (DICT below). It changes nothing in the book: names you typed, amounts and dates are yours and stay as they are.
// Longer explanations under a box are still in English. To put more of the app in Bangla, add a line to DICT:
//   'The English words exactly as on the screen': 'বাংলা',
// A text that is not in DICT is tried in parts — "Amount (৳) *", "+ Category", "Expense · Cash", "Choose: Account" — so the
// parts that are known are shown in Bangla.
const DICT = {
  // ---- the menus and the pages
  'Dashboard': 'ড্যাশবোর্ড', 'Entries': 'এন্ট্রি', 'Income': 'আয়', 'Expense': 'খরচ', 'Payments': 'পেমেন্ট', 'Accounts': 'অ্যাকাউন্ট', 'Debts & Credits': 'দেনা-পাওনা', 'Shopping List': 'কেনাকাটার তালিকা', 'Shopping': 'কেনাকাটা',
  'Investments': 'বিনিয়োগ', 'Projects': 'প্রকল্প', 'Reports': 'রিপোর্ট', 'Income Tax': 'আয়কর', 'Masters & Categories': 'মাস্টার ও ক্যাটাগরি', 'Masters': 'মাস্টার', 'Categories': 'ক্যাটাগরি', 'Settings': 'সেটিংস',
  'Home': 'হোম', 'More': 'আরও', 'All pages': 'সব পাতা', 'All entries': 'সব এন্ট্রি', 'Add Entry': 'এন্ট্রি যোগ', 'Edit Entry': 'এন্ট্রি সম্পাদনা', 'Entry': 'এন্ট্রি', 'Quick Pages': 'দ্রুত পাতা', 'Quick Entry': 'দ্রুত এন্ট্রি',
  'Search...': 'খুঁজুন...', 'Search': 'খুঁজুন', 'Refresh': 'রিফ্রেশ', 'This device': 'এই ডিভাইস', 'Synced': 'সিঙ্ক হয়েছে', 'Syncing': 'সিঙ্ক হচ্ছে', 'Offline': 'অফলাইন', 'Sign in': 'সাইন ইন', 'Sync': 'সিঙ্ক',
  'Good morning,': 'সুপ্রভাত,', 'Good afternoon,': 'শুভ অপরাহ্ণ,', 'Good evening,': 'শুভ সন্ধ্যা,', 'Good night,': 'শুভ রাত্রি,', 'Admin': 'অ্যাডমিন', 'Accountant': 'হিসাবরক্ষক',
  // ---- buttons and common words
  'Save': 'সংরক্ষণ', 'Cancel': 'বাতিল', 'Edit': 'সম্পাদনা', 'Delete': 'মুছুন', 'Add': 'যোগ', 'Close': 'বন্ধ', 'Change': 'বদলান', 'Show': 'দেখান', 'Hide': 'লুকান', 'OK': 'ঠিক আছে', 'Yes': 'হ্যাঁ', 'No': 'না', 'Print': 'প্রিন্ট', 'Share': 'শেয়ার',
  'Export': 'এক্সপোর্ট', 'Save Edit': 'সম্পাদনা সংরক্ষণ', 'Reverse': 'বাতিল করুন', 'Reversed': 'বাতিল হয়েছে', 'Edited': 'সম্পাদিত', 'Choose': 'বাছাই করুন', 'Select…': 'বাছাই করুন…', 'None available': 'কিছু নেই', '— None —': '— কিছু না —',
  'Saved ✓': 'সংরক্ষিত ✓', 'Edit saved ✓': 'সম্পাদনা সংরক্ষিত ✓', 'Deleted': 'মুছে ফেলা হয়েছে', 'Show more': 'আরও দেখান', 'Nothing found': 'কিছু পাওয়া যায়নি', 'No data': 'তথ্য নেই', 'None': 'নেই', 'Total': 'মোট', 'Status': 'অবস্থা',
  'Active': 'সক্রিয়', 'Inactive': 'নিষ্ক্রিয়', 'Closed': 'বন্ধ', 'Ended': 'শেষ', 'Completed': 'সম্পন্ন', 'Hidden': 'লুকানো', 'Settled': 'মিটে গেছে', 'Withdrawn': 'উত্তোলিত', 'Sold': 'বিক্রি হয়েছে', 'Cancelled': 'বাতিল',
  'Today': 'আজ', '7 days': '৭ দিন', 'This month': 'এই মাস', 'Last month': 'গত মাস', '3 months': '৩ মাস', '6 months': '৬ মাস', 'This year': 'এই বছর', 'Last year': 'গত বছর', 'All': 'সব', 'Custom': 'নিজে বাছুন', 'All time': 'সব সময়',
  'Month': 'মাস', 'Week': 'সপ্তাহ', '2 weeks': '২ সপ্তাহ', 'Day': 'দিন', 'Year': 'বছর', 'Other…': 'অন্য…', 'days': 'দিন', 'weeks': 'সপ্তাহ', 'months': 'মাস', 'years': 'বছর', 'Once (single premium)': 'একবার (একক প্রিমিয়াম)', 'At maturity only': 'শুধু মেয়াদ শেষে',
  // ---- the types of entry and the choices of the + button
  'Gift & Donation': 'উপহার ও দান', 'Transfer': 'ট্রান্সফার', 'Loans & Repayment': 'ঋণ ও পরিশোধ', 'Bill & Payments': 'বিল ও পেমেন্ট', 'Investment & Returns': 'বিনিয়োগ ও মুনাফা', 'Deposits, DPS & FDR': 'ডিপোজিট, ডিপিএস ও এফডিআর',
  'Deposits & FDR': 'ডিপোজিট ও এফডিআর', 'Insurance': 'বীমা', 'Adjustment': 'সমন্বয়', 'What do you want to record?': 'কী লিখতে চান?', 'Type of entry': 'এন্ট্রির ধরন', 'Change what this entry is': 'এই এন্ট্রির ধরন বদলান',
  'Salary, sales, earnings': 'বেতন, বিক্রি, উপার্জন', 'Paid now or on credit': 'নগদে বা বাকিতে', 'Sadaqah, Zakat, gifts': 'সদকা, যাকাত, উপহার', 'Between your accounts': 'নিজের অ্যাকাউন্টের মধ্যে', 'Give, take or repay': 'দেওয়া, নেওয়া বা পরিশোধ',
  'Bills, dues, advances': 'বিল, বকেয়া, অগ্রিম', 'Business, shares, bonds, profit': 'ব্যবসা, শেয়ার, বন্ড, মুনাফা', 'Open, add to, withdraw, interest': 'খোলা, জমা, উত্তোলন, মুনাফা', 'Premium, claim, maturity': 'প্রিমিয়াম, দাবি, মেয়াদপূর্তি',
  'Negative balance accepted': 'ঋণাত্মক ব্যালেন্স চলবে', 'Items to buy': 'যা কিনতে হবে',
  'Bought on credit (বাকি)': 'বাকিতে কেনা', 'Buy on Credit': 'বাকিতে কেনা', 'Sadaqah': 'সদকা', 'Gift / Hadiah': 'উপহার / হাদিয়া', 'Donation / Dan': 'দান', 'Zakat': 'যাকাত',
  'Loan Given': 'ঋণ দিলাম', 'Loan Received': 'ঋণ নিলাম', 'Loan Repayment Received': 'ঋণ ফেরত পেলাম', 'Loan Repayment Paid': 'ঋণ পরিশোধ করলাম', 'Repayment Received': 'ফেরত পেলাম', 'Repayment Paid': 'পরিশোধ করলাম', 'Loan Repaid to Me': 'ঋণ ফেরত পেলাম', 'Repay a Loan': 'ঋণ পরিশোধ',
  'Pay Bill': 'বিল পরিশোধ', 'Make Payment': 'পেমেন্ট দিলাম', 'Make Payment (দিলাম)': 'পেমেন্ট দিলাম', 'Receive Payment': 'পেমেন্ট পেলাম', 'Receive Payment (পেলাম)': 'পেমেন্ট পেলাম', 'Advance Payment': 'অগ্রিম পেমেন্ট',
  'Add Payable': 'দেনা যোগ', 'Add Payable (no cash)': 'দেনা যোগ (নগদ ছাড়া)', 'Add Receivable': 'পাওনা যোগ', 'Add Receivable (no cash)': 'পাওনা যোগ (নগদ ছাড়া)', 'Set-off (No Cash)': 'সমন্বয় (নগদ ছাড়া)', 'Net Settlement': 'নিট নিষ্পত্তি',
  'New Investment': 'নতুন বিনিয়োগ', 'Profit Received': 'মুনাফা পেলাম', 'Capital Withdrawal': 'মূলধন উত্তোলন', 'Buy Shares / Bonds': 'শেয়ার / বন্ড কেনা', 'Sell / Redeem': 'বিক্রি / ভাঙানো', 'Dividend / Coupon': 'লভ্যাংশ / কুপন',
  'Shares / Bonds Bought': 'শেয়ার / বন্ড কেনা', 'Shares / Bonds Sold': 'শেয়ার / বন্ড বিক্রি',
  'New Deposit': 'নতুন ডিপোজিট', 'New Deposit (Savings)': 'নতুন ডিপোজিট (সঞ্চয়)', 'New FDR': 'নতুন এফডিআর', 'New DPS': 'নতুন ডিপিএস', 'Add Deposit / Instalment': 'জমা / কিস্তি যোগ', 'Deposit / Instalment': 'জমা / কিস্তি',
  'Withdrawal / Encash': 'উত্তোলন / ভাঙানো', 'Withdraw Deposit / FDR': 'ডিপোজিট / এফডিআর উত্তোলন', 'Deposit / FDR Withdrawal': 'ডিপোজিট / এফডিআর উত্তোলন', 'Interest Received': 'সুদ / মুনাফা পেলাম',
  'Pay Premium': 'প্রিমিয়াম পরিশোধ', 'Claim / Maturity': 'দাবি / মেয়াদপূর্তি', 'Insurance Premium': 'বীমার প্রিমিয়াম', 'Insurance Claim': 'বীমা দাবি', 'Insurance Claim / Maturity': 'বীমা দাবি / মেয়াদপূর্তি',
  'Adjustment (+/−)': 'সমন্বয় (+/−)', 'Opening Balance': 'প্রারম্ভিক ব্যালেন্স', 'Opening Balance (+/−)': 'প্রারম্ভিক ব্যালেন্স (+/−)', 'Investment loss': 'বিনিয়োগে লোকসান', 'Insurance loss': 'বীমায় লোকসান',
  // ---- the entry form
  'Type': 'ধরন', 'Date': 'তারিখ', 'Amount': 'পরিমাণ', 'Account': 'অ্যাকাউন্ট', 'From account': 'যে অ্যাকাউন্ট থেকে', 'To account': 'যে অ্যাকাউন্টে', 'Category': 'ক্যাটাগরি', 'Sub-Category': 'সাব-ক্যাটাগরি', 'Sub-category': 'সাব-ক্যাটাগরি',
  'Description': 'বিবরণ', 'What was it for?': 'কী বাবদ?', 'Reference': 'রেফারেন্স', 'Notes': 'নোট', 'Reference / notes': 'রেফারেন্স / নোট', 'Service fee': 'সার্ভিস চার্জ', 'Fee as': 'চার্জের ধরন', 'Percent %': 'শতকরা %', 'Fee category': 'চার্জের ক্যাটাগরি',
  'Split amount': 'টাকা ভাগ করুন', 'Add another line': 'আরেকটি লাইন', 'Person / organization': 'ব্যক্তি / প্রতিষ্ঠান', 'Person / Organization': 'ব্যক্তি / প্রতিষ্ঠান', 'Partner / person': 'অংশীদার / ব্যক্তি', 'Partner / Person': 'অংশীদার / ব্যক্তি', 'Project': 'প্রকল্প', 'Person': 'ব্যক্তি',
  'Paid now': 'নগদে', 'On credit (বাকি)': 'বাকিতে', 'Paid now (৳)': 'এখন দিলাম (৳)', 'Reason for this edit': 'সম্পাদনার কারণ', 'Currency': 'মুদ্রা', 'Investment': 'বিনিয়োগ', 'Loan you gave': 'আপনার দেওয়া ঋণ', 'Loan you took': 'আপনার নেওয়া ঋণ',
  'Paid from account': 'যে অ্যাকাউন্ট থেকে দিলাম', 'Receive into account': 'যে অ্যাকাউন্টে পেলাম', 'Interest credited to': 'মুনাফা জমা হলো', 'Paid from account (leave empty if no cash moved)': 'যে অ্যাকাউন্ট থেকে দিলাম (নগদ না গেলে ফাঁকা রাখুন)',
  'Account (leave empty if no cash moved)': 'অ্যাকাউন্ট (নগদ না গেলে ফাঁকা রাখুন)', 'Name': 'নাম', 'Bank': 'ব্যাংক', 'Rate % a year': 'বার্ষিক হার %', 'Maturity date': 'মেয়াদপূর্তির তারিখ', 'Due date': 'পরিশোধের তারিখ', 'Loan name': 'ঋণের নাম',
  'Principal': 'মূল টাকা', 'First deposit': 'প্রথম জমা', 'Instalment': 'কিস্তি', 'Deposit every': 'কত দিন পরপর জমা', 'Every (number)': 'প্রতি (সংখ্যা)', 'of': 'এর', 'Number of instalments': 'কিস্তির সংখ্যা', 'Instalments it pays for': 'কয়টি কিস্তি বাবদ',
  'Premiums it pays for': 'কয়টি প্রিমিয়াম বাবদ', 'Coupons it pays for': 'কয়টি কুপন বাবদ', 'Deposit / FDR': 'ডিপোজিট / এফডিআর', 'Deposit / DPS / FDR': 'ডিপোজিট / ডিপিএস / এফডিআর', 'Insurance policy': 'বীমা পলিসি', 'Share / bond': 'শেয়ার / বন্ড', 'Interest of': 'কিসের মুনাফা',
  'Total paid': 'মোট দিলাম', 'Total received': 'মোট পেলাম', 'Units (shares)': 'ইউনিট (শেয়ার)', 'Units sold': 'বিক্রি করা ইউনিট', 'Units': 'ইউনিট', 'Sale / redemption': 'বিক্রি / ভাঙানো', 'Refund (IPO) — not a sale': 'ফেরত (আইপিও) — বিক্রি নয়',
  'All of it — nothing is left': 'সবটুকু — কিছু বাকি নেই', 'This ends the policy — matured, surrendered or the final claim': 'এতে পলিসি শেষ — মেয়াদপূর্তি, সমর্পণ বা শেষ দাবি', 'Transfer to Payable — I will not use this money': 'দেনায় রাখুন — এই টাকা আমি ব্যবহার করব না',
  'Allocate — choose what this payment is for': 'বণ্টন — এই পেমেন্ট কী বাবদ তা বাছুন', 'The rest of the money': 'বাকি টাকা', 'The rest goes to': 'বাকি টাকা যাবে', 'Amount sent': 'পাঠানো পরিমাণ', 'Kind of gift': 'দানের ধরন',
  '+ Add account': '+ অ্যাকাউন্ট যোগ', '+ Add person': '+ ব্যক্তি যোগ', '+ Add project': '+ প্রকল্প যোগ', '+ Add investment': '+ বিনিয়োগ যোগ', '+ Add Category': '+ ক্যাটাগরি যোগ', '+ Add Sub-Category': '+ সাব-ক্যাটাগরি যোগ', 'Enter amount': 'পরিমাণ লিখুন',
  // ---- Dashboard and the figures
  'All accounts': 'সব অ্যাকাউন্ট', 'Available Balance': 'ব্যবহারযোগ্য ব্যালেন্স', 'Balance': 'ব্যালেন্স', 'Tap for balance': 'ব্যালেন্স দেখতে চাপুন', 'Net Worth': 'নিট সম্পদ', 'Net worth': 'নিট সম্পদ', 'Income & expense': 'আয় ও খরচ',
  'Net surplus': 'নিট উদ্বৃত্ত', 'Received': 'পেলাম', 'Paid': 'দিলাম', 'Balances': 'ব্যালেন্স', 'Cash': 'নগদ', 'Bank & Mobile': 'ব্যাংক ও মোবাইল', 'Receivable (পাওনা)': 'পাওনা', 'Payable (দেনা)': 'দেনা', 'Credit card due': 'ক্রেডিট কার্ডের বকেয়া',
  'Interest to give away': 'দান করার সুদ', 'Recent entries': 'সাম্প্রতিক এন্ট্রি', 'All →': 'সব →', 'Net income': 'নিট আয়', 'Total expense': 'মোট খরচ', 'Paid expense': 'পরিশোধিত খরচ', 'By credit card': 'ক্রেডিট কার্ডে', 'Income by category': 'ক্যাটাগরি অনুযায়ী আয়',
  'Expense by category': 'ক্যাটাগরি অনুযায়ী খরচ', 'Income entries': 'আয়ের এন্ট্রি', 'Expense entries': 'খরচের এন্ট্রি', 'Payment entries': 'পেমেন্টের এন্ট্রি', 'Investment entries': 'বিনিয়োগের এন্ট্রি', 'Advance payments': 'অগ্রিম পেমেন্ট',
  'Bills paid': 'বিল পরিশোধ', 'By person': 'ব্যক্তি অনুযায়ী', 'All types': 'সব ধরন', 'Show reversed': 'বাতিলগুলো দেখান', 'Charges deducted': 'চার্জ বাদ', 'Project net profit': 'প্রকল্পের নিট মুনাফা', 'Project profit': 'প্রকল্পের মুনাফা', 'Project costs': 'প্রকল্পের খরচ',
  'Payments & bills': 'পেমেন্ট ও বিল',
  // ---- Accounts, deposits, insurance, loans
  'Card': 'কার্ড', 'Deposit': 'ডিপোজিট', 'FDR': 'এফডিআর', 'DPS': 'ডিপিএস', 'Loan': 'ঋণ', 'Loans': 'ঋণ', 'Mobile banking': 'মোবাইল ব্যাংকিং', 'Wallet': 'ওয়ালেট', 'Credit card': 'ক্রেডিট কার্ড', 'Credit cards': 'ক্রেডিট কার্ড',
  'Foreign wallets': 'বৈদেশিক ওয়ালেট', 'Cash, bank, mobile & wallets': 'নগদ, ব্যাংক, মোবাইল ও ওয়ালেট', 'Outstanding': 'বকেয়া', 'Available': 'ব্যবহারযোগ্য', 'Limit': 'সীমা', 'Next month': 'আগামী মাস', 'Deposited so far': 'এ পর্যন্ত জমা', 'Opened': 'খোলা হয়েছে',
  'Matures': 'মেয়াদ শেষ', 'Maturity': 'মেয়াদপূর্তি', 'Rate': 'হার', 'Deposits made': 'জমার সংখ্যা', 'Interest received': 'প্রাপ্ত মুনাফা', 'Instalments': 'কিস্তি', 'The whole scheme': 'পুরো স্কিম', 'Pay instalment': 'কিস্তি দিন', 'Encash': 'ভাঙান', 'Withdraw': 'উত্তোলন',
  'Add deposit': 'জমা যোগ', 'Record interest': 'মুনাফা লিখুন', 'Premiums paid': 'পরিশোধিত প্রিমিয়াম', 'Sum assured': 'বীমা অঙ্ক', 'Premium': 'প্রিমিয়াম', 'Premiums': 'প্রিমিয়াম', 'Company': 'কোম্পানি', 'Policy number': 'পলিসি নম্বর', 'Start': 'শুরু', 'Expiry': 'মেয়াদ শেষ',
  'Expires': 'মেয়াদ শেষ', 'Received back': 'ফেরত পেয়েছি', 'Pay premium': 'প্রিমিয়াম দিন', 'Claim / maturity': 'দাবি / মেয়াদপূর্তি', 'Savings': 'সঞ্চয়', 'Protection': 'সুরক্ষা', 'Protection only': 'শুধু সুরক্ষা', 'Savings (pays back)': 'সঞ্চয়ী (টাকা ফেরত দেয়)',
  'Kind': 'ধরন', 'Record repayment': 'পরিশোধ লিখুন', 'Repaid': 'পরিশোধিত', 'Due': 'পরিশোধের তারিখ', 'Pay card bill': 'কার্ডের বিল দিন', 'Card settings': 'কার্ডের সেটিংস', 'Pay': 'দিন',
  // ---- people
  'Credits (পাওনা)': 'পাওনা', 'Debts (দেনা)': 'দেনা', 'Net': 'নিট', 'Debts': 'দেনা', 'Credits': 'পাওনা', 'People': 'মানুষ', 'Business': 'ব্যবসা', 'Organization': 'প্রতিষ্ঠান', 'Individual': 'ব্যক্তি', 'owes you': 'আপনার পাওনা', 'you owe': 'আপনার দেনা',
  'settled': 'মিটে গেছে', 'Set off': 'সমন্বয়', 'Add due': 'পাওনা যোগ', 'I owe': 'আমার দেনা', 'Receive (পেলাম)': 'পেলাম', 'Pay (দিলাম)': 'দিলাম', 'left': 'বাকি',
  // ---- investments, shares and bonds
  'New': 'নতুন', 'Put in': 'টাকা দিন', 'Profit': 'মুনাফা', 'Take out': 'তুলে নিন', 'Capital': 'মূলধন', 'Valuation': 'মূল্যায়ন', 'Profit received': 'প্রাপ্ত মুনাফা', 'Gain': 'লাভ', 'Value': 'মূল্য', 'Shares & bonds': 'শেয়ার ও বন্ড', '+ Share / bond': '+ শেয়ার / বন্ড',
  'Buy': 'কিনুন', 'Sell': 'বিক্রি', 'Redeem': 'ভাঙান', 'Sell / redeem': 'বিক্রি / ভাঙান', 'Dividend': 'লভ্যাংশ', 'Coupon': 'কুপন', 'Dividend / coupon': 'লভ্যাংশ / কুপন', 'Update price': 'দাম হালনাগাদ', 'At cost': 'ক্রয়মূল্যে', 'Worth today': 'আজকের মূল্য',
  'Gain not yet sold': 'অবিক্রীত লাভ', 'Dividends & coupons': 'লভ্যাংশ ও কুপন', 'Profit on sales': 'বিক্রিতে মুনাফা', 'Cost each': 'প্রতিটির দাম', 'Price': 'দাম', 'Pays every': 'কত দিন পরপর দেয়', 'Mutual fund / unit': 'মিউচুয়াল ফান্ড / ইউনিট',
  'Govt bond / savings certificate': 'সরকারি বন্ড / সঞ্চয়পত্র', 'Other bond': 'অন্য বন্ড', 'Fund': 'ফান্ড', 'Govt': 'সরকারি', 'Bond': 'বন্ড', 'Trading code': 'ট্রেডিং কোড', 'Units held': 'হাতে থাকা ইউনিট', 'Counts for the tax rebate': 'কর রেয়াতে গণ্য',
  'Counts for the tax rebate (investment allowance)': 'কর রেয়াতে গণ্য (বিনিয়োগ ভাতা)', 'Add share or bond': 'শেয়ার বা বন্ড যোগ', 'Save price': 'দাম সংরক্ষণ',
  // ---- Masters & Categories
  'Add anything new to your book': 'আপনার খাতায় নতুন যেকোনো কিছু যোগ করুন', 'Add new…': 'নতুন যোগ…', 'Add new …': 'নতুন যোগ …', 'Money': 'টাকা-পয়সা', 'Savings & insurance': 'সঞ্চয় ও বীমা', 'People & loans': 'মানুষ ও ঋণ', 'Investments & projects': 'বিনিয়োগ ও প্রকল্প',
  'The book': 'খাতা', 'Deposits': 'ডিপোজিট', 'Persons': 'ব্যক্তি', 'Businesses': 'ব্যবসা', 'Organizations': 'প্রতিষ্ঠান', 'Expense categories': 'খরচের ক্যাটাগরি', 'Income categories': 'আয়ের ক্যাটাগরি', 'Sub-categories': 'সাব-ক্যাটাগরি', 'Currencies': 'মুদ্রা', 'Staff': 'কর্মী',
  'Cash, bank, mobile banking, wallet': 'নগদ, ব্যাংক, মোবাইল ব্যাংকিং, ওয়ালেট', 'Limit, statement day, due day': 'সীমা, স্টেটমেন্ট ও পরিশোধের দিন', 'Savings you can add to': 'যে সঞ্চয়ে আরও জমা দেওয়া যায়', 'Fixed deposit, for a term': 'নির্দিষ্ট মেয়াদের স্থায়ী আমানত',
  'Monthly, weekly — any period': 'মাসিক, সাপ্তাহিক — যেকোনো মেয়াদ', 'Life, health, motor …': 'জীবন, স্বাস্থ্য, গাড়ি …', 'Someone you deal with': 'যার সাথে লেনদেন করেন', 'A shop, a supplier, a client': 'দোকান, সরবরাহকারী, ক্লায়েন্ট', 'A school, an office, a society': 'স্কুল, অফিস, সমিতি',
  'Given or taken, repaid in parts': 'দেওয়া বা নেওয়া, কিস্তিতে পরিশোধ', 'Capital put in, profit, taken out': 'মূলধন, মুনাফা, উত্তোলন', 'IPO, shares, funds, govt bonds': 'আইপিও, শেয়ার, ফান্ড, সরকারি বন্ড', 'Its income and costs kept apart': 'এর আয়-খরচ আলাদা থাকে',
  'With budgets — Food, rent …': 'বাজেটসহ — খাবার, ভাড়া …', 'Salary, sales, freelance …': 'বেতন, বিক্রি, ফ্রিল্যান্স …', 'Lunch under Food …': 'খাবারের নিচে দুপুরের খাবার …', 'For foreign wallets and income': 'বৈদেশিক ওয়ালেট ও আয়ের জন্য', 'Someone else who uses this book': 'এই খাতা আর যিনি ব্যবহার করেন',
  'Expense category': 'খরচের ক্যাটাগরি', 'Income category': 'আয়ের ক্যাটাগরি', 'Staff member': 'কর্মী', 'Basic categories': 'মৌলিক ক্যাটাগরি',
  '‹ Masters & Categories': '‹ মাস্টার ও ক্যাটাগরি', '+ Category': '+ ক্যাটাগরি', '+ Sub': '+ সাব', '+ Project': '+ প্রকল্প', 'Search categories and sub-categories': 'ক্যাটাগরি ও সাব-ক্যাটাগরি খুঁজুন',
  // ---- the small forms
  'Add account': 'অ্যাকাউন্ট যোগ', 'Edit account': 'অ্যাকাউন্ট সম্পাদনা', 'Account name': 'অ্যাকাউন্টের নাম', 'Opening balance': 'প্রারম্ভিক ব্যালেন্স', 'Credit limit': 'ক্রেডিট সীমা', 'Add person / organization': 'ব্যক্তি / প্রতিষ্ঠান যোগ', 'Phone / contact': 'ফোন / যোগাযোগ',
  'Add project': 'প্রকল্প যোগ', 'Project name': 'প্রকল্পের নাম', 'Add investment': 'বিনিয়োগ যোগ', 'Add insurance policy': 'বীমা পলিসি যোগ', 'Policy name': 'পলিসির নাম', 'Kind of policy': 'পলিসির ধরন', 'Insurance company': 'বীমা কোম্পানি', 'Premium every': 'কত দিন পরপর প্রিমিয়াম',
  'Number of premiums': 'প্রিমিয়ামের সংখ্যা', 'Start date': 'শুরুর তারিখ', 'Expiry date': 'মেয়াদ শেষের তারিখ', 'Monthly budget (optional)': 'মাসিক বাজেট (ঐচ্ছিক)', 'Edit category': 'ক্যাটাগরি সম্পাদনা', 'Interest paid every': 'কত দিন পরপর সুদ', 'Number of coupons': 'কুপনের সংখ্যা',
  'Bought / issued on': 'কেনা / ইস্যুর তারিখ',
  // ---- shopping
  '+ Add': '+ যোগ', 'Checkout': 'চেকআউট', 'Sort by category': 'ক্যাটাগরি অনুযায়ী সাজান', 'Confirm & Save': 'নিশ্চিত করে সংরক্ষণ', 'How did you pay?': 'কীভাবে দিলেন?', 'Fully paid': 'পুরো পরিশোধ', 'Partly paid': 'আংশিক পরিশোধ', 'Purchase date': 'কেনার তারিখ',
  'Discount': 'ছাড়', 'Paid from': 'যেখান থেকে দিলাম', 'Category…': 'ক্যাটাগরি…', 'Sub-category…': 'সাব-ক্যাটাগরি…', 'Your list is empty. Add what you need to buy.': 'তালিকা ফাঁকা। যা কিনতে হবে যোগ করুন।',
  // ---- reports
  'Income Report': 'আয়ের রিপোর্ট', 'Expense Report': 'খরচের রিপোর্ট', 'Profit & Loss': 'লাভ-ক্ষতি', 'Cash Flow': 'নগদ প্রবাহ', 'Entry Summary': 'এন্ট্রির সারাংশ', 'Balance Sheet': 'ব্যালেন্স শিট', 'Receivable Report': 'পাওনার রিপোর্ট', 'Payable Report': 'দেনার রিপোর্ট',
  'Investment Report': 'বিনিয়োগের রিপোর্ট', 'Budget (this month)': 'বাজেট (এই মাস)', 'Account Balances': 'অ্যাকাউন্টের ব্যালেন্স', 'Party Balances': 'পক্ষভিত্তিক ব্যালেন্স', 'For a period': 'নির্দিষ্ট সময়ের', 'As of today': 'আজ পর্যন্ত', 'Export everything to Excel': 'সবকিছু এক্সেলে এক্সপোর্ট',
  'Assets': 'সম্পদ', 'Liabilities': 'দায়', 'Total assets': 'মোট সম্পদ', 'Total liabilities': 'মোট দায়', 'Receivables': 'পাওনা', 'Payables': 'দেনা', 'By category': 'ক্যাটাগরি অনুযায়ী', 'Money in': 'টাকা এসেছে', 'Money out': 'টাকা গেছে', 'Net cash flow': 'নিট নগদ প্রবাহ',
  // ---- settings and the first screens
  'You': 'আপনি', 'Appearance': 'চেহারা', 'Language': 'ভাষা', 'Change photo': 'ছবি বদলান', 'Add photo': 'ছবি যোগ', 'Change name': 'নাম বদলান', 'Change PIN': 'পিন বদলান', 'Lock now': 'এখনই লক', 'Logout': 'লগআউট', 'Your name': 'আপনার নাম',
  'Set up your book': 'আপনার খাতা তৈরি করুন', 'Create my book': 'আমার খাতা তৈরি', 'Choose a 5-digit PIN': '৫ সংখ্যার পিন বাছুন', 'PIN again': 'আবার পিন', 'Enter your PIN': 'আপনার পিন দিন', 'Privacy Policy': 'গোপনীয়তা নীতি', 'About': 'পরিচিতি',
  'Press back again to exit': 'বের হতে আবার ব্যাক চাপুন',
  'Owner': 'মালিক', 'Google Drive sync': 'গুগল ড্রাইভ সিঙ্ক', 'Users & staff': 'ব্যবহারকারী ও কর্মী', 'Add staff': 'কর্মী যোগ', 'Main currency': 'প্রধান মুদ্রা', 'Other currencies': 'অন্যান্য মুদ্রা', 'Add currency': 'মুদ্রা যোগ', 'Backup Center': 'ব্যাকআপ কেন্দ্র',
  'Open': 'খুলুন', 'Help & support': 'সাহায্য ও সহায়তা', 'App': 'অ্যাপ', 'About Daily Hishab': 'ডেইলি হিসাব সম্পর্কে', 'Erase the book from this device': 'এই ডিভাইস থেকে খাতা মুছুন', 'Import an old book…': 'পুরনো খাতা আনুন…', 'Contact support on WhatsApp': 'হোয়াটসঅ্যাপে যোগাযোগ করুন',
  'kept on this device': 'এই ডিভাইসে সংরক্ষিত', 'One colour': 'এক রঙ', 'Gradient': 'গ্রেডিয়েন্ট', 'Colour set': 'রঙের সেট', 'on this device only': 'শুধু এই ডিভাইসে', 'Back up now': 'এখনই ব্যাকআপ', 'Download a backup file': 'ব্যাকআপ ফাইল নামান',
  // ---- build 39: a new PIN with Google, the book back from the Drive trash or a backup, staff on Pro
  'Forgot PIN?': 'পিন ভুলে গেছেন?', 'Forgot your PIN?': 'পিন ভুলে গেছেন?', 'Choose a new PIN': 'নতুন পিন বাছুন', 'Save new PIN': 'নতুন পিন সংরক্ষণ', 'Continue with Google': 'গুগল দিয়ে এগিয়ে যান', 'Back': 'ফিরে যান', 'New PIN saved ✓': 'নতুন পিন সংরক্ষিত ✓',
  'Your book was deleted from Google Drive': 'আপনার খাতা গুগল ড্রাইভ থেকে মুছে গেছে', 'Latest backup': 'সর্বশেষ ব্যাকআপ', 'The book itself': 'খাতাটি নিজেই', 'in trash': 'ট্র্যাশে', 'Restore': 'ফিরিয়ে আনুন', 'Restore from the trash': 'ট্র্যাশ থেকে ফিরিয়ে আনুন',
  'Save as a new file': 'নতুন ফাইল হিসেবে সংরক্ষণ', 'Start a new, empty book instead': 'এর বদলে নতুন, খালি খাতা শুরু করুন', 'Look for my old book again': 'আমার পুরনো খাতা আবার খুঁজুন', 'Use another Google account': 'অন্য গুগল অ্যাকাউন্ট ব্যবহার করুন',
  'Restore from Google Drive': 'গুগল ড্রাইভ থেকে ফিরিয়ে আনুন', 'Staff accounts are part of Pro': 'কর্মী অ্যাকাউন্ট প্রো-এর অংশ', 'Upgrade to Pro': 'প্রো-তে আপগ্রেড করুন', 'Your book file is in the Drive trash': 'আপনার খাতার ফাইল ড্রাইভের ট্র্যাশে আছে',
  // ---- lines under the figures, and what a page says when it is empty
  'Left empty, the name is used.': 'ফাঁকা রাখলে নামটিই ব্যবহার হবে।', 'Left empty: 1.': 'ফাঁকা রাখলে: ১।', 'included': 'অন্তর্ভুক্ত', 'not shown': 'দেখানো হয়নি', 'Nothing in this period': 'এই সময়ে কিছু নেই', 'Costs': 'খরচ', 'Charges': 'চার্জ',
  'Cash, bank & mobile': 'নগদ, ব্যাংক ও মোবাইল', 'Cash, bank, deposits, investments and dues': 'নগদ, ব্যাংক, ডিপোজিট, বিনিয়োগ ও দেনা-পাওনা', 'Hidden — tap Show to see them': 'লুকানো — দেখতে “দেখান” চাপুন', '(transfers not counted)': '(ট্রান্সফার ধরা হয়নি)',
  'Show bought on credit (বাকি and credit card)': 'বাকিতে কেনা দেখান (বাকি ও ক্রেডিট কার্ড)', 'No expenses in this period': 'এই সময়ে কোনো খরচ নেই', 'No income in this period': 'এই সময়ে কোনো আয় নেই', 'No payments in this period': 'এই সময়ে কোনো পেমেন্ট নেই',
  'No entries match': 'কোনো এন্ট্রি মেলেনি', 'No entries in this period. Tap + to add the first one.': 'এই সময়ে কোনো এন্ট্রি নেই। প্রথমটি যোগ করতে + চাপুন।', 'Cash payments by category': 'ক্যাটাগরি অনুযায়ী নগদ পেমেন্ট', 'owed to you': 'আপনার পাওনা',
  '🧾 Shopping history': '🧾 কেনাকাটার ইতিহাস', 'Shopping history': 'কেনাকাটার ইতিহাস', 'Project income': 'প্রকল্পের আয়', 'Costs & charges': 'খরচ ও চার্জ', 'counted as income': 'আয় হিসেবে গণ্য', 'counted as expense': 'খরচ হিসেবে গণ্য', 'profit received': 'প্রাপ্ত মুনাফা',
  'No accounts yet': 'এখনো কোনো অ্যাকাউন্ট নেই', 'No investments yet': 'এখনো কোনো বিনিয়োগ নেই', 'No categories': 'কোনো ক্যাটাগরি নেই', 'Tap + on a tile to add one, or the tile to see what you have.': 'যোগ করতে টাইলের + চাপুন, আর যা আছে দেখতে টাইলে চাপুন।',
  'Search these entries': 'এই এন্ট্রিগুলোতে খুঁজুন', 'Search name or phone': 'নাম বা ফোন খুঁজুন', 'Search accounts': 'অ্যাকাউন্ট খুঁজুন', 'Search people': 'মানুষ খুঁজুন', 'Search categories': 'ক্যাটাগরি খুঁজুন', 'Add item… (e.g. Rice 5 kg)': 'আইটেম যোগ… (যেমন চাল ৫ কেজি)',
  // ---- Income Tax
  'Your tax profile': 'আপনার কর প্রোফাইল', 'Taxpayer': 'করদাতা', 'Age': 'বয়স', 'Where you live': 'যেখানে থাকেন', 'Person with disability': 'প্রতিবন্ধী ব্যক্তি', 'Income source': 'আয়ের উৎস', 'Taxable': 'করযোগ্য', 'Investment rebate': 'বিনিয়োগ রেয়াত',
  'Donations / Zakat': 'দান / যাকাত', 'Total eligible investment': 'মোট যোগ্য বিনিয়োগ', 'Tax calculation': 'কর হিসাব', 'Slab': 'ধাপ', 'Tax': 'কর', 'Tax-free': 'করমুক্ত', 'Gross tax': 'মোট কর', 'Less: rebate': 'বাদ: রেয়াত', 'Net tax': 'নিট কর', 'Minimum tax': 'ন্যূনতম কর',
  'Estimated tax payable': 'আনুমানিক প্রদেয় কর', 'Tax report — step by step': 'কর রিপোর্ট — ধাপে ধাপে', 'General': 'সাধারণ', 'Income for tax — after costs and charges': 'করের জন্য আয় — খরচ ও চার্জ বাদে'
};
// texts with a number in them
const RULES = [
  [/^(\d+) of (\d+) paid$/, m => m[2] + 'টির মধ্যে ' + m[1] + 'টি পরিশোধিত'], [/^(\d+) paid$/, m => m[1] + 'টি পরিশোধিত'], [/^Show more \((\d+)\)$/, m => 'আরও দেখান (' + m[1] + ')'],
  [/^(\d+) instalments? due$/, m => m[1] + 'টি কিস্তি বকেয়া'], [/^(\d+) premiums? due$/, m => m[1] + 'টি প্রিমিয়াম বকেয়া'], [/^(\d+) coupons? due$/, m => m[1] + 'টি কুপন বকেয়া'],
  [/^(\d+) accounts?$/, m => m[1] + 'টি অ্যাকাউন্ট'], [/^(\d+) categor(?:y|ies)$/, m => m[1] + 'টি ক্যাটাগরি'], [/^(\d+) units$/, m => m[1] + ' ইউনিট'], [/^incl\. DPS (.+)$/, m => 'ডিপিএস সহ ' + m[1]], [/^incl\. shares & bonds (.+)$/, m => 'শেয়ার ও বন্ড সহ ' + m[1]],
  [/^(.+) \/ (month|week|day|year)$/, m => m[1] + ' / ' + DICT[m[2].charAt(0).toUpperCase() + m[2].slice(1)]], [/^Next instalment (.+)$/, m => 'পরের কিস্তি ' + m[1]], [/^Next premium (.+)$/, m => 'পরের প্রিমিয়াম ' + m[1]], [/^Next coupon (.+)$/, m => 'পরের কুপন ' + m[1]],
  [/^every (.+)$/, m => 'প্রতি ' + (DICT[m[1]] || DICT[m[1].charAt(0).toUpperCase() + m[1].slice(1)] || m[1])]];
const norm = s => s.replace(/\u00a0/g, ' ').trim();
// one text → Bangla, or the same text when nothing of it is known
export function tr(text) {
  const s = norm(String(text == null ? '' : text)); if (!s || !/[A-Za-z]/.test(s)) return text;
  const hit = k => (Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null);
  const one = k => { let v = hit(k); if (v !== null) return v;
    for (const r of RULES) { const m = r[0].exec(k); if (m) return r[1](m); }
    let m = /^(.*\S) \*$/.exec(k); if (m) { v = one(m[1]); return v === null ? null : v + ' *'; }                       // a box that must be filled: "Amount *"
    m = /^(Choose|Enter): (.+)$/.exec(k); if (m) { v = one(m[2]); return (m[1] === 'Choose' ? 'বাছাই করুন: ' : 'লিখুন: ') + (v === null ? m[2] : v); }
    m = /^\+ (.+)$/.exec(k); if (m) { v = one(m[1]); return v === null ? null : '+ ' + v; }
    m = /^(.*\S) \(([^()]{1,24})\)$/.exec(k); if (m) { v = one(m[1]); const w = hit(m[2]); return v === null && w === null ? null : (v === null ? m[1] : v) + ' (' + (w === null ? m[2] : w) + ')'; }      // "Amount (৳)"
    return null; };
  let out = one(s);
  if (out === null) for (const sep of [' · ', ' — ', ' › ']) { if (s.indexOf(sep) < 0) continue; const parts = s.split(sep), tp = parts.map(p => one(norm(p))); if (tp.some(x => x !== null)) { out = tp.map((x, i) => (x === null ? parts[i] : x)).join(sep); break; } }
  if (out === null) return text;
  const lead = /^\s*/.exec(text)[0], tail = /\s*$/.exec(text)[0];
  return lead + out + tail;
}

// ---------------------------------------------------------------- the language of this device
const KEY = 'dh_lang', ATTRS = ['placeholder', 'title', 'aria-label'];
let cur = 'en', obs = null; try { cur = localStorage.getItem(KEY) === 'bn' ? 'bn' : 'en'; } catch (e) { cur = 'en'; }
export const lang = () => cur;
const seen = new WeakMap(), seenA = new WeakMap();      // what was changed, and what it was: so English comes back as it was
const skip = el => !el || /^(SCRIPT|STYLE|TEXTAREA|NOSCRIPT)$/.test(el.nodeName) || (el.closest && el.closest('[data-en]'));
function node(n) {
  if (n.nodeType === 3) { if (skip(n.parentNode)) return; const v = n.nodeValue, was = seen.get(n); if (was && was.bn === v) return; const t = tr(v); if (t !== v) { seen.set(n, { en: v, bn: t }); n.nodeValue = t; } return; }
  if (n.nodeType !== 1 || skip(n)) return;
  ATTRS.forEach(a => { if (!n.hasAttribute(a)) return; const v = n.getAttribute(a), m = seenA.get(n) || {}; if (m[a] && m[a].bn === v) return; const t = tr(v); if (t !== v) { m[a] = { en: v, bn: t }; seenA.set(n, m); n.setAttribute(a, t); } });
  for (let c = n.firstChild; c; c = c.nextSibling) node(c);
}
function back(n) {
  if (n.nodeType === 3) { const w = seen.get(n); if (w && n.nodeValue === w.bn) n.nodeValue = w.en; return; }
  if (n.nodeType !== 1) return; const m = seenA.get(n); if (m) Object.keys(m).forEach(a => { if (n.getAttribute(a) === m[a].bn) n.setAttribute(a, m[a].en); });
  for (let c = n.firstChild; c; c = c.nextSibling) back(c);
}
const WATCH = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };
function start() {
  if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
  document.documentElement.lang = 'bn'; node(document.body);
  obs = new MutationObserver(list => { obs.disconnect();           // (what this writes is not read again as a change)
    for (const m of list) { if (m.type === 'childList') m.addedNodes.forEach(node); else node(m.target); }
    obs.observe(document.body, WATCH); });
  obs.observe(document.body, WATCH);
}
function stop() { if (obs) { obs.disconnect(); obs = null; } if (typeof document === 'undefined') return; document.documentElement.lang = 'en'; back(document.body); }
export function setLang(l) {
  l = l === 'bn' ? 'bn' : 'en'; if (l === cur) return; cur = l; try { localStorage.setItem(KEY, l); } catch (e) { /* private mode: for this visit only */ }
  if (l === 'bn') start(); else stop();
}
if (cur === 'bn') { if (typeof document !== 'undefined' && document.body) start(); else if (typeof document !== 'undefined') document.addEventListener('DOMContentLoaded', start); }
