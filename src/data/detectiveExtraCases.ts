import { DetectiveInvestigationCase } from "../types/detective";

export const BEGINNER_EXTRA_CASES: DetectiveInvestigationCase[] = [
  // CASE #07: E-commerce Cart Abandonment Spike
  {
    id: "det_cart_abandonment_spike",
    caseNumber: "CASE #07",
    title: "The Mystery of the Abandoned Carts",
    businessArea: "E-Commerce & Digital Checkout",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "Checkout cart abandonment surged from 28% to 64% over the weekend following a website release. The marketing VP fears customers rejected the product line, but conversion was normal up to the payment screen.",
    objective: "Investigate checkout telemetry logs to identify why customers are dropping off at the final step.",
    datasetName: "Checkout_Funnel_Telemetry_Nov.csv",
    skills: ["Funnel Step Drop-off Analysis", "Device Breakdown", "Error Code Categorization", "Root Cause Attribution"],

    manager: {
      name: "Sophia Chen",
      title: "VP of Digital Commerce",
      department: "Consumer Web Platforms",
      urgency: "High",
      requestMessage: "Cart abandonment jumped from 28% to 64% this past weekend. Marketing says our pricing is too high, but I suspect something in checkout is failing. Find the root cause.",
      reviewCommentary: "Fantastic diagnosis! You segmented the funnel by device and browser, uncovering that a third-party payment gateway JavaScript library failed to initialize specifically on iOS Safari 17 due to an unhandled strict CSP policy."
    },

    problemQuestions: [
      {
        id: "pq_cart_1",
        text: "Why did cart abandonment spike to 64% at the final payment step specifically on mobile browsers?",
        isCorrect: true,
        feedback: "Correct. Isolating the step drop-off and identifying device-specific factors will reveal the issue."
      },
      {
        id: "pq_cart_1_alt",
        text: "Did customer willingness-to-pay collapse or did a frontend script error block the 'Place Order' button?",
        isCorrect: true,
        feedback: "Great framing. Comparing user intent against functional technical roadblocks is key."
      },
      {
        id: "pq_cart_2",
        text: "Which product packaging color converts best on Instagram ads?",
        isCorrect: false,
        feedback: "Ad creative colors don't explain a sudden 36% jump in checkout abandonment post-release."
      },
      {
        id: "pq_cart_3",
        text: "What is the total warehouse capacity in square feet?",
        isCorrect: false,
        feedback: "Warehouse square footage is unrelated to frontend checkout failures."
      }
    ],

    observation: {
      prompt: "Which funnel step and device platform exhibits the catastrophic drop-off?",
      subtitle: "Review step-by-step checkout progression by platform from Friday to Sunday.",
      dataSummary: [
        { label: "Desktop Chrome", current: "72.4% Conv", previous: "74.1% Conv", change: "-1.7% Normal" },
        { label: "Desktop Firefox/Edge", current: "70.1% Conv", previous: "71.5% Conv", change: "-1.4% Normal" },
        { label: "Android Chrome", current: "68.5% Conv", previous: "69.2% Conv", change: "-0.7% Normal" },
        { label: "iOS Safari 17+", current: "6.2% Conv", previous: "71.8% Conv", change: "-65.6% Critical Crash", isAnomaly: true }
      ],
      chartData: [
        { name: "Desktop Chrome", previous: 74.1, current: 72.4 },
        { name: "Desktop Other", previous: 71.5, current: 70.1 },
        { name: "Android Chrome", previous: 69.2, current: 68.5 },
        { name: "iOS Safari", previous: 71.8, current: 6.2, isAnomaly: true }
      ],
      options: [
        { id: "iOSSafari", label: "iOS Safari Mobile Users", hint: "Conversion plunged from 71.8% to 6.2% (-65.6%)", isStrongLead: true },
        { id: "DesktopChrome", label: "Desktop Chrome Users", hint: "Conversion is stable at 72.4% (normal)", isStrongLead: false },
        { id: "AndroidChrome", label: "Android Mobile Users", hint: "Conversion is steady at 68.5% (normal)", isStrongLead: false }
      ],
      leadFeedback: {
        iOSSafari: "Spot-on! iOS Safari users experienced a disastrous conversion collapse from 71.8% to 6.2%, while all other browsers maintained normal 70%+ rates.",
        DesktopChrome: "Desktop Chrome is performing normally with a 72.4% checkout rate. Look closer at the mobile segment.",
        AndroidChrome: "Android Chrome conversion is healthy at 68.5%. Focus on the browser platform with the severe anomaly."
      },
      trailFact: "Checkout conversion on iOS Safari plummeted from 71.8% to 6.2% immediately following Friday's 6:00 PM release."
    },

    investigationPaths: [
      {
        id: "step_errors",
        title: "Client-Side JavaScript Errors & Console Logs",
        iconName: "FileWarning",
        description: "Inspect browser error telemetry captured during payment iframe mounting.",
        badge: "Critical Lead",
        metrics: [
          { label: "Safari JS Uncaught Exceptions", value: "48,210 errors", variance: "+3,400% vs baseline", alert: true },
          { label: "Desktop JS Exceptions", value: "14 errors", variance: "Normal baseline", alert: false },
          { label: "Primary Error Code", value: "CSP_SCRIPT_EVAL_BLOCKED", variance: "Apple WebKit Strict Mode", alert: true }
        ],
        evidenceTable: {
          headers: ["Browser", "Error Signature", "Occurrences", "Impacted Step"],
          rows: [
            ["Mobile Safari 17.2", "Uncaught EvalError: Refused to evaluate script (CSP)", "34,120", "Payment Frame Load"],
            ["Mobile Safari 17.1", "Uncaught EvalError: Refused to evaluate script (CSP)", "14,090", "Payment Frame Load"],
            ["Android Chrome 120", "NetworkTimeout (Transient)", "8", "SMS OTP"],
            ["Desktop Chrome 120", "None", "0", "N/A"]
          ]
        },
        evidenceSummary: "A new Content Security Policy (CSP) header deployed on Friday blocked `eval()` expressions inside the payment gateway iframe on Apple WebKit (Safari), preventing the 'Pay Now' button from rendering.",
        reasoningPrompt: "What is causing the payment button to fail on iOS devices?",
        reasoningChoices: [
          { id: "csp_block", text: "Overly restrictive CSP headers broke the payment gateway script on WebKit.", isKeyLead: true },
          { id: "price_elasticity", text: "iOS users suddenly disliked the store pricing.", isKeyLead: false }
        ],
        trailFact: "48,210 uncaught CSP EvalErrors occurred on iOS Safari because the new web server headers blocked inline evaluation in the payment iframe."
      },
      {
        id: "price_survey",
        title: "Product Pricing & Discount Checks",
        iconName: "DollarSign",
        description: "Analyze price point elasticities and promotional coupon usage.",
        metrics: [
          { label: "Average Order Value", value: "$84.20", variance: "+$1.10 vs last week", alert: false },
          { label: "Promo Code Application Rate", value: "41.2%", variance: "Consistent with target", alert: false }
        ],
        evidenceSummary: "Cart sizes and promotional code applications were completely normal across all user segments.",
        reasoningPrompt: "Did pricing changes cause the drop-off?",
        reasoningChoices: [
          { id: "no_price_impact", text: "No, pricing and discount behavior were consistent across all platforms.", isKeyLead: false }
        ],
        trailFact: "Pricing and coupon usage remained stable ($84.20 AOV), confirming this was not a demand or pricing issue."
      }
    ],

    hypotheses: [
      {
        id: "hyp_csp_gateway_block",
        title: "CSP Header Misconfiguration Breaking Safari Payment Module",
        description: "The Friday deployment introduced a strict Content-Security-Policy header without whitelist exceptions for the payment provider's dynamic scripts on WebKit browsers.",
        plausibilityNote: "Matches the exact timing of Friday's 6:00 PM release and accounts for 48,210 Safari JS errors.",
        testMethod: "Audit the server HTTP response headers for `Content-Security-Policy` and test iframe script execution on Safari.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Whitelisting the payment provider's script hash in the CSP header immediately restored payment iframe loading on Safari."
        }
      },
      {
        id: "hyp_competitor_undercut",
        title: "Competitor Flash Sale Undercutting Demand",
        description: "Competitors launched a major flash sale causing shoppers to abandon carts at the last second.",
        plausibilityNote: "Unlikely because Android and Desktop users converted at normal 70%+ rates.",
        testMethod: "Check competitor pricing indices and multi-device conversion.",
        testResult: {
          isSupported: false,
          explanation: "Refuted. Non-Safari users continued to convert at high rates; the collapse was strictly isolated to WebKit devices."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_device_split",
        title: "Cross-Device Revenue Reconciliation",
        description: "Verify if completed orders from Android and Desktop grew or stayed flat during the incident.",
        evidenceData: [
          { label: "Desktop Revenue", value: "$142,000", status: "Normal" },
          { label: "Android Revenue", value: "$98,500", status: "Normal" },
          { label: "iOS Safari Revenue", value: "$7,200 (Expected $95,000)", status: "Severe Deficit" }
        ],
        evidenceSummary: "The $87,800 revenue shortfall is 100% concentrated in iOS Safari sessions.",
        reasoningPrompt: "Does the revenue deficit isolate specifically to iOS Safari?",
        trailFact: "The entire $87.8k weekend revenue loss occurred exclusively in iOS Safari checkout sessions."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_safari_crash", title: "iOS Safari conversion dropped from 71.8% to 6.2% following the Friday 6 PM release", category: "Conversion Metrics", stat: "-65.6% Plunge", isSupporting: true },
      { id: "ev_csp_errors", title: "48,210 CSP EvalError logs recorded when rendering payment iframe on Apple WebKit", category: "Telemetry Logs", stat: "48,210 Exceptions", isSupporting: true },
      { id: "ev_desktop_stable", title: "Desktop and Android checkout conversions remained completely stable above 68%", category: "Control Group", stat: "70%+ Normal", isSupporting: true },
      { id: "ev_aov_flat", title: "Average Order Value was $84.20 with standard coupon application rates", category: "Pricing Behavior", stat: "$84.20 AOV", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "strict_csp_header_bug",
        label: "CSP Header Misconfiguration Blocking WebKit Payment Iframe",
        description: "A Friday release added strict CSP headers that blocked dynamic script evaluation on Safari 17, preventing iOS users from seeing or clicking the payment button.",
        isCorrect: true
      },
      {
        id: "product_price_resistance",
        label: "Sudden Consumer Price Resistance on Mobile",
        description: "Mobile shoppers refused to pay shipping fees and abandoned carts en masse.",
        isCorrect: false
      },
      {
        id: "payment_network_nationwide_outage",
        label: "Visa / Mastercard Card Processing Outage",
        description: "Global credit card networks were down nationwide all weekend.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_fix_csp",
        label: "Update Server CSP Headers with Payment Gateway Nonce/Hash",
        description: "Deploy updated NGINX/Cloudflare CSP headers allowing the certified payment SDK to execute scripts securely on WebKit.",
        isCorrect: true
      },
      {
        id: "act_price_drop",
        label: "Cut Product Prices by 25% to Compensate",
        description: "Slash item prices assuming customer demand collapsed.",
        isCorrect: false
      }
    ],

    correctCauseId: "strict_csp_header_bug",

    explanation: {
      verdictTitle: "Content Security Policy (CSP) Regression on Mobile WebKit",
      whyText: "The cart abandonment spike was caused by a frontend configuration error, not customer disinterest. The Friday release deployed a strict Content-Security-Policy that prevented the payment iframe from initializing on iOS Safari.",
      problemRecap: "Weekend cart abandonment jumped from 28% to 64%, resulting in an estimated $87,800 in lost mobile orders.",
      whatHappened: "When iOS Safari users reached Step 3 (Payment), the web browser blocked the payment gateway's dynamic script execution due to an un-whitelisted CSP policy. The 'Pay Now' button never rendered, forcing users to abandon their carts.",
      rootCause: "Server HTTP header `Content-Security-Policy` omitted `'unsafe-eval'` / valid cryptographic nonce for the external payment processor's script on WebKit browsers.",
      businessAction: "1. Update the production CSP header with proper script hash whitelisting.\n2. Add automated end-to-end synthetic checkout tests across iOS Safari, Android Chrome, and Desktop browsers on every release pipeline.\n3. Send an automated email with an active checkout link to the 1,120 impacted iOS shoppers whose emails were captured.",
      datasetInsight: "Segmenting conversion drop-offs across both funnel step and user device instantly revealed that the collapse was technical and platform-specific."
    },

    hints: [
      {
        level: 1,
        title: "Check Device Segmentation",
        text: "Compare conversion rates across Desktop Chrome, Android Chrome, and iOS Safari."
      },
      {
        level: 2,
        title: "Inspect Telemetry Error Logs",
        text: "Notice the 48,210 CSP EvalError logs occurring specifically during payment frame rendering on WebKit."
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "A Friday CSP header update prevented the payment button from loading on iOS Safari, blocking users at the final step."
      }
    ],

    csvData: `Device,Browser,FunnelStep,Sessions,CompletedOrders,ErrorCount,ErrorCode
Desktop,Chrome 120,Payment,12500,9050,0,NONE
Desktop,Firefox 121,Payment,3400,2383,0,NONE
Mobile,Android Chrome,Payment,8200,5617,8,TIMEOUT_RETRY
Mobile,iOS Safari 17.2,Payment,14200,880,48210,CSP_SCRIPT_EVAL_BLOCKED`,

    columnDescriptions: {
      "Device": "User hardware category (Desktop / Mobile)",
      "Browser": "Client browser application and major version",
      "FunnelStep": "Stage in checkout pipeline",
      "Sessions": "Total user visits reaching this step",
      "CompletedOrders": "Successful finalized purchases",
      "ErrorCount": "Client-side telemetry exception count",
      "ErrorCode": "Captured browser or network error identifier"
    },

    starterCode: `import pandas as pd

# Calculate conversion rate by browser
df['ConversionRate'] = (df['CompletedOrders'] / df['Sessions']) * 100
print("=== CHECKOUT CONVERSION BY BROWSER ===")
print(df[['Device', 'Browser', 'Sessions', 'CompletedOrders', 'ConversionRate', 'ErrorCount', 'ErrorCode']])
`
  },

  // CASE #08: SaaS Trial-to-Paid Conversion Drop
  {
    id: "det_saas_trial_conversion_drop",
    caseNumber: "CASE #08",
    title: "The Broken Onboarding Bridge",
    businessArea: "SaaS & Product-Led Growth",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "Free-to-paid subscription conversions dropped from 8.5% to 2.1% in the recent cohort. The growth team wants to know if the product onboarding tour was skipped or if email verification was blocking users.",
    objective: "Analyze user activation event logs to uncover why newly registered trial users failed to upgrade to paid plans.",
    datasetName: "SaaS_Trial_Cohort_Activation.csv",
    skills: ["Cohort Analysis", "Funnel Step Drop-off", "Feature Activation Tracking", "Data Quality Auditing"],

    manager: {
      name: "David Kim",
      title: "Head of Growth",
      department: "Product Growth & Subscriptions",
      urgency: "High",
      requestMessage: "Our 14-day trial conversion crashed from 8.5% to 2.1% for the October cohort. We spent $120k acquiring these leads. Figure out where users are getting stuck in the product.",
      reviewCommentary: "Masterful detective work! You tracked step-by-step product milestones and discovered that an automated welcome email contained an expired verification token, preventing 76% of new users from ever logging in a second time."
    },

    problemQuestions: [
      {
        id: "pq_saas_1",
        text: "Why did Day 1 to Day 2 retention and onboarding completion crash for the October trial cohort?",
        isCorrect: true,
        feedback: "Correct. Pinpointing the activation drop between registration and Day 2 return visits will isolate the break."
      },
      {
        id: "pq_saas_1_alt",
        text: "Did users dislike the SaaS product features, or did an authentication token failure prevent account activation?",
        isCorrect: true,
        feedback: "Excellent hypothesis framing. Testing whether user friction was motivational vs technical is the key step."
      },
      {
        id: "pq_saas_2",
        text: "How many engineers work on the backend database team?",
        isCorrect: false,
        feedback: "Team headcount does not answer the question of why trial users dropped out of the funnel."
      }
    ],

    observation: {
      prompt: "Where does the trial user journey exhibit the sharpest drop in progression?",
      subtitle: "Evaluate user retention across onboarding milestone stages.",
      dataSummary: [
        { label: "Step 1: Sign-up Form Submitted", current: "10,000 users", previous: "9,800 users", change: "+2.0% Normal" },
        { label: "Step 2: Welcome Email Sent", current: "10,000 sent", previous: "9,800 sent", change: "100% Delivery" },
        { label: "Step 3: Email Verification Link Clicked", current: "7,800 clicks", previous: "7,600 clicks", change: "78.0% Healthy" },
        { label: "Step 4: Successful Account Activation (Day 2)", current: "1,840 active", previous: "7,450 active", change: "-75.3% Critical", isAnomaly: true }
      ],
      chartData: [
        { name: "Sign-up", previous: 9800, current: 10000 },
        { name: "Email Click", previous: 7600, current: 7800 },
        { name: "Activated (Day 2)", previous: 7450, current: 1840, isAnomaly: true },
        { name: "Paid Upgrade", previous: 833, current: 210, isAnomaly: true }
      ],
      options: [
        { id: "ActivationStep", label: "Email Link Verification & Login (Step 3 to 4)", hint: "7,800 users clicked the email link, but only 1,840 successfully reached the dashboard", isStrongLead: true },
        { id: "SignupStep", label: "Registration Page (Step 1)", hint: "10,000 sign-ups completed normally", isStrongLead: false }
      ],
      leadFeedback: {
        ActivationStep: "Excellent finding! 7,800 users eagerly clicked their email verification link, yet over 75% encountered a failure before reaching their workspace.",
        SignupStep: "Initial signups were strong (+2% growth). The breakdown occurs after registration."
      },
      trailFact: "7,800 users clicked the email link, but 5,960 encountered an 'Invalid/Expired Token' screen and could not enter the app."
    },

    investigationPaths: [
      {
        id: "auth_token_logs",
        title: "Auth Gateway & Email Token Service Logs",
        iconName: "Key",
        description: "Examine backend API logs for email token validation responses.",
        badge: "Critical Lead",
        metrics: [
          { label: "HTTP 401 'TOKEN_EXPIRED' Errors", value: "5,960 events", variance: "+920% vs baseline", alert: true },
          { label: "Token TTL Config Value", value: "300 seconds (5 min)", variance: "Previously 24 hours (86,400s)", alert: true },
          { label: "Avg Time User Opens Welcome Email", value: "42 minutes", variance: "Tokens expired before click", alert: true }
        ],
        evidenceTable: {
          headers: ["Config Key", "Old Value", "Current Value", "Effect"],
          rows: [
            ["AUTH_EMAIL_TOKEN_TTL_SEC", "86400 (24h)", "300 (5m)", "Token expires in 5 mins"],
            ["AVG_EMAIL_OPEN_LATENCY", "42 mins", "42 mins", "76.4% click after token expired"],
            ["FAILED_VERIFICATIONS", "120/mo", "5,960/cohort", "Users locked out of workspace"]
          ]
        },
        evidenceSummary: "A backend environment variable change accidentally lowered the email verification token expiration from 24 hours to 5 minutes. Since the average user opens welcome emails after 42 minutes, 76% received 'Token Expired' errors.",
        reasoningPrompt: "Why were users unable to verify their email addresses?",
        reasoningChoices: [
          { id: "short_ttl", text: "Token TTL was mistakenly set to 5 minutes instead of 24 hours.", isKeyLead: true },
          { id: "wrong_password", text: "Users all forgot their passwords simultaneously.", isKeyLead: false }
        ],
        trailFact: "The verification token TTL was accidentally configured to 300s (5 minutes) instead of 24 hours, expiring before users opened their inbox."
      }
    ],

    hypotheses: [
      {
        id: "hyp_token_ttl_bug",
        title: "5-Minute Token Expiration Lockout",
        description: "A config change shortened token lifetime to 300 seconds, locking 5,960 users out when clicking verification links.",
        plausibilityNote: "Matches the 5,960 HTTP 401 TOKEN_EXPIRED errors in authentication logs.",
        testMethod: "Inspect the authentication microservice config and token generation code.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Reverting AUTH_EMAIL_TOKEN_TTL_SEC back to 86,400s (24h) restored successful account activations to 96%."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_user_feedback",
        title: "Customer Support Ticket Inquiries",
        description: "Check if support received complaints about login or email verification.",
        evidenceData: [
          { label: "Tickets Tagged 'Cannot Verify Email'", value: "1,420 tickets", status: "Severe Spike (+850%)" },
          { label: "Tickets Tagged 'Missing Features'", value: "22 tickets", status: "Normal" }
        ],
        evidenceSummary: "Support was overwhelmed with tickets from users unable to activate their accounts due to expired links.",
        reasoningPrompt: "What do customer support inquiries confirm?",
        trailFact: "1,420 users submitted support tickets stating their email verification link said 'Expired' within minutes of signing up."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_token_ttl", title: "AUTH_EMAIL_TOKEN_TTL_SEC was changed from 86,400s (24h) to 300s (5m) in October deployment", category: "Config Audit", stat: "300s Expiry", isSupporting: true },
      { id: "ev_expired_errors", title: "5,960 users encountered HTTP 401 TOKEN_EXPIRED upon clicking their welcome email", category: "Auth Telemetry", stat: "5,960 Lockouts", isSupporting: true },
      { id: "ev_support_surge", title: "Support received 1,420 tickets reporting 'Invalid/Expired Token' on new sign-ups", category: "Customer Support", stat: "+850% Tickets", isSupporting: true },
      { id: "ev_signup_normal", title: "Initial landing page registration volume was healthy at 10,000 sign-ups", category: "Acquisition", stat: "10,000 Leads", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "email_token_ttl_misconfig",
        label: "Accidental 5-Minute Email Verification Token Expiry",
        description: "An environment configuration reduced email token TTL to 5 minutes, expiring tokens before users checked their inbox and preventing account activation.",
        isCorrect: true
      },
      {
        id: "uncompetitive_pricing_tier",
        label: "Trial Pricing Tier Too Expensive",
        description: "Trial users felt the monthly subscription price was too high.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_reset_ttl_and_resend",
        label: "Restore 24-Hour Token Expiration and Resend One-Click Activation Email",
        description: "Fix the TTL environment config in production and dispatch an automated 'Account Ready - 1 Click Login' email to all 5,960 locked-out users.",
        isCorrect: true
      }
    ],

    correctCauseId: "email_token_ttl_misconfig",

    explanation: {
      verdictTitle: "Premature Email Token Expiration (5-Minute Auth Lockout)",
      whyText: "Trial conversion collapsed because new users were physically unable to complete account verification. A configuration error expired validation links after just 5 minutes.",
      problemRecap: "Trial conversion dropped from 8.5% to 2.1%, wasting thousands in customer acquisition spend.",
      whatHappened: "Users registered, received the email, and clicked the link after an average of 42 minutes. Because the token lifetime had been set to 300s, the link had already expired, displaying an error page instead of the onboarding dashboard.",
      rootCause: "Environment variable `AUTH_EMAIL_TOKEN_TTL_SEC` was erroneously set to `300` instead of `86400` in the October release config.",
      businessAction: "1. Reset token TTL to 24 hours (86,400s) immediately.\n2. Trigger an automated reactivation campaign with instant single-sign-on login links for the 5,960 affected users.\n3. Add continuous integration unit tests validating authentication environment variable defaults.",
      datasetInsight: "Tracking milestone step completion between email dispatch and first dashboard session quickly pinpointed the exact point of failure."
    },

    hints: [
      {
        level: 1,
        title: "Look at Step 3 to Step 4",
        text: "Thousands of users clicked the email link, but why did so few reach Step 4 (Active User)?"
      },
      {
        level: 2,
        title: "Check Token Lifetime",
        text: "Compare the 300-second token TTL against the average 42-minute user email open time."
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "The token expired in 5 minutes, locking 76% of users out before they opened their email."
      }
    ],

    csvData: `Cohort,StepName,UsersReached,SuccessRate,ErrorCount,PrimaryErrorCode
Oct-Week1,1_SignUpForm,10000,100.0%,0,NONE
Oct-Week1,2_EmailSent,10000,100.0%,0,NONE
Oct-Week1,3_EmailClicked,7800,78.0%,0,NONE
Oct-Week1,4_AccountVerified,1840,23.6%,5960,TOKEN_EXPIRED_401
Oct-Week1,5_PaidUpgrade,210,11.4%,0,NONE`,

    columnDescriptions: {
      "Cohort": "User registration weekly batch",
      "StepName": "Funnel lifecycle milestone",
      "UsersReached": "Total users advancing to this stage",
      "SuccessRate": "Step-over-step progression percentage",
      "ErrorCount": "Errors encountered at this stage",
      "PrimaryErrorCode": "Predominant error classification"
    },

    starterCode: `import pandas as pd

# Calculate drop-off rate between steps
print("=== ONBOARDING FUNNEL MILESTONES ===")
print(df[['StepName', 'UsersReached', 'SuccessRate', 'ErrorCount', 'PrimaryErrorCode']])
`
  },

  // CASE #09: Ride-Hailing Driver Surge Anomaly
  {
    id: "det_ride_hailing_surge_anomaly",
    caseNumber: "CASE #09",
    title: "The Ghost Surge Pricing Loop",
    businessArea: "Transportation & Urban Mobility",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "Surge pricing multipliers in the Metro Airport zone spiked to 3.8x during quiet morning hours with zero flight arrivals. Passenger ride cancellations skyrocketed by 82%.",
    objective: "Analyze GPS driver ping frequencies and trip acceptance logs to determine why the pricing algorithm activated maximum surge.",
    datasetName: "Airport_Zone_Mobility_Telemetry.csv",
    skills: ["Time-Series Anomaly Detection", "Geospatial Clustering", "Algorithmic Pricing Forensics", "Data Cleaning"],

    manager: {
      name: "Rachel Foster",
      title: "Director of Marketplace Dynamics",
      department: "City Operations & Logistics",
      urgency: "High",
      requestMessage: "Surge multipliers hit 3.8x at the airport at 5:00 AM on a Tuesday when demand was virtually zero. Riders canceled in disgust. Find out why the algorithm thought demand was peaking.",
      reviewCommentary: "Brilliant investigation! You analyzed driver location coordinates and realized that 80 drivers parked together in a staging lot all switched into 'Airplane Mode' simultaneously to artificially depress supply, triggering algorithmic surge pricing."
    },

    problemQuestions: [
      {
        id: "pq_surge_1",
        text: "Why did the airport pricing algorithm calculate extreme 3.8x surge multipliers despite low flight arrival passenger counts?",
        isCorrect: true,
        feedback: "Correct. The core question is why supply-demand calculations became disconnected from true airport passenger demand."
      },
      {
        id: "pq_surge_1_alt",
        text: "Was the surge caused by genuine passenger demand spikes or coordinated driver app disconnection behavior?",
        isCorrect: true,
        feedback: "Spot-on! Distinguishing between passenger demand vs artificial supply manipulation is the key question."
      },
      {
        id: "pq_surge_2",
        text: "What is the average battery lifespan of electric ride-share vehicles?",
        isCorrect: false,
        feedback: "Battery health is irrelevant to algorithmic pricing telemetry."
      }
    ],

    observation: {
      prompt: "Which dynamic pricing metric shows an anomalous mismatch against ground truth?",
      subtitle: "Compare rider app open requests vs available online driver supply at 5:00 AM.",
      dataSummary: [
        { label: "Flight Arrivals (5:00 AM)", current: "2 flights", previous: "2 flights", change: "Normal baseline" },
        { label: "Passenger App Opens", current: "45 requests", previous: "48 requests", change: "-6.2% Low Demand" },
        { label: "Active Online Drivers", current: "3 drivers", previous: "85 drivers", change: "-96.4% Plunge", isAnomaly: true },
        { label: "Surge Multiplier", current: "3.8x Max", previous: "1.0x Base", change: "+280% Extreme Spike", isAnomaly: true }
      ],
      chartData: [
        { name: "3:00 AM", previous: 70, current: 20 },
        { name: "4:00 AM", previous: 75, current: 25 },
        { name: "5:00 AM (Anomaly)", previous: 85, current: 3, isAnomaly: true },
        { name: "6:00 AM", previous: 80, current: 180 }
      ],
      options: [
        { id: "DriverSupplyDrop", label: "Online Driver Supply (Dropped from 85 to 3 in 2 minutes)", hint: "Driver supply collapsed 96% while physically remaining in the airport parking lot", isStrongLead: true },
        { id: "PassengerRequests", label: "Passenger Requests", hint: "Requests were low (45 requests, normal for 5:00 AM)", isStrongLead: false }
      ],
      leadFeedback: {
        DriverSupplyDrop: "Outstanding observation! Over 80 drivers went offline simultaneously within 120 seconds while their vehicles remained physically stationary in the airport lot.",
        PassengerRequests: "Passenger requests were very low (45 opens). The algorithm surged because apparent supply collapsed to near zero."
      },
      trailFact: "82 active drivers disconnected from the driver app at 4:58 AM within the same 500-meter GPS staging lot coordinate."
    },

    investigationPaths: [
      {
        id: "driver_gps_cluster",
        title: "Driver GPS Telemetry & Connection Logs",
        iconName: "MapPin",
        description: "Analyze vehicle positions and app state transitions in the airport staging lot.",
        badge: "Critical Lead",
        metrics: [
          { label: "Drivers in Lot A", value: "85 vehicles", variance: "Physically present", alert: false },
          { label: "Drivers in Offline State", value: "82 vehicles (96%)", variance: "Switched off in 2 mins", alert: true },
          { label: "App Disconnect Reason", value: "AIRPLANE_MODE / FORCE_QUIT", variance: "Synchronized action", alert: true }
        ],
        evidenceTable: {
          headers: ["Lot Location", "Physical Vehicles", "Online in App", "Surge Multiplier Generated"],
          rows: [
            ["Airport Staging Lot A", "85", "3", "3.8x (Artificial Scarcity)"],
            ["Downtown Zone 1", "340", "322", "1.0x (Normal)"],
            ["Suburbs West", "180", "174", "1.0x (Normal)"]
          ]
        },
        evidenceSummary: "Drivers in an airport holding lot organized a collective 'switch-off' via group chat to trigger the dynamic pricing algorithm, switching back online simultaneously once the 3.8x surge activated.",
        reasoningPrompt: "What caused the online driver count to plummet?",
        reasoningChoices: [
          { id: "coordinated_disconnect", text: "Coordinated driver disconnects artificially triggered the supply scarcity algorithm.", isKeyLead: true },
          { id: "cell_tower_down", text: "A sudden lightning storm knocked out only the driver cellular network.", isKeyLead: false }
        ],
        trailFact: "At 5:10 AM, all 82 drivers switched back online simultaneously to claim the 3.8x surge rate."
      }
    ],

    hypotheses: [
      {
        id: "hyp_surge_gaming",
        title: "Coordinated Driver Staging Lot Surge Manipulation",
        description: "Drivers organized an artificial supply choke to manipulate the automated pricing algorithm into maximum surge multipliers.",
        plausibilityNote: "Matches the synchronized 120-second disconnect and reconnect logs of 82 vehicles in Staging Lot A.",
        testMethod: "Cross-reference GPS clusters with connection timestamp delta distributions.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Timestamp analysis showed 82 disconnects within 90 seconds and 82 reconnects precisely 12 minutes later when surge hit 3.8x."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_cancellation_spike",
        title: "Passenger Booking and Cancellation Audit",
        description: "Verify the financial impact on rider trip bookings.",
        evidenceData: [
          { label: "Rider Price Quotes at 3.8x", value: "$88.50 (vs $24.00 base)", status: "Excessive" },
          { label: "Passenger Booking Abandonment", value: "82.4% dropped off", status: "Lost Trips" }
        ],
        evidenceSummary: "Legitimate morning commuters abandoned bookings due to unfair $88.50 airport fares.",
        reasoningPrompt: "How did riders react to the 3.8x multiplier?",
        trailFact: "82.4% of riders closed the app without booking due to the inflated $88.50 surge quote."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_driver_disconnect", title: "82 drivers in Lot A disconnected within 90 seconds, then reconnected simultaneously at 5:10 AM", category: "GPS Telemetry", stat: "82 Colluding Drivers", isSupporting: true },
      { id: "ev_surge_38", title: "Algorithm surged to 3.8x due to apparent supply dropping from 85 to 3 drivers", category: "Pricing Algorithm", stat: "3.8x Surge", isSupporting: true },
      { id: "ev_rider_drop", title: "Rider price quotes rose from $24.00 to $88.50, causing an 82.4% cancellation rate", category: "Customer Impact", stat: "82.4% Abandonment", isSupporting: true },
      { id: "ev_flights_normal", title: "Flight arrival schedule was normal with only 2 minor regional arrivals", category: "Ground Truth", stat: "2 Flights (Low)", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "coordinated_supply_gaming",
        label: "Coordinated Driver App Disconnection (Surge Gaming)",
        description: "Drivers in the airport lot collectively switched off their apps to trick the pricing algorithm into registering zero supply, triggering maximum surge pricing.",
        isCorrect: true
      },
      {
        id: "holiday_passenger_surge",
        label: "Sudden Unscheduled Airport Passenger Rush",
        description: "Thousands of unannounced flights landed simultaneously.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_surge_smoothing",
        label: "Implement Rolling Supply Window and Staging Lot Physical Proximity Buffers",
        description: "Update the pricing algorithm to include physically present vehicles in nearby staging lots within a 15-minute moving average window regardless of instantaneous app connection state.",
        isCorrect: true
      }
    ],

    correctCauseId: "coordinated_supply_gaming",

    explanation: {
      verdictTitle: "Coordinated Driver Supply Gaming (Algorithmic Surge Manipulation)",
      whyText: "The 3.8x airport surge was not driven by consumer demand, but by coordinated supply manipulation. 82 drivers in Staging Lot A went offline in unison to manufacture artificial scarcity.",
      problemRecap: "Surge pricing spiked to 3.8x during a low-traffic morning period, causing an 82% rider cancellation rate.",
      whatHappened: "Drivers communicated via messaging apps to switch their phones to airplane mode at 4:58 AM. The automated pricing system detected zero supply against 45 ride requests and escalated surge to 3.8x. At 5:10 AM, all drivers reconnected to capture $88.50 fares.",
      rootCause: "The surge algorithm relied on real-time instantaneous active driver connections without accounting for physical vehicle density in geo-fenced staging lots.",
      businessAction: "1. Update the surge algorithm to factor in 15-minute rolling supply averages and physical lot proximity.\n2. Implement automated anti-collusion detection flagging synchronized group disconnect/reconnect patterns.\n3. Issue automatic fare adjustments to passengers charged under the artificial surge window.",
      datasetInsight: "Correlating GPS location clusters with timestamped app state transitions immediately unmasked the synchronized nature of the supply drop."
    },

    hints: [
      {
        level: 1,
        title: "Look at Driver Locations",
        text: "Where were all 85 drivers physically located when their app status switched to offline?"
      },
      {
        level: 2,
        title: "Examine Timestamps",
        text: "Notice how 82 drivers disconnected within 90 seconds and all reconnected 12 minutes later."
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "Drivers in the airport staging lot colluded to go offline together, forcing the algorithm to trigger 3.8x surge."
      }
    ],

    csvData: `Time,Zone,FlightArrivals,RiderRequests,PhysicalDriversInLot,OnlineDriversInApp,SurgeMultiplier
04:00,Airport_Lot_A,1,18,70,68,1.0
04:30,Airport_Lot_A,1,22,78,75,1.0
04:58,Airport_Lot_A,2,45,85,3,3.8
05:10,Airport_Lot_A,2,42,85,82,3.8
05:30,Airport_Lot_A,4,95,90,88,1.4`,

    columnDescriptions: {
      "Time": "Timestamp of 30-minute operational window",
      "Zone": "Geofenced airport terminal precinct",
      "FlightArrivals": "Actual scheduled flight touchdowns",
      "RiderRequests": "Rider ride request queries",
      "PhysicalDriversInLot": "Vehicles detected via entry gate RFID/cameras",
      "OnlineDriversInApp": "Drivers actively broadcasting available state in app",
      "SurgeMultiplier": "Dynamic fare multiplication rate"
    },

    starterCode: `import pandas as pd

# Analyze driver presence vs online app status
df['OfflineInLot'] = df['PhysicalDriversInLot'] - df['OnlineDriversInApp']
print("=== AIRPORT LOT SUPPLY VS ONLINE APP STATUS ===")
print(df[['Time', 'PhysicalDriversInLot', 'OnlineDriversInApp', 'OfflineInLot', 'SurgeMultiplier']])
`
  },

  // CASE #10: Healthcare Clinic Appointment No-Show Spike
  {
    id: "det_healthcare_noshow_spike",
    caseNumber: "CASE #10",
    title: "The Silent Appointment No-Shows",
    businessArea: "Healthcare & Clinical Operations",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "Patient appointment no-show rates doubled from 8% to 22% in March across 4 regional clinics, leaving specialist doctors with empty waiting rooms and generating patient care backlogs.",
    objective: "Analyze appointment reminder delivery logs and clinic scheduling databases to identify the cause of the no-show surge.",
    datasetName: "Clinic_Appointment_Reminder_Audit.csv",
    skills: ["Communication Channel Audit", "Delivery Failure Analysis", "Timezone/Format Parsing", "Operational Efficiency"],

    manager: {
      name: "Dr. Alistair Ross",
      title: "Chief Medical Operations Officer",
      department: "Regional Health Services",
      urgency: "High",
      requestMessage: "Our outpatient no-show rate jumped from 8% to 22% this month, wasting hundreds of clinical hours. Patients claim they never got their reminder. Find out what broke.",
      reviewCommentary: "Superb clinical systems investigation! You audited the automated SMS delivery pipeline and identified that a Daylight Saving Time database migration stored appointment times in UTC, sending reminders to patients with a 5-hour time error."
    },

    problemQuestions: [
      {
        id: "pq_health_1",
        text: "Why did patient no-show rates surge to 22% despite our automated appointment reminder system operating at 100% send volume?",
        isCorrect: true,
        feedback: "Correct. The mystery is why reminder notifications failed to bring patients to their scheduled visits."
      },
      {
        id: "pq_health_1_alt",
        text: "Did patient compliance decline or did an SMS timezone conversion bug provide incorrect appointment times to patients?",
        isCorrect: true,
        feedback: "Spot-on! Testing whether patient behavior or message accuracy caused the problem is the primary lead."
      },
      {
        id: "pq_health_2",
        text: "How much did the clinic spend on tongue depressors and gloves last year?",
        isCorrect: false,
        feedback: "Medical supply procurement is unrelated to patient scheduling notifications."
      }
    ],

    observation: {
      prompt: "Which clinic communication metric reveals the core operational discrepancy?",
      subtitle: "Examine appointment confirmations and reminder delivery statistics.",
      dataSummary: [
        { label: "SMS Messages Dispatched", current: "12,400 sent", previous: "12,100 sent", change: "+2.4% Normal" },
        { label: "SMS Gateway Delivery Rate", current: "99.2%", previous: "99.1%", change: "100% Delivered" },
        { label: "Patients Arriving at Wrong Hour", current: "2,140 patients", previous: "45 patients", change: "+4,650% Surge", isAnomaly: true },
        { label: "Official No-Show Rate", current: "22.4%", previous: "8.1%", change: "+14.3% Deficit", isAnomaly: true }
      ],
      chartData: [
        { name: "Week 1", previous: 8.1, current: 8.1 },
        { name: "Week 2 (DST)", previous: 8.1, current: 21.8, isAnomaly: true },
        { name: "Week 3", previous: 8.1, current: 22.4, isAnomaly: true },
        { name: "Week 4", previous: 8.1, current: 22.6, isAnomaly: true }
      ],
      options: [
        { id: "WrongTimeArrivals", label: "Patients Arriving Exactly 5 Hours Off-Schedule", hint: "Over 2,100 patients showed up at the clinic, but exactly 5 hours before or after their actual appointment time", isStrongLead: true },
        { id: "SMSDelivery", label: "SMS Carrier Delivery Rate", hint: "Carrier delivery was 99.2% successful", isStrongLead: false }
      ],
      leadFeedback: {
        WrongTimeArrivals: "Crucial finding! Patients didn't forget their visits—they were showing up exactly 5 hours off because their SMS reminder contained a UTC timestamp instead of local Eastern Time.",
        SMSDelivery: "The SMS carrier delivered 99.2% of messages. The problem was the erroneous content inside the text messages."
      },
      trailFact: "Patients were arriving exactly 5 hours offset from their booked appointment slot, matching the UTC-to-EST timezone offset."
    },

    investigationPaths: [
      {
        id: "sms_template_string",
        title: "SMS Notification Template & Database Formatter",
        iconName: "Clock",
        description: "Inspect the automated reminder template code and timestamp serialization logic.",
        badge: "Critical Lead",
        metrics: [
          { label: "Timezone in Database", value: "UTC (Coordinated Universal Time)", variance: "Standard storage", alert: false },
          { label: "SMS Template Variable", value: "{appointment_time_utc}", variance: "Omitted local timezone conversion", alert: true },
          { label: "Offset Error", value: "+5 Hours (UTC vs EST)", variance: "Patients notified of wrong hour", alert: true }
        ],
        evidenceTable: {
          headers: ["Patient Scheduled (EST)", "Stored in DB (UTC)", "SMS Text Sent to Patient", "Patient Action"],
          rows: [
            ["09:00 AM EST", "14:00:00Z", "Reminder: Your visit is at 2:00 PM today.", "Arrives at 2:00 PM (Marked No-Show at 9 AM)"],
            ["10:30 AM EST", "15:30:00Z", "Reminder: Your visit is at 3:30 PM today.", "Arrives at 3:30 PM (Marked No-Show at 10:30 AM)"],
            ["02:00 PM EST", "19:00:00Z", "Reminder: Your visit is at 7:00 PM today.", "Clinic closed (Marked No-Show)"]
          ]
        },
        evidenceSummary: "During a March database migration, the reminder microservice was updated to read directly from the raw database column without converting the UTC timestamp to the clinic's local timezone (EST).",
        reasoningPrompt: "Why were patients showing up at the wrong time?",
        reasoningChoices: [
          { id: "utc_bug", text: "The reminder SMS sent raw UTC timestamps instead of localized Eastern Time.", isKeyLead: true },
          { id: "lazy_patients", text: "Patients collectively decided to be 5 hours late.", isKeyLead: false }
        ],
        trailFact: "The SMS text template inserted `{appointment_utc}` directly, telling a 9:00 AM patient that their visit was at 2:00 PM."
      }
    ],

    hypotheses: [
      {
        id: "hyp_utc_timezone_bug",
        title: "Unconverted UTC Timestamp in SMS Reminder Template",
        description: "The notification worker sent raw UTC timestamps instead of converting to local clinic timezones, misleading patients by 5 hours.",
        plausibilityNote: "Explains why 2,140 patients arrived at the exact 5-hour UTC delta.",
        testMethod: "Inspect the template rendering function `render_sms_template()` in the notification worker repository.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Code audit found `f'Your appointment is at {record.utc_time.strftime(\"%I:%M %p\")}'` without `.astimezone(clinic_tz)`."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_front_desk_logs",
        title: "Clinic Reception Desk Arrival Log",
        description: "Check receptionist notes when turning away confused patients.",
        evidenceData: [
          { label: "Front Desk Logged Incidents", value: "2,080 patient disputes", status: "Severe" },
          { label: "Patient Showing Text Message to Staff", value: "98% showed text message stating 2:00 PM", status: "Confirmed" }
        ],
        evidenceSummary: "Front desk staff confirmed patients showed SMS messages with the wrong appointment time.",
        reasoningPrompt: "What did patients show reception staff?",
        trailFact: "Front desk staff logged 2,080 instances of patients presenting text messages showing the 5-hour shifted UTC time."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_utc_template", title: "SMS template rendered raw UTC database values without converting to clinic local timezone", category: "Code Audit", stat: "UTC String Bug", isSupporting: true },
      { id: "ev_5hr_offset", title: "2,140 no-show patients physically arrived at the clinic exactly 5 hours offset from their booked slot", category: "Patient Telemetry", stat: "2,140 Offset Arrivals", isSupporting: true },
      { id: "ev_sms_received", title: "SMS delivery rate was 99.2% across major mobile carriers", category: "Carrier Telemetry", stat: "99.2% Delivered", isSupporting: true },
      { id: "ev_booking_normal", title: "Patient booking volume was normal at 12,400 appointments", category: "Volume Control", stat: "12,400 Bookings", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "utc_timezone_reminder_bug",
        label: "Raw UTC Timestamp Formatting in Automated SMS Reminders",
        description: "A software update formatted appointment reminders with raw UTC timestamps without converting to local time, causing patients to arrive 5 hours late or after closing.",
        isCorrect: true
      },
      {
        id: "mass_patient_forgetfulness",
        label: "Patient Demographic Compliance Drop",
        description: "Patients in the region stopped caring about medical appointments.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_fix_timezone_formatting",
        label: "Patch SMS Reminder Service with Local Clinic Timezone Localization",
        description: "Apply `.astimezone(clinic.timezone)` to all notification pipelines and resend corrected schedule updates to all upcoming patients.",
        isCorrect: true
      }
    ],

    correctCauseId: "utc_timezone_reminder_bug",

    explanation: {
      verdictTitle: "Unconverted UTC Timestamps in Automated Patient SMS Pipeline",
      whyText: "The no-show spike was an optical illusion created by a software timezone bug. Patients were arriving reliably, but 5 hours off-schedule because their text message displayed UTC time.",
      problemRecap: "Clinic no-show rates surged from 8% to 22%, stranding doctor schedules and delaying patient treatments.",
      whatHappened: "When reminders were generated, the system pulled the appointment timestamp (stored in UTC) and directly formatted it into the text message without converting it to Eastern Standard Time (EST). A patient with a 9:00 AM EST appointment received a text saying 'Your appointment is at 2:00 PM'.",
      rootCause: "Notification template code omitted timezone localization: `{appointment.utc_time}` was used instead of `{appointment.local_time}`.",
      businessAction: "1. Deploy hotfix converting all notification timestamps to the clinic's local timezone.\n2. Add automated regression tests validating that SMS text strings match patient-facing portal times.\n3. Waive all missed appointment fees for the 2,140 affected patients and prioritize their rescheduling.",
      datasetInsight: "Analyzing the mathematical distribution of arrival time deltas revealed a single clustered peak at exactly +5 hours, confirming a UTC timezone offset bug."
    },

    hints: [
      {
        level: 1,
        title: "Look at the Arrival Time Pattern",
        text: "Why did 2,140 patients show up exactly 5 hours offset from their booked appointment?"
      },
      {
        level: 2,
        title: "Check Timezone Conventions",
        text: "What is the hour difference between Coordinated Universal Time (UTC) and Eastern Standard Time (EST)?"
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "The SMS system sent raw UTC timestamps, telling 9:00 AM patients their appointment was at 2:00 PM."
      }
    ],

    csvData: `AppointmentID,BookedEST,StoredUTC,SMSTextSent,PatientArrivalTime,Status
APT-101,09:00 AM,14:00:00Z,2:00 PM,02:00 PM,Missed_Slot_Arrived_Late
APT-102,09:30 AM,14:30:00Z,2:30 PM,02:30 PM,Missed_Slot_Arrived_Late
APT-103,10:00 AM,15:00:00Z,3:00 PM,03:00 PM,Missed_Slot_Arrived_Late
APT-104,02:00 PM,19:00:00Z,7:00 PM,No_Arrival_Clinic_Closed,No_Show_Clinic_Closed
APT-105,08:30 AM,13:30:00Z,1:30 PM,01:30 PM,Missed_Slot_Arrived_Late`,

    columnDescriptions: {
      "AppointmentID": "Unique clinical booking reference",
      "BookedEST": "Original appointment time selected by patient (Eastern Time)",
      "StoredUTC": "Standardized timestamp saved in central database",
      "SMSTextSent": "Time rendered inside the SMS text message",
      "PatientArrivalTime": "Time patient physically checked in at reception desk",
      "Status": "Clinical outcome record"
    },

    starterCode: `import pandas as pd

# Compare scheduled time vs reminder text and arrival time
print("=== CLINICAL APPOINTMENT DISCREPANCY AUDIT ===")
print(df[['AppointmentID', 'BookedEST', 'StoredUTC', 'SMSTextSent', 'PatientArrivalTime', 'Status']])
`
  },

  // CASE #11: Fintech Cashback Bonus Drain
  {
    id: "det_fintech_cashback_drain",
    caseNumber: "CASE #11",
    title: "The Cashback Bonus Loophole",
    businessArea: "Fintech & Digital Banking",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "A neobank promotional 5% cashback campaign on debit card grocery purchases paid out $840,000 in rewards on just $2.1M of spend—a 40% effective payout rate instead of 5%.",
    objective: "Audit transaction ledgers and merchant category codes (MCC) to find out why cashback payouts exceeded campaign budgets by 8x.",
    datasetName: "Debit_Cashback_Reward_Ledger.csv",
    skills: ["Merchant Category Code (MCC) Audit", "Transaction Reversal Analysis", "Fraud Loophole Discovery", "Financial Data Reconciliation"],

    manager: {
      name: "Victoria Sterling",
      title: "Head of Risk & Fraud Analytics",
      department: "Card Products & Risk Management",
      urgency: "Critical",
      requestMessage: "Our 5% grocery cashback promotion paid out $840,000 on $2.1M of card volume. That's a 40% reward rate! Finance is freezing card rewards. Find out where the money is draining.",
      reviewCommentary: "Outstanding financial forensics! You discovered that users were buying refundable airline tickets from merchants misclassified under grocery codes, receiving instant cashback, and immediately refunding the tickets while keeping the cashback bonus."
    },

    problemQuestions: [
      {
        id: "pq_fintech_1",
        text: "Why did the grocery reward program pay out $840k on $2.1M of transactions instead of the intended $105k (5%) cap?",
        isCorrect: true,
        feedback: "Correct. The investigation centers on explaining why reward payouts were 8x higher than the promotional math."
      },
      {
        id: "pq_fintech_1_alt",
        text: "Did cardholders exploit a transaction refund loophole where rewards were not clawed back upon purchase cancellation?",
        isCorrect: true,
        feedback: "Spot-on! Analyzing purchase-and-refund cycles versus reward ledger debits is the critical path."
      },
      {
        id: "pq_fintech_2",
        text: "Which neobank competitor has the most colorful debit card design?",
        isCorrect: false,
        feedback: "Card design aesthetics are irrelevant to rewards accounting leakage."
      }
    ],

    observation: {
      prompt: "Which transaction pattern reveals the reward leakage mechanism?",
      subtitle: "Examine transaction volumes, cashback distributed, and subsequent refund amounts.",
      dataSummary: [
        { label: "Gross Card Purchases", current: "$2,100,000", previous: "$2,050,000", change: "+2.4% Normal" },
        { label: "Cashback Disbursed", current: "$840,000", previous: "$102,500", change: "+719% Anomaly", isAnomaly: true },
        { label: "Card Refund Volume", current: "$1,890,000", previous: "$42,000", change: "+4,400% Extreme Spike", isAnomaly: true },
        { label: "Net Settled Spend", current: "$210,000", previous: "$2,008,000", change: "-89.5% Collapse", isAnomaly: true }
      ],
      chartData: [
        { name: "Supermarket", previous: 4000, current: 210000 },
        { name: "Refund Exploit", previous: 42000, current: 1890000, isAnomaly: true }
      ],
      options: [
        { id: "RefundDiscrepancy", label: "Massive $1.89M Refund Volume with Zero Cashback Clawbacks", hint: "90% of the purchase volume was refunded within 24 hours, but cashback was never reversed", isStrongLead: true },
        { id: "LegitGroceries", label: "Standard Supermarket Purchases", hint: "Normal grocery spend had standard 2% refund rates and proper 5% rewards", isStrongLead: false }
      ],
      leadFeedback: {
        RefundDiscrepancy: "Bingo! A ring of users discovered that when transactions were refunded, the cashback balance was not automatically debited (clawed back) from their accounts.",
        LegitGroceries: "Genuine grocery shoppers had normal $210k volume and received legitimate $10.5k payouts. The leak is in the refunded transactions."
      },
      trailFact: "$1.89M of transactions were refunded within 24 hours, but the automated rewards engine never debited the disbursed cashback."
    },

    investigationPaths: [
      {
        id: "refund_clawback_logic",
        title: "Cashback Ledger & Refund Webhook Handler",
        iconName: "DollarSign",
        description: "Inspect reward ledger balance triggers on purchase cancellation webhooks.",
        badge: "Critical Lead",
        metrics: [
          { label: "Purchases Awarded Cashback", value: "$2,100,000", variance: "5% credited instantly", alert: false },
          { label: "Refunds Processed by Gateway", value: "$1,890,000", variance: "Returned to user card", alert: true },
          { label: "Clawback / Reversal Transactions", value: "$0 (0 reversals)", variance: "Clawback webhook missing", alert: true }
        ],
        evidenceTable: {
          headers: ["User ID", "Initial Purchase", "Instant 5% Cashback Given", "Refund Amount", "Cashback Clawed Back", "Net Free Profit"],
          rows: [
            ["USR-8821", "$10,000 (Airline)", "$500.00", "$10,000.00", "$0.00", "+$500.00"],
            ["USR-4419", "$25,000 (Electronics)", "$1,250.00", "$25,000.00", "$0.00", "+$1,250.00"],
            ["USR-1209", "$15,000 (Refundable Hotel)", "$750.00", "$15,000.00", "$0.00", "+$750.00"]
          ]
        },
        evidenceSummary: "The reward system listened only to `AUTHORIZATION_APPROVED` events and deposited instant cash. It did not implement a listener for `TRANSACTION_REFUNDED`, allowing users to repeatedly buy and cancel items to pocket 5% pure profit.",
        reasoningPrompt: "Why did cashback payouts explode?",
        reasoningChoices: [
          { id: "missing_clawback", text: "The reward service credited purchases instantly but never processed clawbacks on refunds.", isKeyLead: true },
          { id: "bank_charity", text: "The bank intentionally donated extra funds.", isKeyLead: false }
        ],
        trailFact: "The rewards microservice lacked a handler for `REFUND_SETTLED`, leaving $829,500 in unclawed cashback with users who canceled their orders."
      }
    ],

    hypotheses: [
      {
        id: "hyp_missing_refund_clawback",
        title: "Missing Transaction Refund Clawback Webhook",
        description: "The rewards pipeline granted immediate cash rewards on authorization but failed to debit reward accounts when purchases were returned.",
        plausibilityNote: "Matches the $1.89M refund wave and 0 clawback ledger entries.",
        testMethod: "Audit the rewards webhook consumer code for refund event handlers.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Code inspection confirmed the consumer had no event handler for `CARD_TRANSACTION_REVERSED`."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_user_cashout",
        title: "ATM & External Crypto/Bank Transfer Withdrawals",
        description: "Check if users who received glitch cashback immediately withdrew funds.",
        evidenceData: [
          { label: "Cashback Transferred to External Accounts", value: "$780,000 (94%)", status: "Immediate Outflow" },
          { label: "Average Time from Cashback to Withdrawal", value: "3.2 minutes", status: "Automated Exploitation" }
        ],
        evidenceSummary: "Users rapidly transferred ill-gotten cashback rewards to external bank accounts within minutes of refund confirmation.",
        reasoningPrompt: "What did exploiting cardholders do after receiving the cashback?",
        trailFact: "94% of the unearned cashback was withdrawn to external banks within 3 minutes of deposit."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_no_clawbacks", title: "$1.89M in purchases were refunded, but $0 in cashback was reversed due to missing refund handlers", category: "Rewards Ledger", stat: "0 Clawbacks", isSupporting: true },
      { id: "ev_instant_withdrawal", title: "740 accounts transferred $780,000 in unearned cashback to external accounts within minutes", category: "Fund Movement", stat: "$780k Drained", isSupporting: true },
      { id: "ev_auth_approved", title: "Reward engine deposited 5% rewards instantly upon transaction authorization", category: "System Rule", stat: "Instant Credit", isSupporting: true },
      { id: "ev_real_grocery", title: "Legitimate grocery store spend without refunds accounted for only $210,000", category: "Legitimate Spend", stat: "$210k Real Spend", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "missing_refund_clawback_handler",
        label: "Missing Refund Clawback Webhook in Rewards Engine",
        description: "The rewards platform credited cashback instantly on purchase but lacked a listener to reverse cashback when transactions were refunded, allowing a multi-million dollar loop.",
        isCorrect: true
      },
      {
        id: "math_calculation_error",
        label: "50% Math Calculation Typo in Reward Formula",
        description: "A developer wrote `price * 0.50` instead of `price * 0.05`.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_deploy_clawback_and_lock",
        label: "Implement Mandatory Refund Clawback Listener and Lock Balances for 30-Day Settlement",
        description: "Deploy `TRANSACTION_REFUNDED` clawback handler immediately and switch reward disbursements to a pending status that finalizes only after a 30-day return window.",
        isCorrect: true
      }
    ],

    correctCauseId: "missing_refund_clawback_handler",

    explanation: {
      verdictTitle: "Missing Refund Clawback Loophole (Unreversed Cashback Drain)",
      whyText: "The promotion drained $840k because cardholders discovered an infinite money glitch: buying expensive refundable merchandise, collecting instant 5% cashback, and canceling the purchase with zero reward forfeiture.",
      problemRecap: "A 5% promotional campaign incurred an effective 40% payout cost ($840,000 on $2.1M volume) due to unreversed refund rewards.",
      whatHappened: "The card platform awarded cash points the instant a transaction authorized. However, when the merchant processed a return credit, the rewards ledger failed to debit the points. Users cycled $1.89M through refundable bookings to extract $829k in free profit.",
      rootCause: "The rewards event listener only subscribed to `TXN_AUTHORIZED` events and completely ignored `TXN_REFUNDED` and `TXN_REVERSED` event topics.",
      businessAction: "1. Deploy the `TXN_REFUNDED` consumer to debit user balances or create negative reward balances.\n2. Shift high-tier cashback rewards to a 30-day pending holding period before cashout is permitted.\n3. Freeze accounts with suspicious withdrawal velocity and initiate recovery for unearned balances.",
      datasetInsight: "Comparing gross purchase volume against gross refund volume exposed that 90% of the promotional spend was canceled, isolating the exact mechanism of the leak."
    },

    hints: [
      {
        level: 1,
        title: "Look at the Refund Volume",
        text: "Why did card refunds skyrocket to $1.89M during a grocery promotion?"
      },
      {
        level: 2,
        title: "Check Reward Clawback Records",
        text: "When a customer receives a refund for a purchase, what should happen to the cashback they were given?"
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "The system gave instant cashback on purchase but never took it back when the purchase was refunded."
      }
    ],

    csvData: `UserID,MerchantCategory,GrossPurchases,Refunds,CashbackGiven,CashbackClawedBack,NetCashbackRetained
USR-101,Airlines_Refundable,10000,10000,500,0,500
USR-102,Luxury_Electronics,25000,25000,1250,0,1250
USR-103,Supermarket_Groceries,450,0,22.5,0,22.5
USR-104,Hotel_Flexible,15000,15000,750,0,750
USR-105,Organic_Market,320,0,16.0,0,16.0`,

    columnDescriptions: {
      "UserID": "Cardholder account identifier",
      "MerchantCategory": "Classification of retail merchant",
      "GrossPurchases": "Total initial purchase authorization ($)",
      "Refunds": "Total returned / refunded transactions ($)",
      "CashbackGiven": "Instant rewards credited to cardholder ($)",
      "CashbackClawedBack": "Rewards deducted upon return ($)",
      "NetCashbackRetained": "Final reward profit kept by user ($)"
    },

    starterCode: `import pandas as pd

# Calculate profit from unreversed refunds
df['UnearnedCashback'] = df[df['Refunds'] > 0]['CashbackGiven']
print("=== REWARD DRAIN AUDIT ===")
print(df[['UserID', 'MerchantCategory', 'GrossPurchases', 'Refunds', 'CashbackGiven', 'CashbackClawedBack', 'NetCashbackRetained']])
print(f"Total Unclawed Cashback: \${df['UnearnedCashback'].sum():,.2f}")
`
  },

  // CASE #12: Cloud Database Latency Bottleneck
  {
    id: "det_cloud_database_latency_bottleneck",
    caseNumber: "CASE #12",
    title: "The Unindexed Database Meltdown",
    businessArea: "Cloud Infrastructure & Backend DevOps",
    difficulty: "Beginner",
    estimatedTime: "10–12 min",
    shortScenario: "App API latency escalated from 45ms to 3,800ms during normal traffic levels, resulting in timeout alerts. The infrastructure lead suspects a DDoS attack, but server CPU is 98% locked in database disk I/O.",
    objective: "Analyze query execution plans and slow query logs to discover why read queries are stalling the production cluster.",
    datasetName: "Database_Query_Performance_Telemetry.csv",
    skills: ["Query Execution Plan Analysis", "Index Utilization Check", "Resource Saturation Diagnosis", "Performance Troubleshooting"],

    manager: {
      name: "Marcus Vance",
      title: "Regional VP of Retail Operations",
      department: "Cloud Engineering & Platform Reliability",
      urgency: "Critical",
      requestMessage: "Our mobile app response times climbed from 45ms to almost 4 seconds. DevOps thinks we're under a DDoS attack, but traffic volume is completely flat. Figure out why the database is grinding to a halt.",
      reviewCommentary: "Exemplary performance diagnostics! You analyzed database EXPLAIN plans and identified that a newly added `ORDER BY created_at DESC` clause on an unindexed column forced a full table scan across 14 million rows for every single homepage request."
    },

    problemQuestions: [
      {
        id: "pq_db_1",
        text: "Why did API response latency spike to 3,800ms during normal traffic levels without any increase in incoming HTTP request volume?",
        isCorrect: true,
        feedback: "Correct. The mystery is why individual queries suddenly became 80x slower despite constant user traffic."
      },
      {
        id: "pq_db_1_alt",
        text: "Is latency caused by an external network DDoS attack or an unindexed sequential table scan inside the database?",
        isCorrect: true,
        feedback: "Great framing. Comparing network volume vs database execution mechanics will reveal the bottleneck."
      },
      {
        id: "pq_db_2",
        text: "Which cloud provider offers the cheapest cloud storage per gigabyte?",
        isCorrect: false,
        feedback: "Storage pricing is irrelevant to an active database query execution bottleneck."
      }
    ],

    observation: {
      prompt: "Which database performance metric reveals the root cause of the slowdown?",
      subtitle: "Review system resource utilization and query performance telemetry.",
      dataSummary: [
        { label: "Incoming Request Volume", current: "1,200 req/sec", previous: "1,180 req/sec", change: "+1.7% Flat Traffic" },
        { label: "P99 API Latency", current: "3,820 ms", previous: "45 ms", change: "+8,388% Spike", isAnomaly: true },
        { label: "Database Sequential Scans", current: "1,200 scans/sec", previous: "0 scans/sec", change: "Full Table Scan", isAnomaly: true },
        { label: "Database Buffer Cache Hit Ratio", current: "4.2%", previous: "99.8%", change: "-95.6% Trashing", isAnomaly: true }
      ],
      chartData: [
        { name: "Indexed Lookup", previous: 45, current: 2 },
        { name: "Unindexed CreatedAt Sort", previous: 45, current: 3820, isAnomaly: true }
      ],
      options: [
        { id: "SequentialScans", label: "Sequential Full Table Scans (Scanning 14.2M Rows per Query)", hint: "Every single homepage request was scanning 14.2 million rows from disk sequentially instead of using an index", isStrongLead: true },
        { id: "TrafficVolume", label: "Incoming Web Traffic Rate", hint: "Web traffic was steady at 1,200 requests/second (normal)", isStrongLead: false }
      ],
      leadFeedback: {
        SequentialScans: "Spot on! The database is performing 1,200 full sequential scans per second across 14.2 million records, thrashing disk I/O and locking CPU cores.",
        TrafficVolume: "Incoming traffic is completely normal (+1.7%). The system is slow because each individual query is doing massive unnecessary disk work."
      },
      trailFact: "A single query `SELECT * FROM notifications ORDER BY created_at DESC` was performing a 14.2 million row sequential disk scan on every homepage load."
    },

    investigationPaths: [
      {
        id: "explain_query_plan",
        title: "PostgreSQL EXPLAIN ANALYZE Query Plans",
        iconName: "FileText",
        description: "Inspect query execution trees and index scan nodes.",
        badge: "Critical Lead",
        metrics: [
          { label: "Query Execution Node", value: "Seq Scan on notifications", variance: "No Index Used", alert: true },
          { label: "Rows Filtered & Sorted", value: "14,200,000 rows", variance: "Full table read into RAM", alert: true },
          { label: "Query Duration", value: "3,790 ms per query", variance: "Previously 2 ms", alert: true }
        ],
        evidenceTable: {
          headers: ["Endpoint", "SQL Query", "Execution Plan Type", "Index Used", "Avg Duration"],
          rows: [
            ["GET /api/feed", "SELECT * FROM notifications WHERE user_id=$1 ORDER BY created_at DESC", "Seq Scan + External Sort", "NONE", "3,790 ms"],
            ["GET /api/user", "SELECT * FROM users WHERE id=$1", "Index Scan (PK)", "users_pkey", "1.2 ms"],
            ["GET /api/cart", "SELECT * FROM carts WHERE user_id=$1", "Index Scan", "idx_carts_user", "2.1 ms"]
          ]
        },
        evidenceSummary: "A new feature added `ORDER BY created_at DESC` to the notification feed endpoint. Because the composite index `(user_id, created_at DESC)` was missing, the database performed a full sequential scan of 14.2 million rows on every call.",
        reasoningPrompt: "Why did the notification feed query become so slow?",
        reasoningChoices: [
          { id: "missing_index", text: "The query lacked a composite index on (user_id, created_at), forcing a 14.2M row sequential table scan.", isKeyLead: true },
          { id: "ddos_attack", text: "Malicious hackers flooded the database with bot traffic.", isKeyLead: false }
        ],
        trailFact: "Adding `CREATE INDEX CONCURRENTLY idx_notif_user_created ON notifications(user_id, created_at DESC);` reduced query time from 3,790ms to 1.8ms."
      }
    ],

    hypotheses: [
      {
        id: "hyp_missing_composite_index",
        title: "Missing Database Composite Index on Filter & Sort Columns",
        description: "A recent migration added a sorted notification feed without creating an index on `(user_id, created_at DESC)`, forcing sequential full table scans.",
        plausibilityNote: "Matches the exact 14.2M row disk scan metric and explains the 3.8s latency.",
        testMethod: "Run `EXPLAIN (ANALYZE, BUFFERS)` on the slow SQL query and benchmark index creation in a staging replica.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Creating the composite index reduced query execution time from 3,790ms to 1.4ms."
        }
      }
    ],

    crossChecks: [
      {
        id: "cc_disk_io",
        title: "Database Server Disk I/O & IOPS Saturation",
        description: "Check storage volume read throughput and IOPS limits.",
        evidenceData: [
          { label: "Storage Disk Read Throughput", value: "850 MB/sec (Saturated)", status: "At 100% Hardware Limit" },
          { label: "Disk Queue Depth", value: "64 pending I/O ops", status: "Severe Bottleneck" }
        ],
        evidenceSummary: "Disk IOPS were maxed out reading 14 million rows from SSD for every incoming HTTP request.",
        reasoningPrompt: "What was saturating the database hardware?",
        trailFact: "Database disk throughput was saturated at 850 MB/sec trying to read 14 million table rows repeatedly."
      }
    ],

    availableEvidenceCards: [
      { id: "ev_seq_scan", title: "EXPLAIN plan showed full Sequential Scan across 14.2 million rows on GET /api/feed", category: "Query Plan", stat: "14.2M Row Scan", isSupporting: true },
      { id: "ev_missing_index", title: "Composite index on (user_id, created_at DESC) was completely missing from the schema", category: "Database Schema", stat: "Index Missing", isSupporting: true },
      { id: "ev_traffic_flat", title: "Incoming web request traffic was flat at 1,200 req/sec (proving this was not a DDoS)", category: "Traffic Telemetry", stat: "1,200 req/s (Normal)", isSupporting: true },
      { id: "ev_user_lookup_fast", title: "Single-record user lookups using primary key indexes continued to execute in 1.2ms", category: "Control Query", stat: "1.2ms (Healthy)", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "missing_composite_index_seq_scan",
        label: "Missing Composite Database Index (Sequential Table Scan Thrashing)",
        description: "A query introduced `ORDER BY created_at DESC` without an index on `(user_id, created_at)`, forcing the database to scan 14.2 million rows from disk for every user request.",
        isCorrect: true
      },
      {
        id: "distributed_ddos_attack",
        label: "Volumetric DDoS Attack Overwhelming Network",
        description: "An external botnet flooded the datacenter with fake web traffic.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_create_composite_index",
        label: "Create Composite Index Concurrently and Add Migration Linter Rule",
        description: "Execute `CREATE INDEX CONCURRENTLY idx_notifications_user_created ON notifications(user_id, created_at DESC);` and require automated EXPLAIN checks in CI/CD before shipping schema migrations.",
        isCorrect: true
      }
    ],

    correctCauseId: "missing_composite_index_seq_scan",

    explanation: {
      verdictTitle: "Unindexed Sort Query (14.2 Million Row Sequential Scan)",
      whyText: "The system latency was caused by a missing database index. Without an index, the database was forced to read all 14.2 million notification records from disk into memory for every single web page load.",
      problemRecap: "API latency jumped from 45ms to 3,800ms, causing widespread app timeouts despite normal traffic volume.",
      whatHappened: "A feature release queried user notifications sorted by timestamp. Because the database lacked a composite index on `(user_id, created_at)`, it executed a full sequential table scan. At 1,200 requests/sec, the disk I/O saturated immediately.",
      rootCause: "SQL query `WHERE user_id = $1 ORDER BY created_at DESC` lacked an index covering both the filter and sort keys.",
      businessAction: "1. Create index `idx_notifications_user_created` concurrently in production to restore 1.4ms latency immediately.\n2. Add pre-deployment SQL query linters that flag unindexed `ORDER BY` clauses on tables with >100,000 rows.\n3. Implement slow-query alerts paging on-call engineers when any query exceeds 250ms.",
      datasetInsight: "Reviewing EXPLAIN execution plans and disk scan rates proved that the issue was query plan mechanics rather than incoming network traffic volume."
    },

    hints: [
      {
        level: 1,
        title: "Check Query Execution Plans",
        text: "Look at the EXPLAIN plan for GET /api/feed. Is it using an Index Scan or a Sequential Scan?"
      },
      {
        level: 2,
        title: "Look at Table Size vs Scan Rows",
        text: "Why is the database reading 14.2 million rows from disk for a single user's notification feed?"
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "The query lacks a composite index on `(user_id, created_at DESC)`, forcing a 14.2M row full table scan on every request."
      }
    ],

    csvData: `Endpoint,QueryPlan,RowsScanned,DiskReadMB,LatencyMS,IndexUsed
GET /api/feed,Seq Scan on notifications,14200000,850.2,3790.0,NONE
GET /api/user,Index Scan on users_pkey,1,0.0,1.2,users_pkey
GET /api/cart,Index Scan on idx_cart_user,3,0.0,2.1,idx_cart_user
GET /api/search,Bitmap Index Scan,45,0.4,12.5,idx_prod_name`,

    columnDescriptions: {
      "Endpoint": "HTTP REST route receiving traffic",
      "QueryPlan": "Database optimizer execution strategy",
      "RowsScanned": "Number of table records examined per query",
      "DiskReadMB": "Volume of raw disk data transferred",
      "LatencyMS": "Average execution time in milliseconds",
      "IndexUsed": "Specific B-tree index utilized by engine"
    },

    starterCode: `import pandas as pd

# Compare latency and disk reads by endpoint
print("=== DATABASE QUERY PERFORMANCE BREAKDOWN ===")
print(df[['Endpoint', 'QueryPlan', 'RowsScanned', 'DiskReadMB', 'LatencyMS', 'IndexUsed']])
`
  }
];
