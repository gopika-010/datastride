export interface DetectiveQuestion {
  id: string;
  questionNumber: number;
  title: string;
  category: "Statistical Paradoxes" | "Data Engineering" | "Telemetry & Metrics" | "Fraud Forensics" | "Business Logic";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  scenario: string;
  dataSnippet?: {
    header: string[];
    rows: (string | number)[][];
    caption?: string;
  };
  prompt: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
  explanation: {
    verdict: string;
    mechanism: string;
    howToDetect: string;
    prevention: string;
  };
  xpReward: number;
  clue: string;
}

export const DETECTIVE_RAPID_QUESTIONS: DetectiveQuestion[] = [
  {
    id: "q_simpsons_paradox",
    questionNumber: 1,
    title: "The E-Commerce Conversion Reversal",
    category: "Statistical Paradoxes",
    difficulty: "Intermediate",
    scenario: "An online store ran an A/B test on a new checkout flow (Variant B). In mobile segment tests, Variant B beat Variant A (4.0% vs 3.0%). In desktop tests, Variant B also beat Variant A (12.0% vs 10.0%). Yet when product leadership pooled the total aggregate numbers, Variant A won (7.2% vs 5.6%)! The team was stunned.",
    dataSnippet: {
      header: ["Segment", "Variant A (Baseline)", "Variant B (New Flow)", "Segment Winner"],
      rows: [
        ["Mobile Traffic", "3.0% (300 / 10,000)", "4.0% (1,600 / 40,000)", "Variant B (+33%)"],
        ["Desktop Traffic", "10.0% (3,000 / 30,000)", "12.0% (1,200 / 10,000)", "Variant B (+20%)"],
        ["Overall Aggregated", "7.2% (3,300 / 40,000)", "5.6% (2,800 / 50,000)", "Variant A (+28%!)"]
      ],
      caption: "Observe how sample distribution weights across segments."
    },
    prompt: "As a data detective, how could Variant B outperform Variant A in EVERY segment, yet lose overall?",
    options: [
      {
        id: "a",
        text: "Simpson's Paradox: Variant B was disproportionately sent 80% mobile traffic, where baseline conversions are inherently lower, dragging down its aggregate average.",
        isCorrect: true,
        feedback: "Correct! Simpson's Paradox occurs when a confounding variable (traffic mix) has a large imbalance between cohorts. 80% of Variant B's users were low-converting mobile users."
      },
      {
        id: "b",
        text: "The SQL database executed an inner join that duplicated Variant A's desktop checkout rows.",
        isCorrect: false,
        feedback: "Incorrect. The numbers match the logged raw orders; the anomaly is a classic mathematical weighting phenomenon known as Simpson's Paradox."
      },
      {
        id: "c",
        text: "Mobile users purchased items of significantly lower monetary value, lowering total conversion.",
        isCorrect: false,
        feedback: "Incorrect. Conversion rate is calculated from total orders divided by visitors, independent of basket order dollar value."
      },
      {
        id: "d",
        text: "Desktop users were counted multiple times in Variant A due to persistent cookie tracking.",
        isCorrect: false,
        feedback: "Incorrect. The sample allocations show 30k desktop users in A vs 10k in B—this traffic imbalance is the root cause."
      }
    ],
    explanation: {
      verdict: "Simpson's Paradox caused by unbalanced sample assignment across device segments.",
      mechanism: "Variant B's traffic was 80% mobile (40,000/50,000) where conversions are naturally 3-4x lower than desktop. Variant A was 75% desktop (30,000/40,000) where conversions are naturally 10%. Even though B was superior on both devices, the heavy dilution of mobile traffic suppressed B's overall average.",
      howToDetect: "Always check for covariate balance (stratified sample ratios) in A/B tests using Chi-Square tests on segment distributions before evaluating aggregated metrics.",
      prevention: "Implement Stratified Random Assignment in experimentation platforms to guarantee equal device splits across variants."
    },
    xpReward: 60,
    clue: "Look at the proportion of mobile vs. desktop users assigned to Variant A compared to Variant B."
  },
  {
    id: "q_survivorship_support",
    questionNumber: 2,
    title: "The Support Ticket Fallacy",
    category: "Business Logic",
    difficulty: "Beginner",
    scenario: "A SaaS customer success analyst presents this chart: 'Customers who submitted 3 or more angry support tickets have an 88% annual renewal rate, while customers who submitted 0 tickets have only a 41% renewal rate!' A junior manager proposes: 'We should intentionally inject subtle UI bugs so users file tickets and renew more!'",
    dataSnippet: {
      header: ["Ticket Volume", "Customer Count", "Annual Renewal Rate", "Observed Behavior"],
      rows: [
        ["0 Support Tickets", "14,200 accounts", "41.2% Renewed", "Zero tickets logged"],
        ["1-2 Tickets", "6,100 accounts", "64.8% Renewed", "Minor inquiries"],
        ["3+ Tickets", "2,400 accounts", "88.3% Renewed", "High engagement"]
      ],
      caption: "Data from Enterprise SaaS CRM renewal logs."
    },
    prompt: "What is the critical analytical flaw in the manager's proposal?",
    options: [
      {
        id: "a",
        text: "Survivorship / Engagement Bias: Disengaged users who abandoned the product never bothered to file a ticket, while users filing tickets are heavily utilizing the product and care enough to get help.",
        isCorrect: true,
        feedback: "Spot on! The 0-ticket group contains 'ghost users' who stopped logging in weeks ago. Filing a ticket is an indicator of active product usage, not the cause of retention."
      },
      {
        id: "b",
        text: "Customer support agents gave illegal 50% invoice discounts to every user who filed 3 tickets.",
        isCorrect: false,
        feedback: "Incorrect. The pricing records show standard contracted subscription rates."
      },
      {
        id: "c",
        text: "The CRM database lost the records of users who churned after 1 ticket.",
        isCorrect: false,
        feedback: "Incorrect. The anomaly is behavioral: apathy vs active utilization."
      },
      {
        id: "d",
        text: "The renewal rate calculation should have used harmonic mean rather than arithmetic percentage.",
        isCorrect: false,
        feedback: "Incorrect. The issue is confounding: active engagement drives both ticket creation and renewals."
      }
    ],
    explanation: {
      verdict: "Survivorship Bias & Reverse Causality (Engagement Confounder).",
      mechanism: "Active product adoption drives both support inquiries (integrations, advanced workflows) and renewal intent. Customers with zero tickets are disproportionately dormant accounts who never integrated the software into their daily workflow.",
      howToDetect: "Control for Daily Active Usage (DAU) and session counts. When normalizing by active minutes, users with frequent tickets actually have higher churn risk than equally active users with zero tickets.",
      prevention: "Never confuse correlation with causation; segment retention by usage depth before drawing conclusions from support volume."
    },
    xpReward: 50,
    clue: "Think about what a customer does when they completely stop caring about an app vs when they rely on it daily."
  },
  {
    id: "q_utc_midnight_ghost",
    questionNumber: 3,
    title: "The Midnight Revenue Disappearance",
    category: "Data Engineering",
    difficulty: "Intermediate",
    scenario: "Every morning at 9:00 AM, executive dashboards show sales for the previous day plummeting by 75% between 8:00 PM and midnight. The VP of Sales demands to know why customers stop buying every single evening. The engineering lead checks backend transaction logs and confirms server checkouts were completely normal.",
    dataSnippet: {
      header: ["Hour of Day", "Backend Stripe Txns", "BI Reporting Dashboard", "Discrepancy"],
      rows: [
        ["12:00 - 16:00", "4,200 orders ($210k)", "$210,000 reported", "0% Variance (Accurate)"],
        ["16:00 - 20:00", "5,100 orders ($255k)", "$255,000 reported", "0% Variance (Accurate)"],
        ["20:00 - 24:00 (PST)", "4,800 orders ($240k)", "$60,000 reported", "-75% Phantom Drop!"]
      ],
      caption: "Daily ETL batch executes at 00:05 UTC."
    },
    prompt: "What is causing the reporting dashboard to show a fake 75% revenue plunge in the evening?",
    options: [
      {
        id: "a",
        text: "Time-zone mismatch: The ETL pipeline groups by UTC date, so orders placed after 4:00 PM PST (00:00 UTC) are partitioned into the next calendar day.",
        isCorrect: true,
        feedback: "Exactly right! 8:00 PM PST is 04:00 AM UTC the next day. An ETL script grouping by DATE(order_timestamp_utc) splits the Pacific business day across two UTC dates."
      },
      {
        id: "b",
        text: "The payment gateway has an evening transaction rate limit of 1,000 orders.",
        isCorrect: false,
        feedback: "Incorrect. The backend Stripe logs show all 4,800 orders were processed and paid in full."
      },
      {
        id: "c",
        text: "Shoppers browse on mobile in the evening, which disables SQL tracking cookies.",
        isCorrect: false,
        feedback: "Incorrect. SQL database logs do not rely on browser tracking cookies."
      },
      {
        id: "d",
        text: "The dashboard caching server expires its Redis keys at 8:00 PM.",
        isCorrect: false,
        feedback: "Incorrect. If Redis expired, queries would re-fetch from the database or show blank, not a partial 25% value."
      }
    ],
    explanation: {
      verdict: "UTC vs. Local Business Time-Zone Partitioning Mismatch.",
      mechanism: "Orders occurred in Pacific Time (UTC-8). When the automated ETL query grouped by `DATE(created_at)`, all orders after 4:00 PM PST crossed into the next UTC day's partition, making the current day look truncated and the next morning look falsely inflated.",
      howToDetect: "Run `SELECT created_at, created_at AT TIME ZONE 'America/Los_Angeles' FROM orders` and check the date boundary distribution.",
      prevention: "Store all timestamps in UTC, but always transform to the reporting entity's local operating business time zone prior to date aggregation."
    },
    xpReward: 60,
    clue: "Calculate what time 8:00 PM in California (PST) is in Coordinated Universal Time (UTC)."
  },
  {
    id: "q_card_testing_botnet",
    questionNumber: 4,
    title: "The 3:00 AM Micro-Charge Syndicate",
    category: "Fraud Forensics",
    difficulty: "Advanced",
    scenario: "At 3:12 AM, an e-commerce API gateway flags 3,800 checkout attempts within 8 minutes. Each transaction is between $0.80 and $1.20 for digital stickers. 84% fail with 'Declined - Invalid Expiry / CVV', but 16% succeed. 40 minutes later, high-end $1,200 smartphone orders begin flooding from the successful cards.",
    dataSnippet: {
      header: ["Phase", "Transaction Size", "Velocity", "Decline Rate", "Target Good"],
      rows: [
        ["Phase 1 (03:12 - 03:20)", "$0.80 - $1.20", "475 requests / min", "84.2% CVV Fail", "Digital Sticker"],
        ["Phase 2 (03:55 - 04:30)", "$1,199.00", "60 requests / min", "4.1% Decline", "Flagship Smartphone"]
      ],
      caption: "Automated payment gateway telemetry logs."
    },
    prompt: "What fraudulent tactic is taking place and what should the fraud analyst execute immediately?",
    options: [
      {
        id: "a",
        text: "Card-testing botnet attack: Stolen credit card dumps are being brute-forced with micro-charges to find active cards before cashing out on high-value electronics. Immediately activate IP velocity limits and require CAPTCHA/3DS.",
        isCorrect: true,
        feedback: "Brilliant analysis! Fraudsters use cheap digital merchants to test stolen credit card numbers. Once validated, they immediately purchase liquid physical electronics."
      },
      {
        id: "b",
        text: "A viral influencer promotion caused thousands of teenagers to buy digital stickers simultaneously.",
        isCorrect: false,
        feedback: "Incorrect. Legitimate teenagers do not fail 84% of CVV entries at 475 transactions per minute at 3 AM."
      },
      {
        id: "c",
        text: "The payment gateway was executing an automated system recovery test after a database crash.",
        isCorrect: false,
        feedback: "Incorrect. System health pings use mock test cards in sandbox mode, not real cards buying real inventory."
      },
      {
        id: "d",
        text: "Bank authorization servers experienced a DNS timeout that defaulted transaction values to $1.00.",
        isCorrect: false,
        feedback: "Incorrect. Bank DNS timeouts return 504 Gateway Timeout errors, not completed $1 checkouts."
      }
    ],
    explanation: {
      verdict: "Card-Testing (BIN Attack) followed by Electronics Cash-Out Fraud.",
      mechanism: "Attackers purchased dark-web card dumps with missing expiration dates and CVVs. They scripted thousands of $1.00 attempts against an unprotected checkout endpoint. Valid cards were automatically routed into an automated electronics buying script.",
      howToDetect: "Detect sudden surges in low-dollar authorizations with high decline rates (>50%) and repetitive sub-second IP/device fingerprint velocities.",
      prevention: "Enforce strict IP and cardholder velocity rules (max 3 failed attempts per 10 minutes), mandatory 3D-Secure on new accounts, and Cloudflare Turnstile bot deterrence on checkout forms."
    },
    xpReward: 75,
    clue: "Why would an attacker spend $1.00 on a digital sticker dozens of times before ordering a $1,200 smartphone?"
  },
  {
    id: "q_coupon_stacking_loop",
    questionNumber: 5,
    title: "The $0.00 Flash Sale Disaster",
    category: "Business Logic",
    difficulty: "Beginner",
    scenario: "During a Black Friday promotional launch, a fashion marketplace celebrated record-breaking gross sales of $650,000 in two hours. However, when the CFO logged into Stripe, net deposited funds were only $94,000. Over 2,100 orders of designer jackets and sneakers had a net cart charge of exactly $0.00!",
    dataSnippet: {
      header: ["Coupon Code", "Intended Discount", "Customer Input", "Calculation Applied"],
      rows: [
        ["WELCOME20", "20% off first order", "Entered", "20% off original $200 = -$40"],
        ["BF50", "50% off holiday sale", "Entered", "50% off original $200 = -$100"],
        ["SAVE30", "30% off influencer code", "Entered", "30% off original $200 = -$60"],
        ["Total Applied", "Should be capped / non-stacking", "All 3 Stacked", "-$200 total (100% off!)"]
      ],
      caption: "Promotion engine audit log."
    },
    prompt: "What mathematical and architectural bug enabled users to acquire goods for $0.00?",
    options: [
      {
        id: "a",
        text: "Coupon stacking loop: Percentage discounts were calculated additively against the original gross retail price rather than applied sequentially to the remaining balance or restricted to a single promotion.",
        isCorrect: true,
        feedback: "Spot on! The promo engine computed discounts as: (20% + 50% + 30%) * $200 = $200 discount, reducing the order total to exactly $0.00."
      },
      {
        id: "b",
        text: "The payment gateway experienced integer underflow and converted negative amounts to zero.",
        isCorrect: false,
        feedback: "Incorrect. The discount calculation logic itself wiped out the price before it ever reached the payment gateway."
      },
      {
        id: "c",
        text: "Customers hacked the database using SQL injection in the discount code input box.",
        isCorrect: false,
        feedback: "Incorrect. The coupons were legitimate codes created by marketing; the engine simply failed to enforce exclusivity rules."
      },
      {
        id: "d",
        text: "Currency conversion rates between GBP and USD inverted during the sale.",
        isCorrect: false,
        feedback: "Incorrect. The issue occurred on domestic orders using standard US Dollar pricing."
      }
    ],
    explanation: {
      verdict: "Additive Uncapped Promotion Stacking Flaw.",
      mechanism: "The promotional rule engine allowed multiple coupon codes to be entered into the checkout cart. Instead of calculating sequential compound discounts (e.g. $200 * 0.50 * 0.70 * 0.80 = $56) or enforcing exclusive 'one per order' restrictions, it summed the percentages (20% + 50% + 30% = 100% off).",
      howToDetect: "Run `SELECT order_id, subtotal, discount_total, net_total FROM orders WHERE net_total = 0 AND subtotal > 0;`.",
      prevention: "Architect promotions with mutually exclusive coupon hierarchies and enforce hard database constraint: `CHECK (discount_amount <= subtotal * 0.60)`."
    },
    xpReward: 50,
    clue: "Add up 20% + 50% + 30% and look at what happens when discounts apply to the original base price."
  },
  {
    id: "q_zero_duration_readers",
    questionNumber: 6,
    title: "The Zero-Second Engaged Reader Mystery",
    category: "Telemetry & Metrics",
    difficulty: "Intermediate",
    scenario: "A data science publication published an in-depth 4,000-word machine learning guide. Google Analytics telemetry reported 50,000 visitors with an average session duration of '00:00:00' and a 94% bounce rate. Yet heatmaps and scroll recordings showed readers spending an average of 7.5 minutes reading all the way to the end!",
    dataSnippet: {
      header: ["Telemetry Tool", "Reported Metric", "Actual Reality", "Data Paradox"],
      rows: [
        ["Google Analytics (Standard)", "Avg Duration: 0 sec", "Users read 4,000 words", "00:00:00 vs 7.5 mins"],
        ["Session Bounce Rate", "94.2% Bounced", "88% scrolled to bottom", "94% bounce on high-read post"],
        ["Hotjar Heatmap Telemetry", "7 mins 24 sec", "High scroll depth & highlighting", "Active engagement confirmed"]
      ],
      caption: "Web analytics vs behavioral telemetry comparison."
    },
    prompt: "Why did standard web analytics record an average session duration of 00:00:00 for visitors who read for 7+ minutes?",
    options: [
      {
        id: "a",
        text: "Timestamp Delta Calculation: Standard analytics defines duration as the time between the first hit and the LAST hit. On single-page visits with no subsequent page clicks or custom scroll events, duration defaults to 0.",
        isCorrect: true,
        feedback: "Correct! Web analytics calculates session duration as (Timestamp_Last_Hit - Timestamp_First_Hit). If a user lands, reads for 20 minutes, and closes the tab without clicking another link or event, there is only one hit, resulting in Duration = 0."
      },
      {
        id: "b",
        text: "Readers had JavaScript disabled in their browsers, blocking the analytics timer.",
        isCorrect: false,
        feedback: "Incorrect. The first pageview hit was successfully logged (which requires JavaScript to run)."
      },
      {
        id: "c",
        text: "The web server clock had a drift of 5 minutes compared to the client's laptop.",
        isCorrect: false,
        feedback: "Incorrect. Web analytics servers use their own server reception timestamps or synchronized client timers."
      },
      {
        id: "d",
        text: "The article was so interesting that users read it faster than the analytics sampling rate of 1 second.",
        isCorrect: false,
        feedback: "Incorrect. A human cannot read 4,000 words in zero seconds!"
      }
    ],
    explanation: {
      verdict: "Single-Hit Session Duration Calculation Definition Defect.",
      mechanism: "Legacy analytics platforms do not run a continuous background heartbeat. Session duration is strictly calculated as `Time_of_Last_Pageview - Time_of_First_Pageview`. If a reader lands from Twitter/Google, reads the entire article, and closes the tab, there is only 1 event recorded, making the mathematical delta zero.",
      howToDetect: "Compare bounce and duration rates between multi-page sessions vs single-page article entries.",
      prevention: "Implement periodic heartbeat events (`setInterval` every 30 seconds) or scroll-depth milestone events (25%, 50%, 75%, 100%) so secondary interaction timestamps are recorded."
    },
    xpReward: 60,
    clue: "How does a web analytics script know when you left a tab if you didn't click anything else on the site?"
  },
  {
    id: "q_ab_peeking_problem",
    questionNumber: 7,
    title: "The Premature A/B Test Victory",
    category: "Statistical Paradoxes",
    difficulty: "Advanced",
    scenario: "A growth team launched an A/B test on the sign-up button color. On Day 2, the growth lead checked the dashboard: p-value was 0.012 (statistically significant!). They celebrated, declared Variant B the winner, and shipped it to 100% of traffic. Over the next month, sign-ups didn't increase—they actually dropped by 4%.",
    dataSnippet: {
      header: ["Timeline", "Sample Size", "Observed p-Value", "Decision Taken", "Long-Term Result"],
      rows: [
        ["Day 2 (Peeking)", "420 visitors", "p = 0.012 (Signif!)", "Declared winner & deployed 100%", "Early spike"],
        ["Day 7 (Full Run)", "2,800 visitors", "p = 0.480 (Not Signif)", "Would have been null", "True noise"],
        ["Month 1 (Shipped)", "18,000 visitors", "Signups: -4.1%", "Disappointing executive outcome", "Regression to mean"]
      ],
      caption: "Experimentation log demonstrating the Peeking Problem."
    },
    prompt: "What statistical pitfall caused the team to ship a losing feature after seeing a 'statistically significant' p < 0.05 on Day 2?",
    options: [
      {
        id: "a",
        text: "The Peeking Problem (Repeated Significance Testing): Checking p-values continuously before reaching the predetermined sample size inflates the false positive (Type I error) rate from 5% to over 30%.",
        isCorrect: true,
        feedback: "Spot on! In hypothesis testing, p-values naturally fluctuate like a random walk early on. Repeatedly checking and stopping as soon as p < 0.05 is cherry-picking random noise."
      },
      {
        id: "b",
        text: "Button color changes have zero statistical effect on human psychology.",
        isCorrect: false,
        feedback: "Incorrect. While color often has minimal impact, the issue here is the methodology of early stopping."
      },
      {
        id: "c",
        text: "The web browser cached the old button color for returning users.",
        isCorrect: false,
        feedback: "Incorrect. The issue is mathematical: testing repeatedly violates the assumption of a single sample test."
      },
      {
        id: "d",
        text: "The experiment needed a t-test instead of a z-test.",
        isCorrect: false,
        feedback: "Incorrect. Both tests suffer from the exact same false-positive inflation if checked continuously."
      }
    ],
    explanation: {
      verdict: "The Peeking Problem / Continuous Monitoring Multiplicity.",
      mechanism: "Standard statistical tests assume sample size `N` is fixed in advance. If you check p-values 10 times during an experiment and stop as soon as it crosses 0.05, the cumulative probability of hitting a false positive is approximately 1 - (1 - 0.05)^10 ≈ 40%!",
      howToDetect: "Look for experiments stopped early with low sample sizes (e.g. Day 2) rather than running for full business cycles (at least 1-2 full weeks).",
      prevention: "Pre-commit to sample size using power calculations, or adopt Sequential Testing (e.g. Always Valid p-Values or SPRT) that controls the False Positive Rate under continuous monitoring."
    },
    xpReward: 70,
    clue: "Think about what happens if you flip a fair coin and stop flipping the first moment heads is ahead of tails."
  },
  {
    id: "q_inventory_phantom_lock",
    questionNumber: 8,
    title: "The Phantom Pallet Blackout",
    category: "Data Engineering",
    difficulty: "Intermediate",
    scenario: "An electronics retailer showed 12 flagship 4K TVs as 'Sold Out / 0 Available' online during a pre-Christmas sale. The warehouse manager physically walked down Aisle 14 and counted 420 pristine TVs on pallets. The ERP inventory table showed `Sellable_Qty = 0` for all 12 SKUs.",
    dataSnippet: {
      header: ["SKU", "Physical Pallet Count", "ERP Sellable Qty", "Status Code", "Trigger Audit"],
      rows: [
        ["TV-4K-OLED-65", "420 units", "0 units (Blocked)", "DAMAGED_99", "Return customer trigger"],
        ["HEADPHONE-ANC", "850 units", "0 units (Blocked)", "DAMAGED_99", "Shared Aisle-14 tag"],
        ["GAMING-CONSOLE", "310 units", "0 units (Blocked)", "DAMAGED_99", "Shared Aisle-14 tag"]
      ],
      caption: "WMS warehouse database vs E-Commerce ERP ledger."
    },
    prompt: "What caused 1,580 pristine items to show as 0 available online?",
    options: [
      {
        id: "a",
        text: "A rogue database trigger on a single damaged return cascaded the status code 'DAMAGED_99' to the entire physical storage bin/aisle rather than the individual item serial number.",
        isCorrect: true,
        feedback: "Bullseye! An open-box return script had a faulty SQL WHERE clause that updated all SKUs located in Aisle-14 with 'DAMAGED_99', causing the marketplace API to zero out inventory availability."
      },
      {
        id: "b",
        text: "Warehouse workers accidentally scanned barcodes upside down, confusing the laser reader.",
        isCorrect: false,
        feedback: "Incorrect. Barcode scanners decode 1D and 2D barcodes regardless of orientation."
      },
      {
        id: "c",
        text: "Customers bought all 1,580 units simultaneously in a 1-second bot run.",
        isCorrect: false,
        feedback: "Incorrect. The physical items were still sitting on the warehouse pallets."
      },
      {
        id: "d",
        text: "The e-commerce site banned 4K TVs because shipping costs exceeded margin.",
        isCorrect: false,
        feedback: "Incorrect. These were top-margin flagship holiday products."
      }
    ],
    explanation: {
      verdict: "Cascading SQL Update Trigger Scope Bug.",
      mechanism: "When a customer returned 1 damaged TV, warehouse intake selected 'DAMAGED_99'. An unreviewed SQL trigger executed: `UPDATE inventory SET status = 'DAMAGED_99' WHERE bin_id = 'AISLE-14'`, quarantining every product sharing the rack aisle rather than targeting the specific returned asset ID.",
      howToDetect: "Query database transaction logs for bulk `UPDATE` statements affecting multiple unique SKUs simultaneously.",
      prevention: "Enforce strict primary-key scoping on database triggers and write automated tests for return-processing stored procedures."
    },
    xpReward: 65,
    clue: "Notice how every SKU with 0 available inventory shared the exact same location in Aisle 14."
  },
  {
    id: "q_coffee_shop_billionaire",
    questionNumber: 9,
    title: "The Coffee Shop Billionaire (Mean vs. Median)",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A neighborhood coffee shop puts up a flyer stating: 'The average customer in our shop earns $120,000/year!' But when you look around the room, 9 out of 10 people are university students working part-time jobs earning $15,000/year. Only one customer is a wealthy tech investor.",
    dataSnippet: {
      header: ["Customer Profile", "Count of People", "Actual Annual Income", "Impact on Group"],
      rows: [
        ["College Students", "9 students", "$15,000 / year each ($135,000 total)", "90% of the room"],
        ["Tech Investor", "1 investor", "$1,065,000 / year ($1,065,000 total)", "10% of the room"],
        ["Reported Average (Mean)", "10 people total", "$120,000 / year", "Skewed by 1 outlier!"],
        ["Middle Person (Median)", "10 people total", "$15,000 / year", "True typical customer"]
      ],
      caption: "Sample of 10 customers sitting in the coffee shop."
    },
    prompt: "Why does the flyer report an average of $120,000 when 90% of customers earn only $15,000?",
    options: [
      {
        id: "a",
        text: "One extreme outlier pulled up the Mean (arithmetic average), making everyone look wealthy, whereas the Median (middle value) is the honest measure of a typical customer.",
        isCorrect: true,
        feedback: "Spot on! The arithmetic mean is heavily distorted by extreme values. In skewed distributions (like wealth or home prices), the Median is much more representative."
      },
      {
        id: "b",
        text: "The coffee shop charges students a hidden $105,000 fee per cup of espresso.",
        isCorrect: false,
        feedback: "Incorrect. Coffee prices are ordinary; the mathematical average was skewed by one high-earning individual."
      },
      {
        id: "c",
        text: "Student loan debt is automatically added to salary figures in municipal census reports.",
        isCorrect: false,
        feedback: "Incorrect. Debt does not count as income."
      },
      {
        id: "d",
        text: "The survey interviewer only counted customers on weekends when students sleep in.",
        isCorrect: false,
        feedback: "Incorrect. The numbers match the 10 people in the shop; the issue is using Mean instead of Median."
      }
    ],
    explanation: {
      verdict: "Mean vs. Median Skew caused by an extreme positive outlier.",
      mechanism: "When computing the Mean: (9 × $15,000 + 1 × $1,065,000) ÷ 10 = $120,000. But 90% of the people in the room make only $15,000. The Median (the middle number when sorted) is $15,000, which accurately reflects reality.",
      howToDetect: "In Python: compare `df['income'].mean()` with `df['income'].median()`. If mean is vastly higher than median, the distribution is right-skewed.",
      prevention: "Always report Median along with Interquartile Range (IQR) for income, real estate prices, and transaction amounts."
    },
    xpReward: 50,
    clue: "Think about what happens to the average wealth in a room of 9 teachers if a billionaire walks through the door."
  },
  {
    id: "q_centenarian_gamer_default",
    questionNumber: 10,
    title: "The 99-Year-Old Gamer Epidemic",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "A mobile racing game team checked player demographics to plan an ad campaign. To their astonishment, the database showed that 45% of their 1,000,000 active racers were 99 years old or born on January 1, 1970!",
    dataSnippet: {
      header: ["Reported Age / Birthdate", "Player Count", "Percentage", "Suspicious Indicator"],
      rows: [
        ["Age 99 (Born 1925)", "420,000 players", "42.0%", "First option on birth year scroll dial"],
        ["Born 1970-01-01 (Unix Epoch)", "180,000 players", "18.0%", "Default system fallback date"],
        ["Ages 16 - 28 (Real Gamers)", "400,000 players", "40.0%", "Realistic demographic distribution"]
      ],
      caption: "Database age distribution before forensic cleanup."
    },
    prompt: "Why does the database show hundreds of thousands of 99-year-old mobile racing gamers?",
    options: [
      {
        id: "a",
        text: "Default/Sentinel Form Value: Impatient players spun the birth year dial all the way to the top or skipped it to start playing instantly, filling the database with placeholder data.",
        isCorrect: true,
        feedback: "Correct! When registration forms make age entry tedious, users pick whatever choice requires the least effort (like the top year 1925 or default 1970)."
      },
      {
        id: "b",
        text: "A retirement home esports tournament went viral across 50 countries simultaneously.",
        isCorrect: false,
        feedback: "Incorrect. While seniors do game, 420,000 99-year-olds on a single mobile app is a clear data collection artifact."
      },
      {
        id: "c",
        text: "Players age by 1 year in the database every time they finish a 3-minute race.",
        isCorrect: false,
        feedback: "Incorrect. Games do not age user accounts after races."
      },
      {
        id: "d",
        text: "The racing game was originally invented in 1925 for vintage Ford Model T cars.",
        isCorrect: false,
        feedback: "Incorrect. Mobile smartphones did not exist in 1925!"
      }
    ],
    explanation: {
      verdict: "Sentinel / Form Default Value Pollution (UI Friction Artifact).",
      mechanism: "When registration flows enforce a mandatory year-of-birth wheel without frictionless quick-select options, users flick the picker to the boundary limit (1925) or accept the default (1970 Unix epoch). The backend stored these junk entries as valid ages.",
      howToDetect: "Check frequency distributions on boundary values: `SELECT birth_year, COUNT(*) FROM users GROUP BY 1 ORDER BY 2 DESC;`.",
      prevention: "Do not pre-select an extreme default year. Instead, use simple age brackets (e.g. '18-24', '25-34') with single-tap buttons."
    },
    xpReward: 50,
    clue: "Have you ever rapidly flicked a birthday scroll wheel to the very first option just to skip past a sign-up screen?"
  },
  {
    id: "q_double_click_billing",
    questionNumber: 11,
    title: "The Impatient Double-Click Mystery",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "During a busy flash sale, 1,200 customers called support complaining they were billed twice for the exact same sneakers. The database confirmed pairs of identical orders created just 0.3 seconds apart for every single affected user.",
    dataSnippet: {
      header: ["Order ID", "User ID", "Timestamp", "Total Charge", "Items in Cart"],
      rows: [
        ["ORD-9012-A", "user_4821", "14:02:15.120", "$89.00", "Running Shoes (Size 10)"],
        ["ORD-9012-B", "user_4821", "14:02:15.440 (+0.32s)", "$89.00", "Running Shoes (Size 10)"]
      ],
      caption: "Orders table log showing twin checkouts milliseconds apart."
    },
    prompt: "What caused hundreds of customers to get charged twice in less than half a second?",
    options: [
      {
        id: "a",
        text: "Missing Button Disable & Idempotency Key: The 'Pay Now' button didn't disable when clicked, so users on slow connections tapped it twice, firing two separate payment requests.",
        isCorrect: true,
        feedback: "Spot on! Impatient users frequently double-click when a web page feels laggy. Without button debouncing and an idempotency key on the server, duplicate orders are generated."
      },
      {
        id: "b",
        text: "The shoe warehouse had excess inventory, so the server forced everyone to buy two pairs.",
        isCorrect: false,
        feedback: "Incorrect. E-commerce systems do not secretly double order quantities to clear warehouse shelves."
      },
      {
        id: "c",
        text: "Customers deliberately bought two pairs so they could wear one on each foot.",
        isCorrect: false,
        feedback: "Incorrect. A single pair already includes both left and right shoes!"
      },
      {
        id: "d",
        text: "The credit card company charges a mandatory duplicate fee during holiday sales.",
        isCorrect: false,
        feedback: "Incorrect. Credit card networks do not duplicate orders on purpose."
      }
    ],
    explanation: {
      verdict: "Missing Frontend Button Debounce & Missing Backend API Idempotency Key.",
      mechanism: "When a customer tapped 'Pay Now', the mobile network took 1-2 seconds to respond. The customer tapped again. Because the button was not disabled on the first tap and the payment API lacked an `Idempotency-Key` header, the server treated each click as a distinct purchase.",
      howToDetect: "Query for orders by the same user within 2 seconds with identical item contents: `SELECT user_id, COUNT(*) FROM orders GROUP BY user_id, DATE_TRUNC('second', created_at) HAVING COUNT(*) > 1;`.",
      prevention: "Disable the checkout button immediately upon first tap (`isSubmitting = true`) and pass a unique UUID idempotency token with all payment requests."
    },
    xpReward: 50,
    clue: "What do people naturally do when an app doesn't react immediately after they tap a button?"
  },
  {
    id: "q_restaurant_rating_extremes",
    questionNumber: 12,
    title: "The All-or-Nothing Yelp Reviews",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A new downtown ramen restaurant has 100 online reviews: 52 are 5-star reviews ('Best food ever!') and 48 are 1-star reviews ('Worst service ever!'). There is not a single 2-star, 3-star, or 4-star review. The owner is baffled: 'How can our food be both amazing and terrible with nothing in between?'",
    dataSnippet: {
      header: ["Star Rating", "Review Count", "Customer Emotion", "Typical Review Text"],
      rows: [
        ["⭐⭐⭐⭐⭐ (5 Stars)", "52 reviews (52%)", "Ecstatic / Thrilled", "'Best ramen of my entire life!'"],
        ["⭐⭐⭐⭐ (4 Stars)", "0 reviews (0%)", "Satisfied", "No one bothered to post"],
        ["⭐⭐⭐ (3 Stars)", "0 reviews (0%)", "Average / Okay", "No one bothered to post"],
        ["⭐⭐ (2 Stars)", "0 reviews (0%)", "Slightly disappointed", "No one bothered to post"],
        ["⭐ (1 Star)", "48 reviews (48%)", "Furious / Enraged", "'Waited 40 minutes for water, ruined my night!'"]
      ],
      caption: "Bimodal distribution of unprompted customer reviews."
    },
    prompt: "Why are the reviews split completely into extreme 1s and 5s with zero moderate 3-star ratings?",
    options: [
      {
        id: "a",
        text: "Voluntary Response Bias: Normal customers who had an ordinary, pleasant lunch don't bother writing reviews; only people with extreme emotions (ecstatic or furious) take the time to post.",
        isCorrect: true,
        feedback: "Spot on! Voluntary feedback is heavily polarized. The hundreds of people who had a normal 3-star or 4-star meal just went home happy without writing a review."
      },
      {
        id: "b",
        text: "The Yelp app only has 1-star and 5-star buttons; the middle stars are just decorations.",
        isCorrect: false,
        feedback: "Incorrect. All star ratings 1 through 5 are clickable."
      },
      {
        id: "c",
        text: "Half of the tables in the restaurant are made of gold and half are broken on the floor.",
        isCorrect: false,
        feedback: "Incorrect. The tables are all identical; customer motivation to write reviews is what's polarized."
      },
      {
        id: "d",
        text: "The database table stores ratings as a binary boolean (0 or 1) rather than integers.",
        isCorrect: false,
        feedback: "Incorrect. The review system supports 1 to 5 integer ratings; human psychology causes the bimodal curve."
      }
    ],
    explanation: {
      verdict: "Bimodal Voluntary Response Bias (Selection Effect).",
      mechanism: "Unprompted reviews suffer from severe self-selection bias. Mildly satisfied customers have zero incentive to spend 10 minutes writing a review. Only intense positive delight or intense negative anger triggers the motivation to publish unprompted feedback.",
      howToDetect: "Plot a histogram of rating distributions. A U-shaped curve with heavy spikes at the extremes and an empty middle indicates self-selection bias.",
      prevention: "Actively sample all diners (e.g. quick 1-question SMS poll or receipt QR code with a 10% coupon) to capture the quiet, moderate majority."
    },
    xpReward: 50,
    clue: "When was the last time you felt motivated to write a long public review about an ordinary, average sandwich?"
  },
  {
    id: "q_free_shipping_cliff",
    questionNumber: 13,
    title: "The $49.00 Cart Abandonment Cliff",
    category: "Business Logic",
    difficulty: "Beginner",
    scenario: "An online bookstore offers 'Free Shipping on orders over $50.00 (otherwise shipping costs $8.00)'. The data analytics team notices that shopping carts totaling between $48.00 and $49.99 have an 85% abandonment rate, while carts with $51.00 checkout smoothly with only a 15% drop-off.",
    dataSnippet: {
      header: ["Cart Subtotal", "Shipping Cost", "Total at Checkout", "Cart Abandonment Rate"],
      rows: [
        ["$42.00", "$8.00", "$50.00 total", "45% abandoned"],
        ["$49.00 (Just under limit)", "$8.00", "$57.00 total (Feels like a penalty!)", "85% abandoned (Massive drop!)"],
        ["$51.00 (Just over limit)", "FREE ($0.00)", "$51.00 total (Great deal!)", "15% abandoned (Smooth checkout)"]
      ],
      caption: "Checkout conversion rate versus cart value."
    },
    prompt: "Why do customers with $49.00 in their cart abandon at such high rates compared to customers with $51.00?",
    options: [
      {
        id: "a",
        text: "Threshold Friction: Customers feel frustrated paying an $8.00 shipping fee when they are just $1.00 away from free shipping, but if they can't easily find a cheap add-on item, they abandon the cart entirely.",
        isCorrect: true,
        feedback: "Bullseye! Paying $8 on a $49 order feels like a penalty. If the store doesn't suggest a quick $2 item (like a bookmark), customers leave to find a better deal elsewhere."
      },
      {
        id: "b",
        text: "The payment server crashes whenever any cart price ends in .00 or .99.",
        isCorrect: false,
        feedback: "Incorrect. The server processes all dollar decimals without errors."
      },
      {
        id: "c",
        text: "Shoppers who spend $49 have 85% less bank account balance than shoppers who spend $51.",
        isCorrect: false,
        feedback: "Incorrect. A $2 difference in cart total does not reflect different socioeconomic classes."
      },
      {
        id: "d",
        text: "Delivery postal services refuse to transport packages with values between $48 and $50.",
        isCorrect: false,
        feedback: "Incorrect. Postal carriers deliver packages regardless of retail value."
      }
    ],
    explanation: {
      verdict: "Free Shipping Threshold Cliff & Missing Add-on Upsell.",
      mechanism: "Shoppers perceive paying shipping when they are $1.00 below a free threshold as a painful loss. Without a low-cost item recommendation in the checkout drawer, cognitive friction causes high abandonment.",
      howToDetect: "Analyze cart abandonment rates binned by distance to the free shipping threshold (`cart_subtotal - threshold`).",
      prevention: "Add an automated cart banner: 'You are only $1.00 away from FREE Shipping! Add these popular $2 items with 1 click:'"
    },
    xpReward: 50,
    clue: "How do you feel when you are $1 short of free shipping and have to pay an extra $8 for delivery?"
  },
  {
    id: "q_battery_saver_paradox",
    questionNumber: 14,
    title: "The Battery Saver Blame Game",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A phone maker analyzed device logs and found that users who installed their 'Battery Booster App' had 35% shorter daily battery life than users who never installed it. A junior manager panicked: 'Our Battery Booster app is secretly draining phone batteries! We should delete it from the app store!'",
    dataSnippet: {
      header: ["User Cohort", "Typical Phone Age", "Hardware Battery Health", "Daily Battery Life"],
      rows: [
        ["Without Battery App", "Brand new phones (0-6 months old)", "98% healthy battery", "14.5 hours of usage"],
        ["With Battery Booster App", "Old phones (3-5 years old)", "61% worn-out battery", "9.4 hours of usage"]
      ],
      caption: "Device telemetry grouped by app installation status."
    },
    prompt: "What is the real explanation for why users with the Battery Booster App experience shorter battery life?",
    options: [
      {
        id: "a",
        text: "Reverse Causation: People whose phone batteries are already old and dying are the ones actively seeking out and downloading battery saver apps; the worn-out battery caused the download, not the other way around.",
        isCorrect: true,
        feedback: "Spot on! The app didn't degrade the battery; people with degraded batteries downloaded the app to cope with their dying phone."
      },
      {
        id: "b",
        text: "The battery app uses a tiny light bulb inside the computer chip that stays lit 24/7.",
        isCorrect: false,
        feedback: "Incorrect. Computer microchips do not contain light bulbs."
      },
      {
        id: "c",
        text: "Downloading any mobile app instantly burns 35% of a lithium battery's chemical capacity.",
        isCorrect: false,
        feedback: "Incorrect. Downloading apps does not permanently destroy battery chemistry."
      },
      {
        id: "d",
        text: "The phone screen doubles its brightness whenever the Battery Booster app is opened.",
        isCorrect: false,
        feedback: "Incorrect. Battery saver apps reduce screen brightness to conserve power."
      }
    ],
    explanation: {
      verdict: "Reverse Causation / Confounding by Pre-existing Condition.",
      mechanism: "The degraded battery condition preceded and motivated the app installation. When comparing groups without controlling for device age and battery health cycles, the raw correlation is completely deceptive.",
      howToDetect: "Perform a Difference-in-Differences analysis: measure battery life of the exact same user before vs. after installing the app.",
      prevention: "Always control for baseline health metrics before concluding that a tool or medicine caused the symptom it was designed to treat."
    },
    xpReward: 50,
    clue: "Do people carrying umbrellas cause the rain, or does the rain cause people to carry umbrellas?"
  },
  {
    id: "q_missing_monday_indexing",
    questionNumber: 15,
    title: "The Ghost Gym on Mondays",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "A 24-hour fitness gym's automated attendance dashboard showed that exactly 0 people visited the gym on Mondays for three straight months. But the front desk staff reported that Monday evenings were the most crowded, packed hours of the entire week!",
    dataSnippet: {
      header: ["Report Day Label", "Reported Visitors", "Actual Gym Attendance", "What Happened"],
      rows: [
        ["Day 0 (Interpreted as Sunday)", "480 visitors", "130 visitors (Actual Sunday)", "Report counted Monday's crowd here!"],
        ["Day 1 (Interpreted as Monday)", "0 visitors (Fake Zero!)", "590 visitors (Packed Monday)", "Query looked for Day 1 as Tuesday"],
        ["Day 6 (Interpreted as Saturday)", "220 visitors", "220 visitors", "1-day off-by-one index shift"]
      ],
      caption: "SQL `EXTRACT(DOW)` vs Python `weekday()` calendar mapping."
    },
    prompt: "Why did Monday's real-life gym crowd vanish from the automated attendance dashboard?",
    options: [
      {
        id: "a",
        text: "Zero-based Day Index Mismatch: Python's `weekday()` treats 0 as Monday, but PostgreSQL's `EXTRACT(DOW)` treats 0 as Sunday, causing a 1-day off-by-one translation bug in the reporting query.",
        isCorrect: true,
        feedback: "Correct! Python uses 0=Monday while SQL/JavaScript use 0=Sunday. Mixing these index conventions shifts every single day's attendance by one day."
      },
      {
        id: "b",
        text: "Gym members wore invisible clothing on Mondays that security turnstiles couldn't detect.",
        isCorrect: false,
        feedback: "Incorrect. Gym members swiped their normal keycards."
      },
      {
        id: "c",
        text: "Muscles only grow on weekends, so nobody in the city exercises on weekdays.",
        isCorrect: false,
        feedback: "Incorrect. Gyms are universally known to be busiest on Monday evenings."
      },
      {
        id: "d",
        text: "The gym doors lock automatically every Monday for deep sanitization.",
        isCorrect: false,
        feedback: "Incorrect. The gym was open and full of people."
      }
    ],
    explanation: {
      verdict: "Off-by-One Day-of-Week (DOW) Zero-Index Misalignment.",
      mechanism: "Different programming tools number days differently: Python datetime: Monday=0, Sunday=6. PostgreSQL/JS: Sunday=0, Monday=1. When developers joined tables without explicitly casting to named day strings (e.g. 'Monday'), all data was shifted by 1 full day.",
      howToDetect: "Inspect SQL queries by displaying both integer day index and full day name: `SELECT created_at, EXTRACT(DOW FROM created_at), TO_CHAR(created_at, 'Day') FROM checkins LIMIT 5;`.",
      prevention: "Always use explicit date format strings (e.g. 'YYYY-MM-DD' and 'Monday') instead of magic integer numbers when communicating between backend services."
    },
    xpReward: 55,
    clue: "Does day '0' mean Sunday or Monday in your favorite programming language?"
  },
  {
    id: "q_placeholder_book_price",
    questionNumber: 16,
    title: "The $999.99 Vintage Book Spurt",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "A charity thrift shop sells donated books for $3.00 to $8.00 each. Suddenly, the weekly executive summary reported that the store's average book price was $142.50! The director was horrified, thinking volunteers were overcharging poor students.",
    dataSnippet: {
      header: ["Book Inventory Group", "Entered Price", "Actual Intent", "Impact on Store Average"],
      rows: [
        ["90 Regular Paperbacks", "$5.00 each ($450 total)", "Standard donation inventory", "Normal $5.00 average"],
        ["10 Unpriced Art Books", "$999.99 each ($9,999.90 total)", "Volunteers typed $999.99 as a placeholder", "Skews entire store average to $142.50!"]
      ],
      caption: "Inventory ledger before data cleanup."
    },
    prompt: "What caused the average book price to jump from $5.00 to $142.50?",
    options: [
      {
        id: "a",
        text: "Sentinel Placeholder Value: Intake volunteers typed '$999.99' when pricing was unknown instead of leaving it NULL or marking it as 'Pending Review', corrupting the mathematical average.",
        isCorrect: true,
        feedback: "Spot on! When humans use numbers like 999.99 as a shorthand for 'I don't know the price', automated averaging formulas treat those fake numbers as real dollars."
      },
      {
        id: "b",
        text: "The thrift shop was secretly acquired by a luxury vintage auction house in Paris.",
        isCorrect: false,
        feedback: "Incorrect. The shop is still a humble community charity store."
      },
      {
        id: "c",
        text: "The paper inside old novels magically turned into 24-karat solid gold.",
        isCorrect: false,
        feedback: "Incorrect. The books are normal paper."
      },
      {
        id: "d",
        text: "National inflation increased by 3,000% overnight across the country.",
        isCorrect: false,
        feedback: "Incorrect. Economic inflation does not spike book prices overnight in one charity shop."
      }
    ],
    explanation: {
      verdict: "Sentinel Value / Magic Number Data Entry Error.",
      mechanism: "Volunteers used 999.99 as a visual reminder meaning 'Price to be decided by manager'. But the SQL query ran `AVG(price)` which treated 999.99 as real currency, adding nearly $10,000 of phantom book value.",
      howToDetect: "Run frequency distributions on specific rounded numbers like 999, 9999, -1, or 0000: `SELECT price, COUNT(*) FROM products WHERE price > 100 GROUP BY 1;`.",
      prevention: "Use an explicit status column (`status = 'PENDING_PRICING'`) with a `NULL` price rather than magic numeric sentinel values."
    },
    xpReward: 50,
    clue: "What happens when people type 999 or -1 when they don't know what number to enter?"
  },
  {
    id: "q_ice_cream_drowning",
    questionNumber: 17,
    title: "The Ice Cream Drowning Myth",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A seaside town's health council noticed a strong positive correlation (r = +0.89) between monthly ice cream sales and swimming pool distress calls. A local council member proposed banning waffle cones near public pools to prevent drowning.",
    dataSnippet: {
      header: ["Month", "Ice Cream Sales ($)", "Outdoor Temperature", "Swimmers in Water", "Pool Distress Calls"],
      rows: [
        ["January", "$4,200", "38°F (Cold winter)", "120 people", "1 incident"],
        ["April", "$18,500", "64°F (Mild spring)", "1,400 people", "3 incidents"],
        ["July", "$112,000", "94°F (Hot summer!)", "28,000 people (Crowded!)", "19 incidents"]
      ],
      caption: "Monthly correlations showing ice cream sales and pool rescues."
    },
    prompt: "Does eating ice cream cause swimmers to drown, or is something else happening?",
    options: [
      {
        id: "a",
        text: "Spurious Correlation due to a Confounding Factor: Hot summer weather causes people to both buy more ice cream AND go swimming in huge numbers; the weather drives both variables independently.",
        isCorrect: true,
        feedback: "Correct! Correlation is not causation. The confounding variable is the summer heat, which independently boosts both ice cream cravings and beach attendance."
      },
      {
        id: "b",
        text: "Ice cream contains heavy milk cream that makes human bodies sink straight to the bottom of the pool.",
        isCorrect: false,
        feedback: "Incorrect. Ice cream does not change human buoyancy."
      },
      {
        id: "c",
        text: "Pool water reacts chemically with waffle cones to produce slippery chlorine gases.",
        isCorrect: false,
        feedback: "Incorrect. Waffle cones do not produce toxic gases with pool water."
      },
      {
        id: "d",
        text: "Ice cream parlors secretly turn up the heat in the town with massive air conditioning vents.",
        isCorrect: false,
        feedback: "Incorrect. Summer temperature is driven by the sun and seasons, not ice cream shops."
      }
    ],
    explanation: {
      verdict: "Spurious Correlation driven by an unobserved Confounder (Summer Heat).",
      mechanism: "When an external variable (hot weather) causes two unrelated activities (ice cream purchases and swimming) to increase together, they appear correlated without any causal link whatsoever.",
      howToDetect: "Calculate partial correlation controlling for temperature: `pg.partial_corr(data=df, x='ice_cream', y='drownings', covar='temperature')`. The correlation drops to ~0.0.",
      prevention: "Never mistake correlation for causation. Always ask: 'Is there an underlying third variable (like season, weather, or population size) moving both metrics?'"
    },
    xpReward: 50,
    clue: "What happens to the weather when people are eating cold ice cream and jumping into pools?"
  },
  {
    id: "q_string_concat_invoice",
    questionNumber: 18,
    title: "The $10,050 T-Shirt Bill",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "A customer ordered a $100 jacket with $50 expedited overnight shipping. When their bank statement arrived, they were billed an astonishing $10,050.00! The customer service team panicked, suspecting credit card fraud.",
    dataSnippet: {
      header: ["Variable", "HTML Input Value", "Data Type", "Operation Executed", "Resulting Charge"],
      rows: [
        ["item_price", "'100'", "String (Text)", "'100' + '50'", "'10050' (Text concatenation)"],
        ["shipping_fee", "'50'", "String (Text)", "Expected: 100 + 50", "Expected: $150.00 (Math sum)"]
      ],
      caption: "Frontend order billing processing log."
    },
    prompt: "Why did a $100 jacket with $50 shipping turn into a $10,050 charge?",
    options: [
      {
        id: "a",
        text: "String Concatenation: Form input values were stored as text strings ('100' and '50'). The JavaScript '+' operator glued the words together into '10050' instead of doing numeric addition.",
        isCorrect: true,
        feedback: "Spot on! In JavaScript, adding two strings `'100' + '50'` produces `'10050'`. Failing to cast form inputs to numbers caused a massive erroneous charge."
      },
      {
        id: "b",
        text: "The delivery truck driver required a $10,000 personal tip for driving at night.",
        isCorrect: false,
        feedback: "Incorrect. The shipping company did not request a $10,000 tip."
      },
      {
        id: "c",
        text: "The jacket was accidentally spun from threads of genuine diamond dust.",
        isCorrect: false,
        feedback: "Incorrect. The jacket is standard cotton."
      },
      {
        id: "d",
        text: "The customer hit the purchase button 100 times in 50 seconds.",
        isCorrect: false,
        feedback: "Incorrect. A single transaction was processed for the exact string amount."
      }
    ],
    explanation: {
      verdict: "Type Coercion / String Concatenation Failure.",
      mechanism: "In JavaScript and Python, `\"100\" + \"50\"` results in the string `\"10050\"`. Because form `<input>` values are strings by default, failing to cast them (`Number(price) + Number(shipping)`) created an accidental $10,050 charge.",
      howToDetect: "Log `typeof item_price` before checkout: `console.log(typeof price, typeof shipping);` or enforce strict TypeScript schemas.",
      prevention: "Always parse text inputs to numbers using `parseFloat()` or `Number()` on the client, and recalculate prices strictly server-side."
    },
    xpReward: 50,
    clue: "What happens when you use the '+' sign on words instead of numbers in JavaScript?"
  },
  {
    id: "q_boston_zipcode_zero",
    questionNumber: 19,
    title: "The Vanishing Boston Zip Codes",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "A logistics warehouse in Massachusetts found that thousands of customer packages were failing delivery with the error: 'Invalid 4-digit postal code: 2138'. In the city of Cambridge, MA, the real postal zip code is 02138.",
    dataSnippet: {
      header: ["Customer Address", "User Typed Zip", "Database Storage Type", "Stored Value in DB", "Delivery Status"],
      rows: [
        ["Harvard Sq, Cambridge MA", "'02138'", "INTEGER (Numeric)", "2138 (Leading 0 vanished!)", "❌ Failed: Invalid Zip"],
        ["Back Bay, Boston MA", "'02116'", "INTEGER (Numeric)", "2116 (Leading 0 vanished!)", "❌ Failed: Invalid Zip"],
        ["Austin, Texas", "'78701'", "INTEGER (Numeric)", "78701 (No leading zero)", "✅ Delivered successfully"]
      ],
      caption: "Customer postal code database column inspection."
    },
    prompt: "Why did postal zip codes in Massachusetts lose their first digit while Texas zip codes were fine?",
    options: [
      {
        id: "a",
        text: "Numeric Type Stripping: The database column was configured as an INTEGER instead of VARCHAR/TEXT. Computers automatically discard leading zeros in math numbers, turning '02138' into '2138'.",
        isCorrect: true,
        feedback: "Correct! Numbers in math do not have leading zeros (05 is simply 5). Because zip codes in New England start with 0, storing them as integers deletes the leading zero."
      },
      {
        id: "b",
        text: "The state of Massachusetts banned the number zero from all government mail.",
        isCorrect: false,
        feedback: "Incorrect. Massachusetts postal codes officially start with 0."
      },
      {
        id: "c",
        text: "Texas postal codes are protected by state law from losing numbers.",
        isCorrect: false,
        feedback: "Incorrect. Texas zip codes start with 7, so they didn't have a leading zero to lose."
      },
      {
        id: "d",
        text: "The courier vans only have 4-digit GPS navigation screens in the Northeast.",
        isCorrect: false,
        feedback: "Incorrect. GPS units require full 5-digit zip codes."
      }
    ],
    explanation: {
      verdict: "Identifier Stored as Numeric Type (Truncated Leading Zeros).",
      mechanism: "Numbers are for math (addition, subtraction). Identifiers (like zip codes, phone numbers, and credit cards) should never be stored as integers because numeric types mathematically treat `02138` as `2138`.",
      howToDetect: "Query for zip codes with length < 5: `SELECT zip_code FROM addresses WHERE LENGTH(CAST(zip_code AS VARCHAR)) < 5;`.",
      prevention: "Always store postal codes, SSNs, and phone numbers as `VARCHAR(10)` or `TEXT`, preserving formatting and leading zeros."
    },
    xpReward: 50,
    clue: "If you type '05' into a math calculator, does it show 05 or 5?"
  },
  {
    id: "q_trauma_hospital_paradox",
    questionNumber: 20,
    title: "The Dangerous Hospital Trap",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A consumer healthcare blog published a ranking showing that 'St. Jude Community Clinic' has a 99.8% patient survival rate, while 'Metropolitan Level-1 Trauma Hospital' has an 89.2% survival rate. The blog advised readers: 'Never go to Metropolitan Hospital if you want to live!'",
    dataSnippet: {
      header: ["Hospital Facility", "Patient Types Handled", "Incoming Patient Condition", "Overall Survival Rate"],
      rows: [
        ["St. Jude Community Clinic", "Ear infections, mild colds, routine physicals", "99.9% non-life-threatening", "99.8% survival"],
        ["Metropolitan Level-1 Trauma", "Helicopter crash rescues, gunshot wounds, multi-organ failures", "60% critical emergency", "89.2% survival (Saves thousands of dying lives!)"]
      ],
      caption: "Comparison of hospital survival rates without adjusting for patient case mix."
    },
    prompt: "Why does the world-class trauma center have a lower survival rate than the neighborhood clinic?",
    options: [
      {
        id: "a",
        text: "Confounding by Case Severity (Selection Bias): The trauma hospital admits patients who are already severely injured or near death, whereas the community clinic treats minor colds and sprains.",
        isCorrect: true,
        feedback: "Spot on! The patients arriving at a trauma hospital are already in life-threatening emergencies. Comparing raw averages without risk-adjusting for admission severity is misleading."
      },
      {
        id: "b",
        text: "The doctors at the trauma center never went to medical school.",
        isCorrect: false,
        feedback: "Incorrect. Trauma centers employ elite, top-tier surgical specialists."
      },
      {
        id: "c",
        text: "St. Jude Clinic has magical bandages that cure all known diseases in 10 seconds.",
        isCorrect: false,
        feedback: "Incorrect. St. Jude Clinic simply treats mild, non-fatal symptoms."
      },
      {
        id: "d",
        text: "Metropolitan Hospital counts patients who leave to eat lunch as deceased.",
        isCorrect: false,
        feedback: "Incorrect. Medical records accurately track patient status."
      }
    ],
    explanation: {
      verdict: "Selection Bias / Lack of Risk-Adjustment.",
      mechanism: "Patients self-select (or are routed by ambulances) based on initial health severity. Comparing raw survival rates without risk-adjusting for admission severity leads to the absurd conclusion that clinics treating minor colds are superior to life-saving intensive trauma centers.",
      howToDetect: "Group patients by severity score before comparing outcomes: `df.groupby(['severity_tier', 'hospital'])['survived'].mean()`.",
      prevention: "Always perform case-mix or risk-adjusted analysis when evaluating healthcare, education, or loan performance metrics."
    },
    xpReward: 55,
    clue: "If someone is in a critical car accident, where does the emergency helicopter take them?"
  },
  {
    id: "q_one_review_course",
    questionNumber: 21,
    title: "The Undefeated 5-Star Instructor",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "An e-learning platform sorted courses by 'Highest Average Rating'. At the very top of the leaderboard with a flawless 5.0 / 5.0 score was a brand-new Python course with just 1 review (written by the author's cousin). A legendary Python course with a 4.92 / 5.0 score from 48,000 students was pushed down to rank #142!",
    dataSnippet: {
      header: ["Course Title", "Average Star Rating", "Total Student Reviews", "Statistical Reliability"],
      rows: [
        ["Python in 10 Minutes (New)", "⭐ 5.00 / 5.0", "1 review (Author's cousin)", "Extremely low confidence (N=1)"],
        ["Complete Python Bootcamp", "⭐ 4.92 / 5.0", "48,200 reviews", "Rock-solid world-class proof"]
      ],
      caption: "Platform search ranking before Bayesian rating adjustment."
    },
    prompt: "Why is a 5.0 rating with 1 review a terrible way to determine the best course on a platform?",
    options: [
      {
        id: "a",
        text: "Sample Size Insignificance: A single review provides virtually zero statistical confidence; extreme scores (100% or 0%) are trivially easy to achieve with tiny samples, drowning out proven quality.",
        isCorrect: true,
        feedback: "Correct! With N=1, any single review creates a 100% or 0% extreme. Sorting by raw arithmetic mean allows lucky single-vote items to leapfrog proven courses with thousands of happy students."
      },
      {
        id: "b",
        text: "Courses with 48,000 students have 48,000 times more spelling errors in the videos.",
        isCorrect: false,
        feedback: "Incorrect. Review count reflects student popularity, not spelling errors."
      },
      {
        id: "c",
        text: "The 5-star course was secretly written by a robot from the year 3000.",
        isCorrect: false,
        feedback: "Incorrect. The course is ordinary; only one person has reviewed it."
      },
      {
        id: "d",
        text: "The platform's database automatically adds 5 stars to any course uploaded on a Tuesday.",
        isCorrect: false,
        feedback: "Incorrect. Ratings are given by users, not by day of the week."
      }
    ],
    explanation: {
      verdict: "Law of Small Numbers / Unweighted Arithmetic Mean.",
      mechanism: "Small samples exhibit high variance. With N=1, any review creates a 100% or 0% extreme. Sorting by simple average allows single-vote items to leapfrog items with thousands of glowing reviews.",
      howToDetect: "Look for high ratings with `review_count < 10` dominating top ranking pages.",
      prevention: "Use Bayesian Average (like IMDB's weighted rating formula) or Wilson Score intervals to balance rating quality with review volume."
    },
    xpReward: 50,
    clue: "Which would you trust more: a restaurant with 1 five-star review, or a restaurant with 5,000 reviews averaging 4.9 stars?"
  },
  {
    id: "q_midnight_birthday_trunc",
    questionNumber: 22,
    title: "The Midnight Birthday Surge",
    category: "Data Engineering",
    difficulty: "Beginner",
    scenario: "An entertainment app analyzed when users celebrate their birthdays. The hourly distribution chart showed a gigantic spike: 72% of all user birth timestamps were recorded at exactly 00:00:00 (Midnight)! The product manager wondered: 'Why are three-quarters of our users born in the middle of the night?'",
    dataSnippet: {
      header: ["Hour of Birth Logged", "User Accounts Recorded", "Percentage", "True Explanation"],
      rows: [
        ["00:00:00 (Midnight)", "720,000 users", "72.0%", "Default midnight timestamp filled for date-only inputs!"],
        ["14:00:00 (2:00 PM)", "12,000 users", "1.2%", "Realistic natural distribution"],
        ["08:00:00 (8:00 AM)", "11,500 users", "1.15%", "Realistic natural distribution"]
      ],
      caption: "Recorded birth timestamp breakdown by hour of day."
    },
    prompt: "Why are 72% of user birthdays recorded at exactly 12:00:00 AM Midnight?",
    options: [
      {
        id: "a",
        text: "Timestamp Time Truncation: Users only entered a date ('YYYY-MM-DD'). The database converted it to a full DATETIME by defaulting the missing hours, minutes, and seconds to '00:00:00'.",
        isCorrect: true,
        feedback: "Spot on! When people type a birthdate, they don't enter the minute or second they were born. The database defaults the time part to 00:00:00, creating an artificial midnight spike."
      },
      {
        id: "b",
        text: "Hospital maternity wards turn off the lights at midnight, triggering instant childbirths.",
        isCorrect: false,
        feedback: "Incorrect. Human births are distributed naturally throughout all 24 hours."
      },
      {
        id: "c",
        text: "People only download birthday apps at midnight while blowing out candles.",
        isCorrect: false,
        feedback: "Incorrect. Birthdays in user profiles are historical dates, not download times."
      },
      {
        id: "d",
        text: "Smartphones reboot at midnight, causing the user's birth clock to reset to zero.",
        isCorrect: false,
        feedback: "Incorrect. Smartphone operating systems do not reset user birthdates."
      }
    ],
    explanation: {
      verdict: "Default Time Zero-Padding on Date-Only Fields.",
      mechanism: "When converting a pure date (`2001-08-14`) into a timestamp with time (`TIMESTAMP`), databases append `00:00:00.000`. Treating the time component as meaningful data leads to phantom conclusions.",
      howToDetect: "Check for clustering at `HH:MM:SS = 00:00:00`: `SELECT COUNT(*) FROM users WHERE EXTRACT(HOUR FROM birth_timestamp) = 0;`.",
      prevention: "Use the `DATE` type instead of `TIMESTAMP` when storing calendar days without time-of-day information."
    },
    xpReward: 50,
    clue: "When you type your birthday on a website, do you type '1998-05-20' or do you include the exact second you were born?"
  },
  {
    id: "q_base_rate_medical_panic",
    questionNumber: 23,
    title: "The 99% Accurate Medical Panic",
    category: "Statistical Paradoxes",
    difficulty: "Beginner",
    scenario: "A rare tropical rash affects only 1 person in 1,000 (0.1% base rate). A rapid clinic test is advertised as '99% accurate (99% true positive rate, 1% false positive rate)'. Maya takes the test during a routine checkup and it comes back POSITIVE. She panics, thinking she has a 99% chance of having the disease. Her doctor calms her down and says: 'Actually, your true chance of having the rash is under 10%.'",
    dataSnippet: {
      header: ["Group of 1,000 Patients", "Real Health Status", "Test Result", "Outcome"],
      rows: [
        ["1 Sick Patient", "Truly has the rash", "Tests Positive (99% accurate)", "1 True Positive"],
        ["999 Healthy Patients", "Completely healthy", "1% False Positives (~10 people)", "10 False Alarms!"],
        ["All Positive Tests", "11 people test positive", "Only 1 is actually sick!", "1 / 11 = ~9.1% true probability"]
      ],
      caption: "Bayes rule tree for a rare condition in a 1,000-person clinic trial."
    },
    prompt: "Why is Maya's real probability of having the disease only ~9% despite a 99% accurate test?",
    options: [
      {
        id: "a",
        text: "Base Rate Fallacy: Because the disease is so rare, the 1% false alarm rate across thousands of healthy people produces far more false positives than the single real positive case.",
        isCorrect: true,
        feedback: "Correct! When a condition is very rare, even a tiny 1% false positive rate on the healthy majority generates way more positive results than the few genuinely sick people."
      },
      {
        id: "b",
        text: "The doctor used an expired thermometer that measures body heat in Fahrenheit.",
        isCorrect: false,
        feedback: "Incorrect. The laboratory equipment is functioning properly; probability math causes the low posterior."
      },
      {
        id: "c",
        text: "Maya's immune system automatically destroyed the rash during the 15-minute wait.",
        isCorrect: false,
        feedback: "Incorrect. The rash didn't disappear; the test simply produced a likely false alarm."
      },
      {
        id: "d",
        text: "Medical tests are legally required to give the wrong result 91% of the time.",
        isCorrect: false,
        feedback: "Incorrect. The test is 99% accurate, but rare base rates change the conditional probability."
      }
    ],
    explanation: {
      verdict: "Base Rate Neglect / Bayesian Probability Asymmetry.",
      mechanism: "Out of 1,000 people: 1 is sick and tests positive (1 true positive). 999 are healthy, but 1% test positive by error (10 false positives). Total positive tests = 11. The probability that a positive test is real is only 1 ÷ 11 ≈ 9.1%.",
      howToDetect: "Always compute the Positive Predictive Value (PPV): `PPV = True_Positives / (True_Positives + False_Positives)` rather than looking at test sensitivity alone.",
      prevention: "Do not mass-screen asymptomatic general populations for ultra-rare conditions without confirmatory secondary testing."
    },
    xpReward: 60,
    clue: "If a disease is super rare, will there be more false alarms from healthy people than real sick people?"
  },
  {
    id: "q_zombie_subscription_billing",
    questionNumber: 24,
    title: "The Zombie Subscription Comeback",
    category: "Business Logic",
    difficulty: "Beginner",
    scenario: "A streaming service added a 'Cancel My Subscription' button. Over 3,000 customers successfully canceled and received confirmation emails. But on the 1st of next month, all 3,000 canceled customers were charged $14.99 again! Angry users stormed Twitter calling the company scammers.",
    dataSnippet: {
      header: ["Customer ID", "Plan Status", "deleted_at Timestamp", "Monthly Billing Query Used", "Billed?"],
      rows: [
        ["user_104", "status = 'ACTIVE'", "'2025-02-14 11:20:00'", "SELECT * FROM users WHERE status = 'ACTIVE'", "❌ Billed $14.99! (Ignored deleted_at)"],
        ["user_105", "status = 'ACTIVE'", "'2025-02-15 09:12:00'", "SELECT * FROM users WHERE status = 'ACTIVE'", "❌ Billed $14.99! (Ignored deleted_at)"]
      ],
      caption: "Database user subscription table inspection."
    },
    prompt: "Why were thousands of canceled users charged again on the 1st of the month?",
    options: [
      {
        id: "a",
        text: "Ignored Soft-Delete Field: The cancel button stamped a 'deleted_at' timestamp but forgot to set 'status = CANCELED', and the billing cron job only checked 'WHERE status = ACTIVE'.",
        isCorrect: true,
        feedback: "Spot on! The cancellation code set `deleted_at`, but left `status = 'ACTIVE'`, and the billing script never checked whether `deleted_at` was set. Both fields must stay in sync."
      },
      {
        id: "b",
        text: "The credit card companies secretly miss the users and charge them anyway for fun.",
        isCorrect: false,
        feedback: "Incorrect. Payment processors only bill when the merchant server commands them to."
      },
      {
        id: "c",
        text: "Canceled accounts continue watching movies in their sleep through brainwave tracking.",
        isCorrect: false,
        feedback: "Incorrect. Brainwave movie streaming does not exist."
      },
      {
        id: "d",
        text: "The streaming app server traveled backward in time to before the cancellation happened.",
        isCorrect: false,
        feedback: "Incorrect. The server did not travel in time; a missing SQL condition caused the bug."
      }
    ],
    explanation: {
      verdict: "Soft-Delete Filter Desynchronization / Inconsistent State Flags.",
      mechanism: "When implementing soft deletes (`deleted_at`), every downstream query must include `AND deleted_at IS NULL`. Here, the cancellation code set the timestamp but left `status = 'ACTIVE'`, and the billing script never checked `deleted_at`.",
      howToDetect: "Audit for conflicting states: `SELECT COUNT(*) FROM subscriptions WHERE status = 'ACTIVE' AND deleted_at IS NOT NULL;`.",
      prevention: "Use database constraints or automated ORM soft-delete middleware so records with `deleted_at` set are automatically excluded from active queries."
    },
    xpReward: 55,
    clue: "Did the monthly billing query check if the user had a cancellation timestamp?"
  }
];
