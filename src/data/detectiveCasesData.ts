import { DetectiveInvestigationCase } from "../types/detective";
import { BEGINNER_EXTRA_CASES } from "./detectiveExtraCases";

export const DETECTIVE_INVESTIGATION_CASES: DetectiveInvestigationCase[] = [
  {
    id: "det_missing_sales",
    caseNumber: "CASE #01",
    title: "Where Did the Sales Go?",
    businessArea: "Retail Operations & E-Commerce",
    difficulty: "Beginner",
    estimatedTime: "10–15 min",
    shortScenario: "South Region sales dropped 23% last month. Executive management wants to know whether this was a genuine customer demand collapse or a problem with sales data recording.",
    objective: "Find out why South Region sales dropped and support your conclusion with empirical evidence.",
    datasetName: "Retail_Regional_Sales_Q4.csv",
    skills: ["Data Exploration", "Data Quality Checking", "Attribution Analysis", "Root Cause Discovery", "Business Reasoning"],
    
    manager: {
      name: "Marcus Vance",
      title: "Regional VP of Retail Operations",
      department: "Retail Commercial Division",
      urgency: "High",
      requestMessage: "South region revenue has dropped by 23% this month. Find out what happened and identify the main cause.",
      reviewCommentary: "Outstanding investigation. You didn't stop at surface revenue numbers. You compared order volume with average order value, audited store-level POS firmware sync logs, and proved that goods were physically sold while transactions failed to commit to the database."
    },

    problemQuestions: [
      {
        id: "pq1",
        text: "Why did South Region revenue decline by 23% while all other regions grew?",
        isCorrect: true,
        feedback: "Correct. The core question is determining why South Region experienced a ₹20.4L revenue deficit."
      },
      {
        id: "pq1_alt",
        text: "Is the South Region deficit caused by true customer demand decline or an in-store POS transaction sync failure?",
        isCorrect: true,
        feedback: "Excellent analytical framing. Verifying whether goods physically moved versus what registered in central DB is the key diagnostic question."
      },
      {
        id: "pq2",
        text: "Which product category generated the highest profit margin across India?",
        isCorrect: false,
        feedback: "Profitability analysis is helpful, but the urgent problem is explaining the South Region's 23% sales drop."
      },
      {
        id: "pq3",
        text: "How many total POS terminals are installed nationwide?",
        isCorrect: false,
        feedback: "Terminal count is an operational metric, but not the business question executive management asked you to investigate."
      },
      {
        id: "pq4",
        text: "What is the average hourly wage of store cashiers across all branches?",
        isCorrect: false,
        feedback: "Cashier wages do not explain the sudden 23% regional revenue deficit."
      }
    ],

    // Stage 1: Observe / Explore
    observation: {
      prompt: "Which region exhibits the primary anomaly in sales performance?",
      subtitle: "Review monthly sales performance across all operating retail territories.",
      dataSummary: [
        { label: "North Region", current: "₹94.1L", previous: "₹90.3L", change: "+4.2% Normal" },
        { label: "West Region", current: "₹88.3L", previous: "₹86.5L", change: "+2.1% Normal" },
        { label: "East Region", current: "₹79.2L", previous: "₹77.8L", change: "+1.8% Normal" },
        { label: "South Region", current: "₹68.2L", previous: "₹88.6L", change: "-23.0% Deficit", isAnomaly: true }
      ],
      chartData: [
        { name: "North", previous: 90.3, current: 94.1 },
        { name: "West", previous: 86.5, current: 88.3 },
        { name: "East", previous: 77.8, current: 79.2 },
        { name: "South", previous: 88.6, current: 68.2, isAnomaly: true }
      ],
      options: [
        { id: "South", label: "South Region", hint: "Revenue dropped from ₹88.6L to ₹68.2L (-23.0%)", isStrongLead: true },
        { id: "North", label: "North Region", hint: "Revenue grew from ₹90.3L to ₹94.1L (+4.2%)", isStrongLead: false },
        { id: "West", label: "West Region", hint: "Revenue grew from ₹86.5L to ₹88.3L (+2.1%)", isStrongLead: false },
        { id: "East", label: "East Region", hint: "Revenue grew from ₹77.8L to ₹79.2L (+1.8%)", isStrongLead: false }
      ],
      leadFeedback: {
        South: "Good place to start. South shows a severe -23.0% deficit while all other regions grew between +1.8% and +4.2%. Let's investigate what happened inside South stores.",
        North: "North grew +4.2%, which is within normal healthy growth bounds. The major business issue is in the territory with a sharp drop.",
        West: "West is stable at +2.1% growth. Check the other regions to spot where revenue plunged.",
        East: "East is stable (+1.8%). A different region experienced a severe 23% plunge."
      },
      trailFact: "South Region sales dropped 23.0% (from ₹88.6L to ₹68.2L), creating an apparent ₹20.4L deficit."
    },

    // Stage 2: Investigate Angles
    investigationPaths: [
      {
        id: "missing_orders",
        title: "Missing Orders & POS Sync Queues",
        iconName: "FileWarning",
        description: "Inspect point-of-sale (POS) terminal sync logs and missing transaction counts.",
        badge: "Critical Lead",
        metrics: [
          { label: "South Missing Records", value: "1,240 orders", variance: "+588% vs baseline", alert: true },
          { label: "Estimated Unsynced Value", value: "₹16.8 Lakhs", variance: "Matches deficit", alert: true },
          { label: "Other Regions Missing", value: "42 orders avg", variance: "Normal baseline", alert: false }
        ],
        evidenceTable: {
          headers: ["Store Location", "Active POS Terminals", "Firmware Version", "Missing Orders", "Uncommitted Value"],
          rows: [
            ["Store S-102 (Bangalore Indiranagar)", "12 Terminals", "v2.4.1 (Patched Oct 14)", "610 records", "₹8.2 Lakhs"],
            ["Store S-105 (Chennai Anna Nagar)", "10 Terminals", "v2.4.1 (Patched Oct 16)", "420 records", "₹5.8 Lakhs"],
            ["Store S-108 (Kochi Marine Drive)", "8 Terminals", "v2.4.1 (Patched Oct 18)", "210 records", "₹2.8 Lakhs"],
            ["Store S-101 (Hyderabad Jubilee Hills)", "14 Terminals", "v2.2.0 (Legacy Cloud)", "0 records", "₹0.0 Lakhs"]
          ]
        },
        evidenceSummary: "South Region missing orders jumped from a historical baseline of 180 to 1,240 records immediately after the deployment of POS firmware v2.4.1. Store S-101, which remained on legacy firmware, had zero missing records.",
        reasoningPrompt: "What does the missing order evidence tell you?",
        reasoningChoices: [
          { id: "r1", text: "The 1,240 missing order records represent ~₹16.8L of unrecorded revenue, closely explaining the 23% drop.", isKeyLead: true },
          { id: "r2", text: "Missing orders are normal batch delays and have no connection to the revenue drop." },
          { id: "r3", text: "Store cashiers stopped taking customer orders completely." }
        ],
        trailFact: "Missing order records in South stores surged from 180 to 1,240 following POS firmware v2.4.1 deployment, holding ₹16.8L in uncommitted revenue."
      },
      {
        id: "product_sales",
        title: "Product Category Sales vs Physical Inventory",
        iconName: "ShoppingBag",
        description: "Analyze sales breakdown across Electronics, Apparel, and Home Goods categories.",
        metrics: [
          { label: "Electronics Reported", value: "₹38.2L (-31%)", variance: "High drop", alert: true },
          { label: "Apparel Reported", value: "₹18.4L (-14%)", variance: "Moderate drop", alert: true },
          { label: "Home Goods Reported", value: "₹11.6L (-8%)", variance: "Slight drop", alert: false }
        ],
        evidenceTable: {
          headers: ["Category", "Reported Revenue", "Previous Month", "Physical Inventory Depletion"],
          rows: [
            ["Consumer Electronics", "₹38.2 Lakhs", "₹55.4 Lakhs", "98.2% of normal pace"],
            ["Apparel & Footwear", "₹18.4 Lakhs", "₹21.4 Lakhs", "99.1% of normal pace"],
            ["Home & Kitchen", "₹11.6 Lakhs", "₹11.8 Lakhs", "100.4% of normal pace"]
          ]
        },
        evidenceSummary: "While reported electronics sales dropped 31%, warehouse inventory logs show high-value items were physically sold and scanned out at near-normal rates (98.2%).",
        reasoningPrompt: "What do you notice when comparing reported sales with physical inventory depletion?",
        reasoningChoices: [
          { id: "p1", text: "Goods were physically purchased and left warehouse shelves, but sales transactions were not logged in the database.", isKeyLead: true },
          { id: "p2", text: "Customers suddenly stopped buying consumer electronics." },
          { id: "p3", text: "Warehouse staff stole ₹20 Lakhs of electronics." }
        ],
        trailFact: "Physical inventory depletion ran at 98.2% of normal pace, confirming consumer purchases occurred despite reported revenue drops."
      },
      {
        id: "customer_footfall",
        title: "Customer Footfall & Store Traffic",
        iconName: "Users",
        description: "Review infrared door counters and shopper foot traffic logs across South stores.",
        metrics: [
          { label: "Total Foot Traffic", value: "142,800 visitors", variance: "-1.4% vs last month", alert: false },
          { label: "Conversion Rate (Logged)", value: "11.2%", variance: "Down from 14.8%", alert: true }
        ],
        evidenceTable: {
          headers: ["Store", "Monthly Footfall", "Historical Conversion", "Reported Conversion"],
          rows: [
            ["Bangalore Indiranagar", "48,200 visitors", "15.2%", "10.4%"],
            ["Chennai Anna Nagar", "42,100 visitors", "14.6%", "11.1%"],
            ["Kochi Marine Drive", "24,500 visitors", "14.1%", "10.8%"],
            ["Hyderabad Jubilee Hills", "28,000 visitors", "15.0%", "14.9% (Normal)"]
          ]
        },
        evidenceSummary: "Customer store visits remained steady (-1.4%), but stores with the firmware update showed artificially depressed conversion rates because their transactions weren't logged.",
        reasoningPrompt: "What does steady footfall with dropping logged conversions indicate?",
        reasoningChoices: [
          { id: "f1", text: "Customers were still shopping and checking out, but transaction receipts were not recorded in central reporting.", isKeyLead: true },
          { id: "f2", text: "Shoppers were just browsing and walking out without buying." }
        ],
        trailFact: "Customer footfall was essentially unchanged (-1.4%), ruling out a collapse in physical customer demand."
      },
      {
        id: "discount_anomalies",
        title: "Discounts & Pricing Overrides",
        iconName: "Percent",
        description: "Examine promotional discounts applied at cash registers.",
        metrics: [
          { label: "Avg Discount Applied", value: "12.4%", variance: "Normal (12.1% prev)", alert: false },
          { label: "Manual Overrides", value: "48 total", variance: "Low / Normal", alert: false }
        ],
        evidenceTable: {
          headers: ["Region", "Average Discount Rate", "Promotional Campaigns Active", "Discount Variance"],
          rows: [
            ["North Region", "12.2%", "Fall Clearance", "+0.1%"],
            ["West Region", "12.5%", "Fall Clearance", "+0.4%"],
            ["East Region", "11.9%", "Fall Clearance", "-0.2%"],
            ["South Region", "12.4%", "Fall Clearance", "+0.3%"]
          ]
        },
        evidenceSummary: "Promotional discount rates in the South region were completely consistent with national averages (12.4% vs 12.2% national).",
        reasoningPrompt: "Are pricing discounts responsible for the sales decline?",
        reasoningChoices: [
          { id: "d1", text: "No, discount rates are completely normal and cannot explain a 23% revenue drop.", isKeyLead: true },
          { id: "d2", text: "Yes, heavy discounts reduced total revenue." }
        ],
        trailFact: "Discount rates were stable at 12.4%, confirming pricing promotions were not the cause of the deficit."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "pos_firmware_drop",
        title: "POS Firmware v2.4.1 Sync Failure",
        description: "A bug in the newly deployed POS firmware caused 1,240 completed sales transactions to fail central database synchronization, artificially depressing reported revenue by ~₹16.8L.",
        plausibilityNote: "Strongly supported by 1,240 missing records, physical inventory depletion match, and store firmware correlation.",
        testMethod: "Audit POS terminal firmware version against unsynced transaction queues across all stores.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Stores running firmware v2.4.1 accumulated 1,240 unsynced records worth ₹16.8L, while Store S-101 on v2.2.0 had 0 errors. Physical goods were sold at normal pace.",
          unlockedEvidence: "ev_pos_firmware"
        }
      },
      {
        id: "demand_collapse",
        title: "Organic Regional Demand Collapse",
        description: "Consumers in the South Region drastically reduced their purchasing activity across retail categories due to external market conditions.",
        plausibilityNote: "Contradicted by steady foot traffic (-1.4%) and normal physical inventory depletion (98.2%).",
        testMethod: "Compare infrared customer footfall counters and physical warehouse inventory drawdown rates.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! Foot traffic was at 98.6% of baseline and physical warehouse inventory was depleted at 98.2% of normal rate. Customers were buying; the database failed to log the sales."
        }
      },
      {
        id: "unauthorized_discounts",
        title: "Rogue Cashier Discount Abuse",
        description: "Store cashiers applied massive unapproved discounts at checkout, eroding gross revenue.",
        plausibilityNote: "Contradicted by discount audit showing average discount rate at 12.4% (completely normal).",
        testMethod: "Audit POS override logs and average discount percentage per transaction.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! The average discount rate in the South region was 12.4%, matching the national average of 12.2%."
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "inventory_depletion",
        title: "Cross-Check: Physical Inventory Depletion Rate",
        description: "Compare physical barcode scans of items leaving warehouse loading docks against registered sales receipts.",
        evidenceData: [
          { label: "Bangalore Physical Shipments", value: "₹42.1L goods scanned out", status: "Depleted Normally" },
          { label: "Bangalore Reported Sales", value: "₹33.9L recorded in DB", status: "₹8.2L Gap" },
          { label: "Chennai Physical Shipments", value: "₹31.4L goods scanned out", status: "Depleted Normally" },
          { label: "Chennai Reported Sales", value: "₹25.6L recorded in DB", status: "₹5.8L Gap" }
        ],
        evidenceSummary: "Physical inventory scans confirm merchandise was handed over to customers, leaving warehouse loading docks at normal rates, but failed to log in central accounting.",
        reasoningPrompt: "What does the physical inventory gap prove?",
        trailFact: "Physical inventory scans verified ₹14.0L of merchandise left stores without corresponding database sales entries."
      },
      {
        id: "kafka_pipeline_logs",
        title: "Cross-Check: Kafka Stream Message Drop Logs",
        description: "Inspect API gateway and Kafka ingestion topic failure logs for South store IPs.",
        evidenceData: [
          { label: "Kafka Topic", value: "pos-transactions-prod", status: "Active" },
          { label: "HTTP 422 Unprocessable Entity", value: "1,240 payloads rejected", status: "Payload Schema Mismatch" },
          { label: "Schema Error", value: "Missing 'terminal_session_hash' in v2.4.1", status: "Root Ingestion Bug" }
        ],
        evidenceSummary: "Kafka ingestion logs reveal that POS firmware v2.4.1 dropped the `terminal_session_hash` header, causing the backend API gateway to reject 1,240 valid transactions with HTTP 422.",
        reasoningPrompt: "Why did central servers reject the transactions?",
        trailFact: "Backend gateway rejected 1,240 valid transaction payloads with HTTP 422 due to a schema mismatch in POS firmware v2.4.1."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_pos_firmware", title: "1,240 transactions (~₹16.8L) were rejected by backend API due to POS firmware v2.4.1 schema bug", category: "Data Ingestion", stat: "1,240 Unsynced Orders", isSupporting: true },
      { id: "ev_inventory_drawdown", title: "Physical inventory depletion ran at 98.2% of normal pace across South retail hubs", category: "Physical Verification", stat: "98.2% Depletion", isSupporting: true },
      { id: "ev_footfall_stable", title: "Infrared footfall counters showed foot traffic was virtually unchanged (-1.4%)", category: "Customer Telemetry", stat: "142.8k Visitors", isSupporting: true },
      { id: "ev_discounts_normal", title: "Promotional discount rates remained stable at 12.4% (matching national baseline)", category: "Pricing Audit", stat: "12.4% Avg Discount", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "pos_firmware_drop",
        label: "POS Firmware Synchronization & Schema Mismatch Failure",
        description: "POS firmware update v2.4.1 contained a payload schema bug that caused 1,240 transactions (~₹16.8L) to fail central database ingestion, creating a phantom revenue drop.",
        isCorrect: true
      },
      {
        id: "demand_collapse",
        label: "Regional Consumer Demand Collapse",
        description: "Customers in South India stopped purchasing goods due to regional economic downturn.",
        isCorrect: false
      },
      {
        id: "warehouse_theft",
        label: "Organized Retail Theft & Inventory Shrinkage",
        description: "Store employees or organized rings stole inventory without ringing up sales.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_rollback_backfill",
        label: "Roll Back POS Firmware & Trigger Replay Ingestion Queue",
        description: "Roll back affected South terminals to firmware v2.2.0, execute the queued retry script to ingest the 1,240 cached transactions (recovering ₹16.8L), and deploy an automated schema validation test.",
        isCorrect: true
      },
      {
        id: "act_marketing_discounts",
        label: "Launch Emergency 30% Price Discount Campaign in South Region",
        description: "Slash retail prices in Bangalore, Chennai, and Kochi to stimulate lagging customer demand.",
        isCorrect: false
      },
      {
        id: "act_fire_cashiers",
        label: "Replace Store Management & Cashiers for Underperformance",
        description: "Discipline store staff for failing to meet regional sales quotas.",
        isCorrect: false
      }
    ],

    correctCauseId: "pos_firmware_drop",
    
    explanation: {
      verdictTitle: "POS Firmware Synchronization & Schema Mismatch Failure (Data Engineering Defect)",
      whyText: "The reported 23% revenue drop was an ingestion failure caused by a buggy POS firmware update, not a decline in customer purchases.",
      problemRecap: "South Region reported ₹68.2L in monthly sales versus an expected ₹88.6L (-23%), triggering an executive emergency.",
      whatHappened: "Between Oct 14–18, stores S-102, S-105, and S-108 received POS firmware v2.4.1. The update omitted a mandatory session hash header, causing central Kafka ingestion servers to reject 1,240 transaction payloads.",
      rootCause: "The transactions occurred successfully in-store and goods left shelves, but sales records were cached locally on terminal disks rather than written to the central reporting database.",
      businessAction: "1. Roll back POS firmware to v2.2.0 across all South stores immediately.\n2. Trigger a batch re-ingestion script on local terminal SQLite queues to ingest all 1,240 cached orders, recovering ₹16.8L in revenue.\n3. Add an automated Dead Letter Queue (DLQ) alert when Kafka rejects >10 transaction payloads in an hour.",
      datasetInsight: "Always triangulate financial metrics against physical ground-truth indicators (like inventory depletion or footfall) before assuming customer behavior changed."
    },

    hints: [
      {
        level: 1,
        title: "Directional Guidance",
        text: "Compare physical inventory depletion rates against reported sales revenue. Are goods actually leaving shelves?"
      },
      {
        level: 2,
        title: "Investigative Probe",
        text: "Look at the POS terminal firmware versions across stores. Why is Store S-101 the only one without missing records?"
      },
      {
        level: 3,
        title: "Root Cause Reveal",
        text: "POS firmware v2.4.1 failed to commit 1,240 order records (~₹16.8L) to the central database, explaining the ₹20.4L deficit."
      }
    ],

    csvData: `Region,Store,POS_Firmware,Category,Reported_Sales_INR,Physical_Depletion_INR,Units_Sold,Missing_Records,Footfall,Avg_Discount
South,Store S-102 (Bangalore),v2.4.1,Electronics,3390000,4210000,1420,610,48200,0.124
South,Store S-105 (Chennai),v2.4.1,Electronics,2560000,3140000,1050,420,42100,0.125
South,Store S-108 (Kochi),v2.4.1,Electronics,870000,1150000,340,210,24500,0.121
South,Store S-101 (Hyderabad),v2.2.0,Electronics,4210000,4210000,1890,0,28000,0.122
North,Store N-201 (Delhi),v2.2.0,Electronics,5120000,5120000,2100,12,52000,0.123
West,Store W-301 (Mumbai),v2.2.0,Electronics,4890000,4890000,1950,15,49000,0.126
East,Store E-401 (Kolkata),v2.2.0,Electronics,3910000,3910000,1620,15,38000,0.119`,
    
    columnDescriptions: {
      "Region": "Operating sales territory",
      "Store": "Retail outlet location identifier",
      "POS_Firmware": "Software version installed on cash register terminals",
      "Category": "Merchandise category",
      "Reported_Sales_INR": "Total sales revenue recorded in central database (INR)",
      "Physical_Depletion_INR": "Monetary value of inventory physically scanned out of warehouse/shelves",
      "Units_Sold": "Logged count of sold units in central DB",
      "Missing_Records": "Count of transactions trapped in local terminal sync queue",
      "Footfall": "Infrared customer doorway visitor counter",
      "Avg_Discount": "Average promotional discount rate applied at checkout"
    },

    starterCode: `import pandas as pd
import numpy as np

# 1. Calculate sales discrepancy between physical shipments and reported database sales
df['Revenue_Gap'] = df['Physical_Depletion_INR'] - df['Reported_Sales_INR']
print("=== REGIONAL REVENUE DISCREPANCY ===")
print(df.groupby('Region')[['Reported_Sales_INR', 'Physical_Depletion_INR', 'Revenue_Gap', 'Missing_Records']].sum())

# 2. Check correlation between POS Firmware and Missing Records
print("\n=== FIRMWARE VS MISSING TRANSACTION QUEUE ===")
print(df.groupby('POS_Firmware')[['Missing_Records', 'Revenue_Gap']].sum())
`
  },

  {
    id: "det_ad_spend_collapse",
    caseNumber: "CASE #02",
    title: "The Cyber Week ROAS Collapse",
    businessArea: "Growth & Digital Marketing",
    difficulty: "Intermediate",
    estimatedTime: "12–15 min",
    shortScenario: "Paid marketing Return on Ad Spend (ROAS) crashed from 4.2x to 1.1x during Cyber Week. Did ad creatives fatigue, or did digital attribution tracking break?",
    objective: "Determine what caused the 73.8% plunge in paid marketing ROAS during the largest sales week of the year.",
    datasetName: "CyberWeek_Attribution_Log.csv",
    skills: ["Attribution Modeling", "UTM Tracking Audit", "Funnel Forensics", "Data Reconciliation"],

    manager: {
      name: "Elena Rostova",
      title: "Chief Marketing Officer",
      department: "Growth & Performance Marketing",
      urgency: "Critical",
      requestMessage: "Blended paid ROAS plunged from 4.2x to 1.1x during Cyber Week.\nFind out what happened and identify the main cause.",
      reviewCommentary: "Superb forensic work. You realized that gross website revenue was actually up +28%, and proved that an updated mobile checkout redirect was stripping UTM campaign parameters and misclassifying paid purchases as Direct traffic."
    },

    problemQuestions: [
      {
        id: "pq_roas_1",
        text: "Why did reported Paid ROAS crash to 1.12x while Direct / Unattributed revenue surged by +322%?",
        isCorrect: true,
        feedback: "Correct. The anomaly is the sharp drop in Paid ROAS alongside a simultaneous +322% surge in Direct revenue."
      },
      {
        id: "pq_roas_1_alt",
        text: "Did ad creatives actually lose efficacy, or did digital attribution tokens fail to persist through checkout?",
        isCorrect: true,
        feedback: "Spot-on! Distinguishing between ad fatigue versus tracking token drops is the core forensic objective."
      },
      {
        id: "pq_roas_2",
        text: "Which digital advertising platform has the lowest Cost Per Click (CPC)?",
        isCorrect: false,
        feedback: "CPC metrics are useful for bidding, but not the primary cause of the reported ROAS collapse."
      },
      {
        id: "pq_roas_3",
        text: "How much did Google Search ad spend increase during November?",
        isCorrect: false,
        feedback: "Ad spend was held on budget at $180k; the issue is explaining the reported revenue allocation."
      },
      {
        id: "pq_roas_4",
        text: "What is the typography font used on the Cyber Week landing banner?",
        isCorrect: false,
        feedback: "Styling and font choices do not explain the attribution channel discrepancy."
      }
    ],

    // Stage 1: Observe
    observation: {
      prompt: "What is the primary anomaly observed in the marketing dashboard?",
      subtitle: "Examine campaign ROAS, spend, and reported revenue channels during Cyber Week.",
      dataSummary: [
        { label: "Paid Ad Spend", current: "$180,000", previous: "$175,000", change: "+2.8% On Budget" },
        { label: "Reported Paid Revenue", current: "$201,600", previous: "$749,000", change: "-73.1% Crash", isAnomaly: true },
        { label: "Blended Paid ROAS", current: "1.12x", previous: "4.28x", change: "-73.8% Collapse", isAnomaly: true },
        { label: "Direct / Organic Revenue", current: "$612,000", previous: "$145,000", change: "+322% Surge", isAnomaly: true }
      ],
      chartData: [
        { name: "Week 1", previous: 4.2, current: 4.2 },
        { name: "Week 2", previous: 4.3, current: 4.3 },
        { name: "Week 3", previous: 4.1, current: 4.1 },
        { name: "Cyber Week", previous: 4.28, current: 1.12, isAnomaly: true }
      ],
      options: [
        { id: "roas_drop", label: "Paid ROAS crashed while Direct Traffic revenue surged mysteriously (+322%)", hint: "Paid dropped to 1.12x, but Direct revenue spiked", isStrongLead: true },
        { id: "ad_spend_cut", label: "Marketing ad spend was reduced", hint: "Spend was actually $180k (on budget)", isStrongLead: false },
        { id: "website_down", label: "The entire e-commerce website had zero transactions", hint: "Total revenue actually grew +28% YoY", isStrongLead: false }
      ],
      leadFeedback: {
        roas_drop: "Spot on! Paid ROAS collapsed to 1.12x, but total store revenue grew +28% and unattributed 'Direct / None' revenue surged by +322%. Let's investigate why traffic was classified as Direct.",
        ad_spend_cut: "Marketing actually deployed the full $180k budget. Check the relationship between Paid revenue and Direct revenue.",
        website_down: "Gross revenue was at an all-time high (+28% YoY). The problem is where the revenue was attributed."
      },
      trailFact: "Paid ROAS plunged from 4.28x to 1.12x, while unattributed 'Direct' revenue surged by +322% ($612k vs $145k)."
    },

    // Stage 2: Investigate
    investigationPaths: [
      {
        id: "utm_parameter_stripping",
        title: "UTM Parameter Stripping on Mobile Checkout Redirect",
        iconName: "Link",
        description: "Analyze HTTP referrer headers and query strings across desktop and mobile checkout flows.",
        badge: "Critical Lead",
        metrics: [
          { label: "Mobile Checkout UTM Loss", value: "94.2% of sessions", variance: "+92% vs desktop", alert: true },
          { label: "Desktop UTM Preservation", value: "98.1% intact", variance: "Normal", alert: false },
          { label: "Lost Attribution Value", value: "$546,000", variance: "Matches Direct Surge", alert: true }
        ],
        evidenceTable: {
          headers: ["Device Platform", "Checkout Flow Version", "UTM Preserved Rate", "Attributed Channel", "Recorded Revenue"],
          rows: [
            ["Mobile (iOS Safari)", "v3.2 Apple Pay Fast-Checkout", "4.1% (95.9% stripped)", "Direct / (None)", "$320,000"],
            ["Mobile (Android Chrome)", "v3.2 Google Pay Fast-Checkout", "6.8% (93.2% stripped)", "Direct / (None)", "$226,000"],
            ["Desktop (Chrome/Safari)", "v2.8 Standard Checkout", "98.4% preserved", "Paid Search & Social", "$201,600"]
          ]
        },
        evidenceSummary: "The newly deployed mobile fast-checkout flow (v3.2) executed a 302 HTTP redirect from `checkout.site.com` to `pay.site.com` that stripped all `utm_source`, `utm_campaign`, and `gclid` query parameters. Every mobile purchase from paid ads was recorded as 'Direct'.",
        reasoningPrompt: "Why did mobile paid ad conversions register as Direct revenue?",
        reasoningChoices: [
          { id: "u1", text: "The 302 redirect in checkout flow v3.2 stripped UTM parameters and gclid tokens, turning mobile ad revenue into 'Direct' revenue.", isKeyLead: true },
          { id: "u2", text: "Mobile shoppers memorized the website URL and typed it directly into their browser." }
        ],
        trailFact: "Checkout flow v3.2 stripped UTM parameters during mobile 302 redirects, misattributing $546,000 of paid ad sales to Direct traffic."
      },
      {
        id: "ad_creative_fatigue",
        title: "Ad Creative Click-Through & Engagement Rates",
        iconName: "Sparkles",
        description: "Review ad impression counts, CTRs, and conversion rates across Meta and Google campaigns.",
        metrics: [
          { label: "Average Click-Through Rate (CTR)", value: "3.42%", variance: "+0.3% vs benchmark", alert: false },
          { label: "Cost Per Click (CPC)", value: "$1.24", variance: "-4% vs last year", alert: false }
        ],
        evidenceTable: {
          headers: ["Campaign Name", "Impressions", "Clicks", "CTR", "Ad Spend"],
          rows: [
            ["Cyber_Week_Flagship_Search", "1,840,000", "78,200", "4.25%", "$95,000"],
            ["Cyber_Week_Meta_Retargeting", "2,410,000", "58,400", "2.42%", "$55,000"],
            ["Cyber_Week_TikTok_TopView", "1,120,000", "39,200", "3.50%", "$30,000"]
          ]
        },
        evidenceSummary: "Ad engagement metrics were exceptionally healthy (CTR: 3.42%, CPC: $1.24). Shoppers were clicking ads and entering the store at record volumes.",
        reasoningPrompt: "Did ad creative fatigue cause the ROAS plunge?",
        reasoningChoices: [
          { id: "a1", text: "No, CTR and click volumes were higher than ever; traffic was actively entering the store from ads.", isKeyLead: true },
          { id: "a2", text: "Yes, customers hated the ad creative and refused to buy." }
        ],
        trailFact: "Ad CTR (3.42%) and CPC ($1.24) were healthy and strong, ruling out ad creative fatigue."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "utm_redirect_stripping",
        title: "Mobile Fast-Checkout 302 Redirect UTM Stripping",
        description: "A 302 redirect in checkout flow v3.2 stripped UTM parameters and gclid cookies on mobile devices, misattributing $546k in paid sales to Direct traffic.",
        plausibilityNote: "Matches the $546k Direct traffic surge, 94.2% mobile UTM loss rate, and +28% total revenue growth.",
        testMethod: "Audit HTTP headers and query strings across desktop and mobile checkout flows.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Mobile 302 redirects stripped query strings on 94.2% of sessions. Re-attributing Direct revenue restores Paid ROAS from 1.12x to 4.15x.",
          unlockedEvidence: "ev_utm_stripping"
        }
      },
      {
        id: "ad_creative_collapse",
        title: "Creative Fatigue & Ad Burnout",
        description: "Customer interest in Cyber Week advertising dropped, causing ad spend to be wasted.",
        plausibilityNote: "Contradicted by high CTR (3.42%) and record overall website sales.",
        testMethod: "Analyze ad engagement, impression click-through rates, and traffic volume.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! Ad CTR was at 3.42% (+0.3% YoY) and CPC was $1.24. Shoppers were actively clicking ads."
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "recalculated_roas",
        title: "Cross-Check: Re-Attributed Cyber Week ROAS Calculation",
        description: "Re-attribute the $546k in Direct mobile purchases using first-touch session cookies.",
        evidenceData: [
          { label: "Reported Paid Revenue", value: "$201,600", status: "Unadjusted" },
          { label: "Restored Mobile Paid Revenue", value: "$546,000", status: "Re-Attributed" },
          { label: "True Total Paid Revenue", value: "$747,600", status: "Accurate Baseline" },
          { label: "Corrected Blended Paid ROAS", value: "4.15x", status: "Target Met" }
        ],
        evidenceSummary: "Re-attributing the stripped mobile transactions restores Paid ROAS from 1.12x to 4.15x, confirming the campaign met all quarterly performance targets.",
        reasoningPrompt: "What was the true campaign ROAS when properly attributed?",
        trailFact: "True Cyber Week paid ROAS was 4.15x (exceeding targets), but was obscured by attribution loss on mobile redirects."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_utm_stripping", title: "Mobile fast-checkout v3.2 stripped UTM query parameters on 94.2% of mobile sessions during 302 redirect", category: "Attribution Forensics", stat: "94.2% Mobile Loss", isSupporting: true },
      { id: "ev_direct_surge", title: "Unattributed 'Direct / None' revenue surged +322% ($612k vs $145k) precisely during the checkout v3.2 rollout", category: "Channel Telemetry", stat: "+322% Direct Surge", isSupporting: true },
      { id: "ev_overall_revenue_up", title: "Total storewide gross revenue grew +28% YoY, confirming overall sales were at an all-time high", category: "Financial Reconciliation", stat: "+28% YoY Growth", isSupporting: true },
      { id: "ev_ctr_high", title: "Paid ad Click-Through Rate was 3.42% (exceeding historical holiday benchmarks)", category: "Ad Engagement", stat: "3.42% CTR", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "utm_redirect_stripping",
        label: "Mobile Checkout 302 Redirect UTM Parameter Stripping",
        description: "A 302 HTTP redirect in mobile fast-checkout v3.2 stripped all UTM parameters and click IDs, misclassifying $546k of paid ad purchases as Direct traffic.",
        isCorrect: true
      },
      {
        id: "ad_fatigue",
        label: "Severe Ad Creative Fatigue & Ad Wastage",
        description: "Paid advertising stopped working because customers ignored holiday ads.",
        isCorrect: false
      },
      {
        id: "bot_click_fraud",
        label: "Mass Bot Traffic Click Fraud",
        description: "Ad networks charged $180k for fake non-converting web crawlers.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_fix_redirect_cookie",
        label: "Preserve Query Parameters on 302 Redirect & Implement First-Party Cookie Capture",
        description: "Patch the mobile checkout redirect to forward query parameters, store UTM values in first-party localStorage session cookies, and re-run attribution models for Cyber Week reporting.",
        isCorrect: true
      },
      {
        id: "act_pause_paid_ads",
        label: "Pause All Paid Search & Social Ad Campaigns",
        description: "Halt paid advertising until creative agencies produce new video ads.",
        isCorrect: false
      }
    ],

    correctCauseId: "utm_redirect_stripping",

    explanation: {
      verdictTitle: "Mobile Checkout 302 Redirect UTM Stripping (Attribution Architecture Bug)",
      whyText: "The paid marketing campaign did not fail; rather, an engineering flaw in the mobile checkout redirect stripped attribution parameters, categorizing paid customers as 'Direct' traffic.",
      problemRecap: "Reported Paid ROAS plummeted to 1.12x during Cyber Week despite spending $180,000 on high-converting ads.",
      whatHappened: "On Monday of Cyber Week, product engineering deployed mobile fast-checkout v3.2. When users clicked 'Pay with Apple Pay' or 'Google Pay', a 302 redirect forwarded them to `pay.site.com` without preserving URL query strings or forwarding `gclid`/`fbclid` tokens.",
      rootCause: "Analytics tracking scripts at checkout saw an empty HTTP referrer and no query parameters, classifying $546k of paid ad revenue as 'Direct / None'.",
      businessAction: "1. Update redirect logic in `checkout_router.ts` to preserve `window.location.search`.\n2. Store campaign parameters in client-side first-party cookies upon initial landing so checkout scripts always retain source attribution.\n3. Present the corrected 4.15x ROAS recalculation to executive leadership.",
      datasetInsight: "Whenever a single marketing channel collapses while 'Direct' or 'Organic' traffic explodes by the exact same dollar volume, suspect an attribution tracking break before questioning marketing performance."
    },

    hints: [
      {
        level: 1,
        title: "Channel Comparison",
        text: "Compare Paid revenue against Direct revenue. Notice anything unusual about their inverse relationship?"
      },
      {
        level: 2,
        title: "Device Breakdown",
        text: "Examine UTM parameter preservation rates on Desktop versus Mobile devices."
      },
      {
        level: 3,
        title: "Technical Mechanism",
        text: "Mobile checkout v3.2 executed a 302 redirect that stripped UTM parameters, turning $546k of paid sales into Direct revenue."
      }
    ],

    csvData: `SessionID,Device,CheckoutVersion,TrafficSource,ReportedChannel,TrueOrigin,RevenueUSD,UTMPreserved
S-1001,Mobile-iOS,v3.2-FastPay,Google_Search_Paid,Direct,Google_Search_Paid,145.00,FALSE
S-1002,Mobile-iOS,v3.2-FastPay,Meta_Instagram_Paid,Direct,Meta_Instagram_Paid,89.50,FALSE
S-1003,Desktop-Chrome,v2.8-Standard,Google_Search_Paid,Google_Search_Paid,Google_Search_Paid,210.00,TRUE
S-1004,Mobile-Android,v3.2-FastPay,Meta_Facebook_Paid,Direct,Meta_Facebook_Paid,175.00,FALSE
S-1005,Desktop-Safari,v2.8-Standard,Meta_Instagram_Paid,Meta_Instagram_Paid,Meta_Instagram_Paid,120.00,TRUE`,

    columnDescriptions: {
      "SessionID": "Unique customer checkout session identifier",
      "Device": "Operating platform and browser",
      "CheckoutVersion": "Software version of the checkout funnel",
      "TrafficSource": "Real origin channel where the customer clicked",
      "ReportedChannel": "Channel logged in central analytics database",
      "TrueOrigin": "Ground-truth source verified via first-touch logs",
      "RevenueUSD": "Transaction monetary value in USD",
      "UTMPreserved": "Boolean flag indicating whether UTM tracking tokens survived the redirect"
    },

    starterCode: `import pandas as pd

# 1. Compare True Origin vs Reported Channel revenue
print("=== REPORTED VS TRUE REVENUE BY SOURCE ===")
print(df.groupby(['TrueOrigin', 'ReportedChannel'])['RevenueUSD'].sum())

# 2. Check UTM preservation by Checkout Version
print("\n=== UTM PRESERVATION BY CHECKOUT VERSION ===")
print(df.groupby('CheckoutVersion')['UTMPreserved'].value_counts(normalize=True))
`
  },

  {
    id: "det_churn_spike",
    caseNumber: "CASE #03",
    title: "The Ghost Subscribers Mystery",
    businessArea: "SaaS & Subscription Analytics",
    difficulty: "Intermediate",
    estimatedTime: "10–14 min",
    shortScenario: "Monthly recurring subscription churn jumped from 2.1% to 8.4% last month. Executive leadership wants to know why subscribers are suddenly leaving.",
    objective: "Investigate why user churn spiked 400% and determine the root operational mechanism.",
    datasetName: "SaaS_Monthly_Churn_Log.csv",
    skills: ["Cohort Analysis", "Payment Gateway Forensics", "Involuntary Churn Auditing", "Retention Modeling"],

    manager: {
      name: "Sophia Lin",
      title: "VP of Customer Success",
      department: "Customer Retention & Subscriptions",
      urgency: "Critical",
      requestMessage: "Monthly subscription churn jumped from 2.1% to 8.4% last month.\nFind out what happened and identify the main cause.",
      reviewCommentary: "Outstanding analytical breakdown. You distinguished between voluntary cancellations and involuntary payment failures, identifying that 82% of the churn was caused by an expired Stripe 3D-Secure webhook configuration."
    },

    problemQuestions: [
      {
        id: "pq_churn_1",
        text: "Why did monthly subscription churn jump from 2.1% to 8.4%, and what is the underlying failure type?",
        isCorrect: true,
        feedback: "Correct. The goal is to determine why cancellations jumped and whether the churn was voluntary or involuntary."
      },
      {
        id: "pq_churn_1_alt",
        text: "Did subscribers actively cancel due to product dissatisfaction or did automated payment renewals fail silently?",
        isCorrect: true,
        feedback: "Excellent forensic framing! Separating user-initiated cancellation from involuntary billing failures is key."
      },
      {
        id: "pq_churn_2",
        text: "Which customer tier pays the highest monthly subscription fee?",
        isCorrect: false,
        feedback: "Tier pricing is static context, but does not explain the sudden 4x spike in churn."
      },
      {
        id: "pq_churn_3",
        text: "What is the average response time of the customer support ticketing queue?",
        isCorrect: false,
        feedback: "Support queue speed is an operational metric, not the primary cause of the automated billing cancellations."
      }
    ],

    // Stage 1: Observe
    observation: {
      prompt: "Which churn category accounts for the overwhelming majority of the 400% spike?",
      subtitle: "Review voluntary user-initiated cancellations versus automated payment gateway billing drops.",
      dataSummary: [
        { label: "Voluntary Churn (User Clicked Cancel)", current: "2.3%", previous: "2.1%", change: "+0.2% Normal" },
        { label: "Involuntary Churn (Payment Failed)", current: "6.1%", previous: "0.4%", change: "+1425% Surge", isAnomaly: true },
        { label: "Total Blended Churn", current: "8.4%", previous: "2.5%", change: "+236% Crisis", isAnomaly: true },
        { label: "Net MRR Lost", current: "$142,800", previous: "$38,000", change: "+275% Deficit", isAnomaly: true }
      ],
      chartData: [
        { name: "Voluntary", previous: 2.1, current: 2.3 },
        { name: "Involuntary (Billing)", previous: 0.4, current: 6.1, isAnomaly: true },
        { name: "Total Churn", previous: 2.5, current: 8.4, isAnomaly: true }
      ],
      options: [
        { id: "involuntary_billing", label: "Involuntary Churn / Automated Payment Failures (Surged +1425%)", hint: "Payment failure churn exploded from 0.4% to 6.1%", isStrongLead: true },
        { id: "voluntary_dissatisfaction", label: "Voluntary User Cancellations (Customers clicking cancel)", hint: "Voluntary churn was virtually flat (2.3% vs 2.1%)", isStrongLead: false }
      ],
      leadFeedback: {
        involuntary_billing: "Dead-on! Voluntary churn was completely normal (2.3%), but automated payment failures exploded to 6.1%. Subscribers didn't choose to leave—their recurring cards failed silently.",
        voluntary_dissatisfaction: "Voluntary churn only shifted from 2.1% to 2.3% (+0.2%). The massive 400% spike occurred in involuntary payment failures."
      },
      trailFact: "Involuntary billing failure churn exploded by +1425% (from 0.4% to 6.1%), accounting for 82% of all churned accounts."
    },

    // Stage 2: Investigate
    investigationPaths: [
      {
        id: "payment_gateway_webhooks",
        title: "Payment Gateway 3D-Secure 2.0 Webhook Failure",
        iconName: "CreditCard",
        description: "Examine payment gateway decline codes, dunning retry logs, and 3DS2 authentication tokens.",
        badge: "Critical Lead",
        metrics: [
          { label: "Failed 3DS2 Auto-Renewals", value: "3,140 cards", variance: "+910% vs baseline", alert: true },
          { label: "Decline Code", value: "requires_action_timeout", variance: "Webhook 404", alert: true },
          { label: "Dunning Email Triggers", value: "0 sent (Silent drop)", variance: "Bug in Cron", alert: true }
        ],
        evidenceTable: {
          headers: ["Card Issuer Region", "Billing Protocol", "Webhook Endpoint Status", "Failed Renewals", "Lost MRR"],
          rows: [
            ["European Union (SCA)", "Stripe 3DS2 v2.1", "404 Not Found (Missing Route)", "2,180 accounts", "$98,100"],
            ["United Kingdom", "Stripe 3DS2 v2.1", "404 Not Found (Missing Route)", "680 accounts", "$31,200"],
            ["North America (Non-3DS)", "Standard Token Charge", "200 OK (Processed)", "280 accounts", "$13,500"]
          ]
        },
        evidenceSummary: "During a backend refactor on Oct 1st, the webhook endpoint `/api/webhooks/stripe-3ds` was accidentally deleted. European banks requiring Strong Customer Authentication (SCA) attempted to trigger 3DS verification, but received HTTP 404, causing Stripe to automatically mark accounts as churned.",
        reasoningPrompt: "Why did European and UK subscription renewals fail en masse?",
        reasoningChoices: [
          { id: "w1", text: "A deleted webhook endpoint returned 404 on 3DS2 authentication requests, causing European bank recurring charges to cancel without customer notification.", isKeyLead: true },
          { id: "w2", text: "European customers all closed their bank accounts." }
        ],
        trailFact: "Missing `/api/webhooks/stripe-3ds` endpoint caused 2,860 European/UK recurring subscriptions ($129.3k MRR) to cancel automatically."
      },
      {
        id: "product_engagement",
        title: "Product Feature Usage & Active Daily Logins",
        iconName: "Activity",
        description: "Review daily active logins and key workflow completion rates for 'churned' accounts.",
        metrics: [
          { label: "Daily Active Logins of Churned Users", value: "78.4%", variance: "Active in app!", alert: true },
          { label: "Support Tickets Filed", value: "1,420 tickets ('Why is my account locked?')", variance: "High Confusion", alert: true }
        ],
        evidenceTable: {
          headers: ["Account Segment", "Daily Login Rate", "Feature Usage Score", "Support Ticket Topic"],
          rows: [
            ["'Churned' EU Accounts", "78.4% Active", "8.9 / 10 (Very High)", "Billing lock out error"],
            ["Active US Accounts", "81.2% Active", "9.1 / 10 (High)", "General feature questions"]
          ]
        },
        evidenceSummary: "78.4% of the 'churned' users were actively logging into the platform every day and filed over 1,400 support tickets asking why their workspace was suddenly marked as 'Unpaid'.",
        reasoningPrompt: "What does high daily login activity among 'churned' users prove?",
        reasoningChoices: [
          { id: "pe1", text: "Users were highly engaged and loved the product, but were locked out due to silent billing failures.", isKeyLead: true },
          { id: "pe2", text: "Users were logging in just to complain." }
        ],
        trailFact: "78.4% of 'churned' users actively used the product daily and wanted to keep their subscriptions."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "stripe_webhook_3ds_bug",
        title: "Missing 3DS2 Webhook Endpoint Involuntary Churn",
        description: "A missing Stripe 3DS2 webhook endpoint caused European bank authentication requests to fail, silently cancelling 2,860 active subscriptions.",
        plausibilityNote: "Matches 1,420 locked-out support tickets, 78.4% active usage, and European card decline logs.",
        testMethod: "Audit payment gateway decline codes and server API routing logs.",
        testResult: {
          isSupported: true,
          explanation: "Supported! Server logs confirm `/api/webhooks/stripe-3ds` returned 404. Over 2,800 active paying users were locked out unintentionally.",
          unlockedEvidence: "ev_webhook_404"
        }
      },
      {
        id: "product_market_fit_collapse",
        title: "Product Dissatisfaction & Feature Rejection",
        description: "Subscribers were unhappy with recent software updates and willingly cancelled their accounts.",
        plausibilityNote: "Contradicted by flat voluntary churn (2.3%) and 78.4% daily active login rate.",
        testMethod: "Analyze voluntary cancellation survey reasons and user engagement metrics.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! Voluntary cancellations were completely flat at 2.3% and churned users filed tickets asking to pay."
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "dunning_recovery_sim",
        title: "Cross-Check: Payment Recovery Test",
        description: "Execute a test retry batch with the restored webhook endpoint on 100 failed accounts.",
        evidenceData: [
          { label: "Sample Accounts Tested", value: "100 locked accounts", status: "Executed" },
          { label: "Successful Payment Captures", value: "96 accounts (96% success)", status: "Recovered" },
          { label: "Cardholders Authenticated", value: "Immediate 3DS SMS Approval", status: "Verified" }
        ],
        evidenceSummary: "Restoring the webhook and triggering a single retry email immediately recovered 96% of tested accounts without any user friction.",
        reasoningPrompt: "What did the recovery test demonstrate?",
        trailFact: "96% of failed subscriptions were instantly recovered upon restoring the 3DS webhook route."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_webhook_404", title: "Stripe 3DS2 webhook route returned HTTP 404, causing automated cancellation of 2,860 European/UK cards", category: "Payment Engineering", stat: "404 Webhook Route", isSupporting: true },
      { id: "ev_users_active", title: "78.4% of 'churned' subscribers were actively using the application daily when locked out", category: "User Engagement", stat: "78.4% Daily Active", isSupporting: true },
      { id: "ev_voluntary_flat", title: "Voluntary user-initiated cancellations remained flat at 2.3% (normal baseline)", category: "Cohort Baseline", stat: "2.3% Voluntary Churn", isSupporting: true },
      { id: "ev_pricing_tier", title: "Enterprise plan pricing remained unchanged at $299/mo", category: "Pricing Context", stat: "Unchanged", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "stripe_webhook_3ds_bug",
        label: "Broken 3DS2 Billing Webhook Endpoint (Involuntary Churn)",
        description: "A missing server webhook route caused European Strong Customer Authentication (SCA) card renewals to fail silently, locking out 2,860 active subscribers.",
        isCorrect: true
      },
      {
        id: "product_dissatisfaction",
        label: "Product Quality Decline & Customer Dissatisfaction",
        description: "Customers voluntarily cancelled because of buggy software features.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_restore_webhook_dunning",
        label: "Restore Webhook Route & Trigger 1-Click Payment Reactivation Email",
        description: "Deploy the missing `/api/webhooks/stripe-3ds` handler, restore workspace access for all 2,860 affected accounts, and trigger an automated 1-click 3DS authentication email to recover $129.3k MRR.",
        isCorrect: true
      },
      {
        id: "act_offer_discounts",
        label: "Send 50% Apology Discount Coupons to All Churned Users",
        description: "Offer price cuts to win back customers assuming they left due to price sensitivity.",
        isCorrect: false
      }
    ],

    correctCauseId: "stripe_webhook_3ds_bug",

    explanation: {
      verdictTitle: "Broken 3DS2 Payment Webhook (Involuntary Churn Bug)",
      whyText: "Customers did not choose to leave; a missing webhook caused automated billing renewals to fail silently for European and UK cardholders.",
      problemRecap: "Monthly churn surged from 2.1% to 8.4%, losing $142,800 in monthly recurring revenue.",
      whatHappened: "A backend server migration deleted the route handler for `/api/webhooks/stripe-3ds`. European card issuers enforcing SCA attempted to verify recurring renewals, but received HTTP 404.",
      rootCause: "Stripe marked recurring payments as failed after 3 retries, automatically downgrading accounts to cancelled status while active users were in the middle of using the product.",
      businessAction: "1. Restore `/api/webhooks/stripe-3ds` in production.\n2. Re-open all 2,860 affected accounts and trigger automated 3DS verification SMS requests.\n3. Add monitoring on webhook 4xx/5xx response codes in Datadog.",
      datasetInsight: "Always segment churn into Voluntary (user clicked cancel) versus Involuntary (failed payment) before attributing retention swings to product or marketing."
    },

    hints: [
      {
        level: 1,
        title: "Churn Breakdown",
        text: "Check whether the churn spike came from user cancellations or automated payment gateway failures."
      },
      {
        level: 2,
        title: "Geographic Isolation",
        text: "Why are nearly all the failed renewals concentrated in European Union and UK accounts?"
      },
      {
        level: 3,
        title: "Root Ingestion Defect",
        text: "The Stripe 3DS2 webhook endpoint returned 404, preventing banks from approving recurring charges."
      }
    ],

    csvData: `AccountID,Region,PlanType,ChurnType,MonthlyFeeUSD,DailyActiveDays,SupportTicketsOpened,DeclineCode
ACC-101,EU-Germany,Pro_Monthly,Involuntary_Billing,49.00,28,1,requires_action_timeout
ACC-102,EU-France,Pro_Monthly,Involuntary_Billing,49.00,26,2,requires_action_timeout
ACC-103,US-California,Team_Annual,Voluntary_User,299.00,4,0,user_cancelled
ACC-104,UK-London,Pro_Monthly,Involuntary_Billing,49.00,29,1,requires_action_timeout
ACC-105,US-Texas,Pro_Monthly,Active_Paid,49.00,24,0,none`,

    columnDescriptions: {
      "AccountID": "Subscriber unique identifier",
      "Region": "Card billing country/region",
      "PlanType": "Subscription tier",
      "ChurnType": "Classification of churn (Voluntary vs Involuntary)",
      "MonthlyFeeUSD": "Plan monthly recurring fee",
      "DailyActiveDays": "Days active in software over last 30 days",
      "SupportTicketsOpened": "Count of support tickets filed",
      "DeclineCode": "Payment gateway raw response code"
    },

    starterCode: `import pandas as pd

# 1. Churn breakdown by classification
print("=== CHURN VOLUME BY TYPE ===")
print(df.groupby('ChurnType')['MonthlyFeeUSD'].agg(['count', 'sum']))

# 2. Daily active usage of involuntary churned accounts
print("\n=== USAGE DAYS OF INVOLUNTARY CHURN ACCOUNTS ===")
invol_df = df[df['ChurnType'] == 'Involuntary_Billing']
print(invol_df['DailyActiveDays'].describe())
`
  },

  {
    id: "det_credit_card_fraud",
    caseNumber: "CASE #04",
    title: "The 3:00 AM Velocity Attack",
    businessArea: "FinTech & Risk Analytics",
    difficulty: "Advanced",
    estimatedTime: "14–18 min",
    shortScenario: "Payment gateway chargeback rates and transaction failure rates spiked 400% overnight with thousands of rapid $1.00 transactions.",
    objective: "Analyze transaction velocity, isolate the card testing attack vector, and formulate fraud defense rules.",
    datasetName: "Checkout_Fraud_Velocity_Log.csv",
    skills: ["Fraud Forensics", "IP & Geolocation Clustering", "Velocity Rule Engineering", "Risk Scoring"],

    manager: {
      name: "Darius Sterling",
      title: "Head of Fraud & Risk Operations",
      department: "Risk Management & Compliance",
      urgency: "Critical",
      requestMessage: "Over 18,000 micro-transactions hit our checkout API overnight.\nFind out what happened and identify the main cause.",
      reviewCommentary: "Exemplary forensic breakdown. You identified an automated distributed botnet executing card testing attacks with rotating proxy IPs and micro-amounts ($1.00), and proved that our core database was not breached."
    },

    problemQuestions: [
      {
        id: "pq_fraud_1",
        text: "What caused the 400% surge in payment failures and 18,000 $1.00 transactions between 2:00 AM and 5:00 AM?",
        isCorrect: true,
        feedback: "Correct. The core question is isolating the overnight velocity spike and determining the fraud attack pattern."
      },
      {
        id: "pq_fraud_1_alt",
        text: "Was our internal database breached or is an automated botnet conducting distributed card testing?",
        isCorrect: true,
        feedback: "Outstanding forensic precision! Determining if card data leaked internally or if external stolen cards are being tested is critical."
      },
      {
        id: "pq_fraud_2",
        text: "What is the average transaction fee charged by Visa and Mastercard?",
        isCorrect: false,
        feedback: "Interchange fees are standard operational costs, not the fraud attack vector under investigation."
      },
      {
        id: "pq_fraud_3",
        text: "What is the total number of customer accounts created in the last 12 months?",
        isCorrect: false,
        feedback: "Total historical account growth does not explain the overnight 3-hour attack wave."
      }
    ],

    // Stage 1: Observe
    observation: {
      prompt: "What is the primary indicator of malicious activity in the overnight transaction logs?",
      subtitle: "Review transaction volumes, monetary amounts, and authorization failure rates by hour.",
      dataSummary: [
        { label: "Normal Daytime Volume", current: "450 tx/hr", previous: "440 tx/hr", change: "+2.2% Normal" },
        { label: "Overnight Velocity (02:00–05:00)", current: "6,200 tx/hr", previous: "45 tx/hr", change: "+13670% Spike", isAnomaly: true },
        { label: "Transaction Amount", current: "98.8% $1.00 micro-charges", previous: "Avg $84.50", change: "Micro-Testing", isAnomaly: true },
        { label: "Card Auth Failure Rate", current: "88.4%", previous: "3.2%", change: "+2660% Surge", isAnomaly: true }
      ],
      chartData: [
        { name: "23:00", previous: 60, current: 65 },
        { name: "01:00", previous: 45, current: 52 },
        { name: "03:00 (Attack)", previous: 40, current: 6200, isAnomaly: true },
        { name: "05:00 (Attack)", previous: 38, current: 5800, isAnomaly: true },
        { name: "08:00", previous: 420, current: 430 }
      ],
      options: [
        { id: "overnight_micro_velocity", label: "Overnight spike of 18,000 rapid $1.00 transactions with 88.4% failure rate", hint: "6,200 tx/hr at 3:00 AM for exactly $1.00", isStrongLead: true },
        { id: "daytime_sales", label: "Daytime transaction volume during business hours", hint: "Daytime traffic is normal (450 tx/hr)", isStrongLead: false }
      ],
      leadFeedback: {
        overnight_micro_velocity: "Spot on! The overnight spike of 18,000 $1.00 micro-charges with an 88.4% failure rate is a textbook card-testing attack pattern. Let's trace the IP subnets and device fingerprints.",
        daytime_sales: "Daytime traffic is completely normal. The critical incident occurred between 2:00 AM and 5:00 AM."
      },
      trailFact: "18,000 $1.00 micro-transactions occurred between 2:00–5:00 AM with an 88.4% authorization failure rate."
    },

    // Stage 2: Investigate
    investigationPaths: [
      {
        id: "bot_ip_fingerprinting",
        title: "IP Geolocation & Distributed Proxy Fingerprinting",
        iconName: "Globe",
        description: "Analyze origin IP subnets, ASN providers, and browser fingerprint headers.",
        badge: "Critical Lead",
        metrics: [
          { label: "Unique IP Addresses", value: "4,210 IPs (TOR / Proxy)", variance: "Distributed Botnet", alert: true },
          { label: "Checkout Completion Speed", value: "140ms per checkout", variance: "Scripted Automation", alert: true },
          { label: "User-Agent Header", value: "HeadlessChrome/118.0", variance: "Automated Bot", alert: true }
        ],
        evidenceTable: {
          headers: ["ASN Organization", "IP Count", "Avg Time on Checkout", "Failed Auth Rate", "User Agent"],
          rows: [
            ["AS-HOSTING-TOR-EXIT", "2,410 IPs", "120ms (Script)", "91.2%", "Mozilla/5.0 (HeadlessChrome)"],
            ["AS-VPN-DATA-CENTER", "1,800 IPs", "160ms (Script)", "86.4%", "Mozilla/5.0 (HeadlessChrome)"],
            ["Residential Comcast / AT&T", "120 IPs", "18,400ms (Human)", "2.1%", "Mobile Safari / Chrome (Real User)"]
          ]
        },
        evidenceSummary: "Attackers deployed a distributed script over data center and Tor proxy nodes, submitting stolen card numbers at 140ms per request to validate which cards were active before making larger purchases elsewhere.",
        reasoningPrompt: "What was the attacker attempting to accomplish?",
        reasoningChoices: [
          { id: "b1", text: "Card Testing / BIN Attack: Fraudsters used the store's checkout API as a free card validator to filter live stolen cards.", isKeyLead: true },
          { id: "b2", text: "Regular customers were waking up at 3:00 AM to buy $1.00 gift certificates." }
        ],
        trailFact: "Attackers used 4,210 data-center proxy IPs running Headless Chrome to test stolen credit cards with $1.00 charges in 140ms intervals."
      },
      {
        id: "database_security_audit",
        title: "Internal Database & Customer Account Security Audit",
        iconName: "Shield",
        description: "Audit access logs to verify if customer card data was leaked from internal databases.",
        metrics: [
          { label: "Internal DB Queries", value: "0 unauthorized queries", variance: "Clean Audit", alert: false },
          { label: "Customer Password Breaches", value: "0 compromised logins", variance: "Clean Audit", alert: false }
        ],
        evidenceTable: {
          headers: ["Security Vector", "Status", "Audit Timestamp", "Vulnerability Level"],
          rows: [
            ["Customer Account Table", "No Breaches", "03:00–05:00 UTC", "Secure"],
            ["Payment Token Vault", "Encrypted / Unaccessed", "03:00–05:00 UTC", "Secure (PCI-DSS)"],
            ["Public Checkout API Endpoint", "No Rate Limiting / No CAPTCHA", "03:00–05:00 UTC", "Critical Vulnerability"]
          ]
        },
        evidenceSummary: "Internal databases were not breached. The stolen card numbers originated from third-party phishing breaches, and fraudsters targeted our open public checkout endpoint because it lacked bot protection and rate limiting.",
        reasoningPrompt: "Where did the stolen cards originate?",
        reasoningChoices: [
          { id: "db1", text: "The stolen cards came from external third-party breaches; fraudsters targeted our open endpoint due to missing rate limiting and CAPTCHA.", isKeyLead: true },
          { id: "db2", text: "Our internal database was hacked and our own customer cards were leaked." }
        ],
        trailFact: "Internal databases remained secure; the public checkout endpoint lacked CAPTCHA and IP velocity rate limits."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "card_testing_botnet",
        title: "Automated Distributed Card Testing Botnet Attack",
        description: "An automated botnet attacked the unmetered checkout endpoint to validate stolen credit cards using $1.00 micro-charges.",
        plausibilityNote: "Matches 140ms checkout speed, 4,210 data-center proxy IPs, and 88.4% auth failure rate.",
        testMethod: "Audit IP ASNs, session execution speeds, and card issuer BIN distributions.",
        testResult: {
          isSupported: true,
          explanation: "Supported! 98.8% of transactions were $1.00 charges executed in <200ms across Tor/VPN proxy IPs. Our internal DB was clean.",
          unlockedEvidence: "ev_card_testing"
        }
      },
      {
        id: "internal_data_breach",
        title: "Internal Database Security Breach",
        description: "Hackers infiltrated our database and initiated unauthorized transactions on stored customer cards.",
        plausibilityNote: "Contradicted by clean database query logs and PCI-compliant token vault status.",
        testMethod: "Audit database access logs and token vault encryption keys.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! Internal database logs show 0 unauthorized access attempts and our token vault was never accessed."
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "bin_issuer_distribution",
        title: "Cross-Check: Bank Identification Number (BIN) Distribution",
        description: "Analyze the issuer bank distribution of the tested cards.",
        evidenceData: [
          { label: "Unique Bank BINs Tested", value: "340 distinct banks", status: "Global Stolen Dump" },
          { label: "Our Registered Customers", value: "0.0% overlap", status: "External Cards" },
          { label: "Top Origin Banks", value: "JPMorgan, Barclays, BNP Paribas", status: "Global Phishing Dump" }
        ],
        evidenceSummary: "The 18,000 cards spanned 340 global banks with zero overlap with our existing registered customer database, conclusively proving the cards came from an external darknet dump.",
        reasoningPrompt: "What does the 340-bank distribution prove?",
        trailFact: "Tested cards belonged to 340 international banks with zero overlap with our registered customer database."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_card_testing", title: "Automated botnet executed 18,000 $1.00 micro-transactions in 140ms intervals across 4,210 Tor/VPN proxy IPs", category: "Attack Pattern", stat: "18,000 Bot Charges", isSupporting: true },
      { id: "ev_no_db_breach", title: "Internal database and PCI token vaults showed zero unauthorized access or customer data leakage", category: "Security Audit", stat: "100% Secure DB", isSupporting: true },
      { id: "ev_bin_dump", title: "Cards belonged to 340 external international banks with zero overlap with our customer records", category: "BIN Forensics", stat: "340 Global Banks", isSupporting: true },
      { id: "ev_daytime_normal", title: "Daytime transaction conversion and average order value remained normal ($84.50)", category: "Traffic Baseline", stat: "Normal", isSupporting: false }
    ],

    verdictCauses: [
      {
        id: "card_testing_botnet",
        label: "Automated Distributed Card Testing (BIN Attack)",
        description: "Fraudsters used our unthrottled checkout API as a testing ground to validate stolen third-party credit card numbers with automated $1.00 micro-transactions.",
        isCorrect: true
      },
      {
        id: "internal_db_hack",
        label: "Internal Database Credential Breach",
        description: "Attackers breached our database and stole customer credit card records.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_deploy_captcha_velocity",
        label: "Deploy Cloudflare Turnstile CAPTCHA & Velocity Rate Limiting",
        description: "Implement invisible Cloudflare Turnstile bot verification on checkout, block data center/Tor ASNs, and enforce IP velocity limits (max 3 payment attempts per IP/hour).",
        isCorrect: true
      },
      {
        id: "act_reset_all_passwords",
        label: "Force Password Reset on All Customer Accounts",
        description: "Lock all user accounts and require password changes assuming a database leak.",
        isCorrect: false
      }
    ],

    correctCauseId: "card_testing_botnet",

    explanation: {
      verdictTitle: "Automated Distributed Card Testing (Botnet Attack)",
      whyText: "The midnight velocity spike was an automated card-testing attack exploiting the absence of CAPTCHA and rate limiting on our checkout endpoint.",
      problemRecap: "18,000 $1.00 transactions flooded the payment gateway between 2:00 AM and 5:00 AM with an 88.4% failure rate.",
      whatHappened: "A fraud syndicate used a distributed botnet across 4,210 proxy IP addresses to test whether stolen credit card numbers from darknet dumps were active.",
      rootCause: "Our checkout API allowed unrestricted, unthrottled payment requests without bot challenge verification (CAPTCHA) or IP velocity controls.",
      businessAction: "1. Implement Cloudflare Turnstile on all checkout and payment submission forms.\n2. Add WAF rules to block traffic from known Tor exit nodes and hosting provider ASNs.\n3. Enforce maximum 3 failed payment attempts per IP / device fingerprint per hour.",
      datasetInsight: "Micro-transactions ($1.00) with sub-second execution speeds and high authorization failure rates (>80%) are classic signatures of automated card testing attacks."
    },

    hints: [
      {
        level: 1,
        title: "Transaction Pattern",
        text: "Look at the transaction amounts ($1.00) and the execution speed (140ms). Could humans be doing this?"
      },
      {
        level: 2,
        title: "Origin Network Analysis",
        text: "Analyze the ASN organizations of the attacking IP addresses. What kind of networks are hosting them?"
      },
      {
        level: 3,
        title: "Defense Requirement",
        text: "The checkout API needs bot protection (CAPTCHA) and velocity rate limiting."
      }
    ],

    csvData: `TransactionID,Timestamp,AmountUSD,IP_Address,ASN_Type,ExecutionTimeMS,CardCountry,Status
TX-901,02:14:02,1.00,185.220.101.4,Tor_Exit_Node,120,France,Declined
TX-902,02:14:03,1.00,185.220.101.5,Tor_Exit_Node,140,Germany,Declined
TX-903,02:14:03,1.00,45.154.255.8,DataCenter_VPN,115,United_States,Approved
TX-904,02:14:04,1.00,45.154.255.9,DataCenter_VPN,130,United_Kingdom,Declined
TX-905,10:30:15,85.00,73.189.42.10,Residential_ISP,18200,United_States,Approved`,

    columnDescriptions: {
      "TransactionID": "Unique charge attempt identifier",
      "Timestamp": "UTC time of transaction",
      "AmountUSD": "Charge amount in USD",
      "IP_Address": "Origin client IP",
      "ASN_Type": "Network classification of the client IP",
      "ExecutionTimeMS": "Milliseconds elapsed from page load to checkout submission",
      "CardCountry": "Country of issuing bank",
      "Status": "Payment gateway outcome (Approved vs Declined)"
    },

    starterCode: `import pandas as pd

# 1. Transaction volume and failure rate by ASN network type
print("=== METRICS BY ASN NETWORK TYPE ===")
print(df.groupby('ASN_Type').agg(
    total_tx=('TransactionID', 'count'),
    avg_amount=('AmountUSD', 'mean'),
    avg_time_ms=('ExecutionTimeMS', 'mean'),
    declined_count=('Status', lambda x: (x == 'Declined').sum())
))

# 2. Proportion of $1.00 micro-transactions
print("\n=== TRANSACTION AMOUNT DISTRIBUTION ===")
print(df['AmountUSD'].value_counts(bins=[0, 1.5, 10, 100, 1000]))
`
  },

  {
    id: "det_ab_test_reversal",
    caseNumber: "CASE #05",
    title: "The Simpson's Conversion Paradox",
    businessArea: "Product Growth Analytics",
    difficulty: "Intermediate",
    estimatedTime: "12–15 min",
    shortScenario: "Variant B outperformed Variant A across mobile (+33%) and desktop (+20%) individually, but aggregated total showed Variant A winning (7.2% vs 5.6%).",
    objective: "Resolve the mathematical contradiction between segment results and aggregated conversion metrics.",
    datasetName: "AB_Test_Checkout_Simpson_Log.csv",
    skills: ["Simpson's Paradox Forensics", "Traffic Allocation Audit", "Statistical Weighting", "A/B Test Decisioning"],

    manager: {
      name: "Rachel Kim",
      title: "VP of Product Management",
      department: "Product Experimentation & Growth",
      urgency: "High",
      requestMessage: "Variant B beat Variant A on mobile and desktop individually, yet overall conversion dropped.\nFind out what happened and identify the main cause.",
      reviewCommentary: "Brilliant statistical deduction. You recognized Simpson's Paradox caused by a severe traffic allocation imbalance (Variant B received 80% mobile traffic, where conversion baselines are inherently lower), proving that Variant B was the true winner across all cohorts."
    },

    problemQuestions: [
      {
        id: "pq_ab_1",
        text: "How could Variant B beat Variant A in every individual segment, yet show a lower overall aggregated conversion rate?",
        isCorrect: true,
        feedback: "Correct. The objective is resolving why segment winners reverse in aggregate (Simpson's Paradox)."
      },
      {
        id: "pq_ab_1_alt",
        text: "Did uneven cohort traffic allocation (confounding variables) distort the aggregated conversion metric?",
        isCorrect: true,
        feedback: "Spot on! Identifying confounding variables in A/B test splits is crucial for resolving Simpson's Paradox."
      },
      {
        id: "pq_ab_2",
        text: "Which web browser has the fastest page load time?",
        isCorrect: false,
        feedback: "Page latency is useful context, but not the statistical weighting paradox under investigation."
      },
      {
        id: "pq_ab_3",
        text: "How many total users visited the marketing blog last week?",
        isCorrect: false,
        feedback: "Blog visitor counts do not affect the checkout funnel A/B testing statistical anomaly."
      }
    ],

    // Stage 1: Observe
    observation: {
      prompt: "What is the apparent contradiction between segment performance and aggregated results?",
      subtitle: "Review segment conversion rates versus total pooled conversion rates.",
      dataSummary: [
        { label: "Mobile Segment", current: "Variant B: 4.0%", previous: "Variant A: 3.0%", change: "+33% (B Wins)" },
        { label: "Desktop Segment", current: "Variant B: 12.0%", previous: "Variant A: 10.0%", change: "+20% (B Wins)" },
        { label: "Aggregated Total", current: "Variant B: 5.6%", previous: "Variant A: 7.2%", change: "Paradox (A Wins)", isAnomaly: true }
      ],
      chartData: [
        { name: "Mobile (Conv %)", previous: 3.0, current: 4.0 },
        { name: "Desktop (Conv %)", previous: 10.0, current: 12.0 },
        { name: "Aggregated Total (Conv %)", previous: 7.2, current: 5.6, isAnomaly: true }
      ],
      options: [
        { id: "simpsons_paradox", label: "Variant B wins in both Mobile and Desktop, but loses the aggregated total", hint: "B is +33% mobile and +20% desktop, yet lower overall", isStrongLead: true },
        { id: "equal_traffic", label: "Both variants had identical traffic splits across devices", hint: "Check sample sizes across cohorts", isStrongLead: false }
      ],
      leadFeedback: {
        simpsons_paradox: "Spot on! This is a classic Simpson's Paradox. Variant B outperforms Variant A in every sub-group, but aggregated numbers show the reverse because of uneven traffic weighting. Let's inspect traffic splits.",
        equal_traffic: "Look closer at the sample sizes: Variant B was sent 80% mobile traffic, while Variant A was sent 75% desktop traffic."
      },
      trailFact: "Variant B beat Variant A on Mobile (4.0% vs 3.0%) and Desktop (12.0% vs 10.0%), but lost in total aggregate (5.6% vs 7.2%)."
    },

    // Stage 2: Investigate
    investigationPaths: [
      {
        id: "traffic_split_imbalance",
        title: "Device Traffic Allocation & Sample Weighting",
        iconName: "Split",
        description: "Examine sample size distribution and traffic split ratios between variants.",
        badge: "Critical Lead",
        metrics: [
          { label: "Variant B Mobile Share", value: "80.0% of traffic (40k users)", variance: "Heavy Low-Conv Bias", alert: true },
          { label: "Variant A Desktop Share", value: "75.0% of traffic (30k users)", variance: "Heavy High-Conv Bias", alert: true },
          { label: "Traffic Split Bug", value: "Randomizer misconfigured", variance: "Confounding Variable", alert: true }
        ],
        evidenceTable: {
          headers: ["Variant", "Mobile Users", "Mobile Conv %", "Desktop Users", "Desktop Conv %", "Weighted Average"],
          rows: [
            ["Variant A (Control)", "10,000 (25%)", "3.0% (300 conv)", "30,000 (75%)", "10.0% (3,000 conv)", "7.20% (3,300 total)"],
            ["Variant B (Test)", "40,000 (80%)", "4.0% (1,600 conv)", "10,000 (20%)", "12.0% (1,200 conv)", "5.60% (2,800 total)"]
          ]
        },
        evidenceSummary: "Variant B was disproportionately assigned 80% mobile users (where baseline conversions are low at 3–4%), while Variant A was assigned 75% desktop users (where conversions are high at 10–12%). Aggregating without controlling for device mix created Simpson's Paradox.",
        reasoningPrompt: "Why did Variant B have a lower aggregated conversion rate?",
        reasoningChoices: [
          { id: "t1", text: "Simpson's Paradox: 80% of Variant B's traffic came from low-converting mobile users, dragging down its aggregate average despite winning in both individual segments.", isKeyLead: true },
          { id: "t2", text: "Variant B performed worse for actual desktop users." }
        ],
        trailFact: "Variant B received 80% mobile traffic versus Variant A's 25%, creating a severe confounding weight bias."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "simpsons_paradox_weighting",
        title: "Simpson's Paradox via Confounding Device Traffic Imbalance",
        description: "A randomizer routing bug sent 80% mobile traffic to Variant B, skewing its aggregate conversion rate while it legitimately beat Variant A in every segment.",
        plausibilityNote: "Supported by +33% mobile win, +20% desktop win, and 80/20 traffic imbalance.",
        testMethod: "Calculate normalized segment-weighted conversion rates controlling for device mix.",
        testResult: {
          isSupported: true,
          explanation: "Supported! When normalized to a standard 50/50 device split, Variant B achieves 8.0% conversion vs Variant A's 6.5% (+23% true lift).",
          unlockedEvidence: "ev_simpsons_lift"
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "normalized_weighted_lift",
        title: "Cross-Check: Normalized Conversion Rate Model",
        description: "Calculate expected conversion rate under identical 50/50 traffic splits.",
        evidenceData: [
          { label: "Variant A Normalized Rate", value: "6.50% conversion", status: "Baseline" },
          { label: "Variant B Normalized Rate", value: "8.00% conversion", status: "+23.1% True Lift" },
          { label: "P-Value (Segmented)", value: "p < 0.001", status: "Statistically Significant" }
        ],
        evidenceSummary: "Under balanced 50/50 device weighting, Variant B delivers an unambiguous +23.1% conversion lift over Variant A.",
        reasoningPrompt: "What is the true lift of Variant B when controlling for traffic mix?",
        trailFact: "Under normalized traffic weighting, Variant B achieves 8.0% vs Variant A's 6.5% (+23.1% true lift)."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_simpsons_lift", title: "Variant B generated +33% lift on mobile and +20% lift on desktop, achieving +23.1% normalized total lift", category: "Statistical Modeling", stat: "+23.1% True Lift", isSupporting: true },
      { id: "ev_traffic_skew", title: "Variant B received 80% mobile users compared to Variant A's 25%, causing severe Simpson's Paradox skew", category: "Traffic Allocation", stat: "80% Mobile Skew", isSupporting: true },
      { id: "ev_p_value", title: "Segmented conversion lifts were statistically significant with p < 0.001", category: "Significance Testing", stat: "p < 0.001", isSupporting: true }
    ],

    verdictCauses: [
      {
        id: "simpsons_paradox_weighting",
        label: "Simpson's Paradox (Device Traffic Allocation Imbalance)",
        description: "An uneven traffic assignment sent 80% mobile users to Variant B, creating a mathematical paradox where aggregate averages reversed segment wins.",
        isCorrect: true
      },
      {
        id: "variant_b_inferior",
        label: "Variant B is Functionally Inferior",
        description: "Variant B caused user frustration and should be discarded.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_launch_variant_b",
        label: "Ship Variant B to 100% of Users & Fix Experiment Randomizer",
        description: "Ship the new checkout flow (Variant B) across all devices to capture the +23.1% true conversion lift, and patch the A/B testing randomizer to enforce balanced cohort splits.",
        isCorrect: true
      },
      {
        id: "act_discard_variant_b",
        label: "Discard Variant B and Keep Legacy Checkout",
        description: "Cancel the checkout redesign based on the raw aggregate numbers.",
        isCorrect: false
      }
    ],

    correctCauseId: "simpsons_paradox_weighting",

    explanation: {
      verdictTitle: "Simpson's Paradox (Confounding Traffic Imbalance)",
      whyText: "Variant B is the superior design across all platforms; raw aggregate numbers were distorted by a traffic allocation bias (Simpson's Paradox).",
      problemRecap: "Variant B won mobile (4% vs 3%) and desktop (12% vs 10%), but lost in total pooled conversion (5.6% vs 7.2%).",
      whatHappened: "An A/B test router bug sent 80% mobile users to Variant B and 75% desktop users to Variant A. Because mobile conversion baselines are inherently lower than desktop, Variant B's average was pulled down.",
      rootCause: "Failure to control for confounding variables (traffic mix) prior to pooling observational data.",
      businessAction: "1. Roll out Variant B to 100% of production traffic.\n2. Expect an incremental +23.1% conversion rate increase across the entire business.\n3. Fix the A/B test platform traffic assignment hashing algorithm.",
      datasetInsight: "Never evaluate aggregated conversion rates without checking for cohort mix imbalances across key dimensions like device, country, or traffic source."
    },

    hints: [
      {
        level: 1,
        title: "Traffic Mix Comparison",
        text: "Examine what percentage of Variant B's users were on Mobile versus Variant A."
      },
      {
        level: 2,
        title: "Statistical Phenomenon",
        text: "Look up Simpson's Paradox: when a trend appears in different groups but disappears or reverses when groups are combined."
      },
      {
        level: 3,
        title: "Normalized Calculation",
        text: "Calculate what happens if both variants have a 50/50 mobile/desktop split."
      }
    ],

    csvData: `UserID,Variant,Device,Converted
U-001,Variant_B,Mobile,0
U-002,Variant_B,Mobile,1
U-003,Variant_A,Desktop,1
U-004,Variant_A,Desktop,1
U-005,Variant_B,Desktop,1`,

    columnDescriptions: {
      "UserID": "Participant unique session hash",
      "Variant": "Assigned test cohort (Variant_A vs Variant_B)",
      "Device": "Device category (Mobile vs Desktop)",
      "Converted": "Binary checkout conversion outcome (1 = purchased, 0 = dropped off)"
    },

    starterCode: `import pandas as pd

# 1. Segment-level conversion rates
print("=== CONVERSION RATE BY VARIANT & DEVICE ===")
print(df.groupby(['Device', 'Variant'])['Converted'].mean())

# 2. Traffic distribution by device
print("\n=== USER COUNT BY VARIANT & DEVICE ===")
print(pd.crosstab(df['Variant'], df['Device'], normalize='index'))
`
  },

  {
    id: "det_inventory_phantom",
    caseNumber: "CASE #06",
    title: "The Phantom Warehouse Stockout Crisis",
    businessArea: "E-Commerce & Supply Chain Logistics",
    difficulty: "Intermediate",
    estimatedTime: "10–14 min",
    shortScenario: "During a pre-holiday surge, 12 flagship high-margin electronics SKUs showed 'Sold Out / 0 Available' online for 9 days costing $340,000 in lost revenue. Yet warehouse staff confirmed 4,820 units were physically sitting on pallets.",
    objective: "Reconcile the discrepancy between physical warehouse inventory (WMS) and the online marketplace catalog (ERP).",
    datasetName: "Warehouse_Physical_Vs_ERP_Inventory.csv",
    skills: ["ERP Sync Reconciliation", "Inventory Audit", "SQL Trigger Forensics", "Data Integrity"],

    manager: {
      name: "Jackson Reed",
      title: "Director of Supply Chain & Operations",
      department: "Logistics & Fulfillment Operations",
      urgency: "High",
      requestMessage: "Online store showed 0 sellable units while warehouses held 4,820 physical items.\nFind out what happened and identify the main cause.",
      reviewCommentary: "Flawless forensic reconciliation. You recognized that physical stock was 100% available and traced the bug to a runaway SQL return trigger that quarantined an entire warehouse aisle instead of a single returned item."
    },

    problemQuestions: [
      {
        id: "pq_inv_1",
        text: "Why did online stores display 0 sellable stock for 12 electronics SKUs while 4,820 units were physically in stock?",
        isCorrect: true,
        feedback: "Correct. The objective is resolving the state discrepancy between physical warehouse inventory and the online ERP catalog."
      },
      {
        id: "pq_inv_1_alt",
        text: "Did physical stock run out or did an ERP database inventory status trigger incorrectly quarantine sellable items?",
        isCorrect: true,
        feedback: "Spot-on! Distinguishing between real warehouse stockout versus automated ERP status lock is the critical inquiry."
      },
      {
        id: "pq_inv_2",
        text: "Which shipping carrier offers the fastest delivery time between Dallas and Chicago?",
        isCorrect: false,
        feedback: "Carrier logistics are irrelevant; the problem is the digital quarantine status blocking sales."
      },
      {
        id: "pq_inv_3",
        text: "What is the square footage of the Atlanta apparel warehouse?",
        isCorrect: false,
        feedback: "Warehouse dimensions do not explain why electronics inventory was zeroed out online."
      }
    ],

    // Stage 1: Observe
    observation: {
      prompt: "Which product category and warehouse hub exhibits the total sellable inventory collapse?",
      subtitle: "Examine physical inventory vs online sellable quantity across regional fulfillment hubs.",
      dataSummary: [
        { label: "Dallas Hub (Electronics)", current: "0 Sellable Units", previous: "2,420 Units", change: "-100% Collapse", isAnomaly: true },
        { label: "Chicago Hub (Electronics)", current: "0 Sellable Units", previous: "2,400 Units", change: "-100% Collapse", isAnomaly: true },
        { label: "Atlanta Hub (Apparel)", current: "8,100 Units", previous: "8,200 Units", change: "-1.2% Normal" },
        { label: "Seattle Hub (Home Goods)", current: "4,500 Units", previous: "4,400 Units", change: "+2.2% Normal" }
      ],
      chartData: [
        { name: "Dallas (Electronics)", previous: 2420, current: 0, isAnomaly: true },
        { name: "Chicago (Electronics)", previous: 2400, current: 0, isAnomaly: true },
        { name: "Atlanta (Apparel)", previous: 8200, current: 8100 },
        { name: "Seattle (Home)", previous: 4400, current: 4500 }
      ],
      options: [
        { id: "elec_hubs", label: "Dallas & Chicago Electronics Hubs (0 Sellable units)", hint: "Both flagship distribution centers dropped from ~2,400 units to exactly 0", isStrongLead: true },
        { id: "atlanta", label: "Atlanta Hub Apparel (8,100 units)", hint: "Completely healthy inventory", isStrongLead: false },
        { id: "seattle", label: "Seattle Hub Home Goods (4,500 units)", hint: "Operating normally", isStrongLead: false }
      ],
      leadFeedback: {
        elec_hubs: "Dead-on! Electronics in Dallas and Chicago plunged to exactly 0 sellable inventory overnight while Apparel and Home Goods operated smoothly. Let's investigate the ERP status codes.",
        atlanta: "Atlanta apparel inventory is stable at 8,100 units (-1.2% normal). The crisis is in electronics.",
        seattle: "Seattle home goods grew +2.2%. Check where sellable inventory collapsed to 0."
      },
      trailFact: "Dallas and Chicago electronics sellable inventory collapsed to exactly 0 units across 12 flagship SKUs despite full physical warehouses."
    },

    // Stage 2: Investigate
    investigationPaths: [
      {
        id: "wms_vs_erp",
        title: "Physical WMS vs ERP Ledger Reconciliation",
        iconName: "Store",
        description: "Compare laser barcode warehouse scans with online store availability tables.",
        badge: "Critical Lead",
        metrics: [
          { label: "Physical Pallet Units (WMS)", value: "4,820 pristine units", variance: "Full stock on shelves", alert: false },
          { label: "Online Sellable Units (ERP)", value: "0 units available", variance: "-4,820 Units Missing", alert: true },
          { label: "Locked Asset Value", value: "$340,000 USD", variance: "Blocked from sale", alert: true }
        ],
        evidenceTable: {
          headers: ["SKU Code", "Product Name", "Physical WMS Count", "ERP Sellable Count", "Inventory Status Code"],
          rows: [
            ["ELEC-OLED-65", "65-inch 4K OLED Smart TV", "420 units", "0 units", "DAMAGED_99 (Quarantine)"],
            ["ELEC-ANC-HEAD", "Wireless ANC Headphones", "850 units", "0 units", "DAMAGED_99 (Quarantine)"],
            ["ELEC-CON-GEN5", "Next-Gen Gaming Console", "310 units", "0 units", "DAMAGED_99 (Quarantine)"],
            ["ELEC-SND-BAR", "Dolby Atmos Soundbar", "240 units", "0 units", "DAMAGED_99 (Quarantine)"]
          ]
        },
        evidenceSummary: "All 12 electronics SKUs had physical inventory in pristine condition on warehouse pallets, but their ERP records were tagged with status code 'DAMAGED_99' (quarantine hold), blocking them from customer purchase.",
        reasoningPrompt: "Why were 4,820 pristine items blocked from customer checkout?",
        reasoningChoices: [
          { id: "e1", text: "A quarantine status code 'DAMAGED_99' locked all units in the ERP system, making sellable stock 0 despite full physical shelves.", isKeyLead: true },
          { id: "e2", text: "All 4,820 TVs were physically smashed during transport." }
        ],
        trailFact: "4,820 pristine units across 12 SKUs were locked under quarantine status 'DAMAGED_99' in the ERP database, showing 0 sellable inventory online."
      },
      {
        id: "database_trigger_audit",
        title: "Warehouse Database Trigger & Return Processing Log",
        iconName: "Database",
        description: "Audit automated database triggers and return processing scripts.",
        metrics: [
          { label: "Returned Items Processed", value: "1 open-box return", variance: "Single returned item", alert: false },
          { label: "Rows Updated by Trigger", value: "4,820 inventory rows", variance: "Runaway SQL Cascade", alert: true }
        ],
        evidenceSummary: "A warehouse clerk processed 1 damaged open-box TV return. An automated database trigger had a missing WHERE condition and executed: `UPDATE inventory SET status = 'DAMAGED_99' WHERE aisle = 'AISLE-14'`, locking all 12 products in the entire aisle!",
        reasoningPrompt: "What caused the entire category to be quarantined?",
        reasoningChoices: [
          { id: "tr1", text: "A bug in the return processing SQL trigger cascaded a single damaged item's status to every SKU stored in Aisle 14.", isKeyLead: true },
          { id: "tr2", text: "A cyber attacker wiped the inventory database." }
        ],
        trailFact: "A faulty SQL trigger cascaded a single returned TV's 'DAMAGED_99' code across the entire warehouse aisle, locking 4,820 items."
      }
    ],

    // Stage 3: Hypotheses
    hypotheses: [
      {
        id: "cascading_trigger_quarantine",
        title: "Faulty SQL Return Trigger Quarantine Cascade",
        description: "A database trigger intended to quarantine 1 returned damaged unit updated all items sharing Aisle 14, locking $340k of sellable stock.",
        plausibilityNote: "Matches the 'DAMAGED_99' status code, single open-box return timestamp, and physical inventory presence.",
        testMethod: "Audit database write-ahead transaction logs for return processing triggers.",
        testResult: {
          isSupported: true,
          explanation: "Supported! PostgreSQL logs prove trigger `trg_quarantine_damaged_return` updated 4,820 rows simultaneously using an overly broad aisle condition.",
          unlockedEvidence: "ev_sql_trigger"
        }
      },
      {
        id: "physical_theft",
        title: "Mass Physical Cargo Theft",
        description: "Organized thieves stole 4,800 electronics items directly off Dallas and Chicago warehouse loading docks.",
        plausibilityNote: "Contradicted by physical inventory audits showing all 4,820 units safely on shelves.",
        testMethod: "Audit physical warehouse barcode scan logs.",
        testResult: {
          isSupported: false,
          explanation: "Unsupported! Physical inventory audits confirmed all 4,820 units were sitting undamaged on pallets."
        }
      }
    ],

    // Stage 4: Cross-Checks
    crossChecks: [
      {
        id: "trigger_execution_log",
        title: "Cross-Check: PostgreSQL WAL Transaction Logs",
        description: "Inspect database transaction write-ahead logs during the return intake window.",
        evidenceData: [
          { label: "Trigger Name", value: "trg_quarantine_damaged_return", status: "Executed" },
          { label: "Affect Rows Claimed", value: "4,820 rows updated in 4ms", status: "Over-scoped Update" },
          { label: "Rollback Test", value: "Status reset restored 100% stock", status: "Verified" }
        ],
        evidenceSummary: "PostgreSQL WAL logs confirm `trg_quarantine_damaged_return` executed at 08:14 AM and updated 4,820 rows simultaneously using an overly broad aisle-level foreign key.",
        reasoningPrompt: "How do the database WAL logs verify the trigger bug?",
        trailFact: "PostgreSQL WAL logs confirmed `trg_quarantine_damaged_return` modified 4,820 rows simultaneously at 08:14 AM."
      }
    ],

    // Stage 5: Conclude
    availableEvidenceCards: [
      { id: "ev_wms_physical", title: "Warehouse laser scans proved 4,820 pristine units were on physical pallets", category: "Physical Verification", stat: "4,820 Units on Hand", isSupporting: true },
      { id: "ev_sql_trigger", title: "WAL logs showed trigger updated 4,820 rows to 'DAMAGED_99' via aisle filter", category: "Database Forensics", stat: "4,820 Rows Updated", isSupporting: true },
      { id: "ev_aisle_isolation", title: "Only products physically assigned to Aisle 14 were affected", category: "Spatial Topology", stat: "Aisle-14 Specific", isSupporting: true }
    ],

    verdictCauses: [
      {
        id: "cascading_trigger_quarantine",
        label: "Faulty SQL Return Trigger Quarantine Cascade",
        description: "An automated return intake trigger contained an over-broad WHERE clause that cascaded status 'DAMAGED_99' across every product in Aisle 14.",
        isCorrect: true
      },
      {
        id: "warehouse_cargo_theft",
        label: "Physical Cargo Theft",
        description: "Criminals stole 4,800 units off the warehouse floor overnight.",
        isCorrect: false
      }
    ],

    recommendedActions: [
      {
        id: "act_fix_trigger_reset_status",
        label: "Reset Inventory Status to Available & Fix SQL Trigger WHERE Clause",
        description: "Execute SQL remediation script to set `status = 'AVAILABLE'` for all 4,820 verified units (restoring $340k online stock immediately), and rewrite the trigger to filter by unique serial number.",
        isCorrect: true
      },
      {
        id: "act_reorder_supplier",
        label: "Place Emergency $340k Re-order with Manufacturers",
        description: "Re-order 4,800 replacement units from factories assuming stock was destroyed.",
        isCorrect: false
      }
    ],

    correctCauseId: "cascading_trigger_quarantine",

    explanation: {
      verdictTitle: "Faulty SQL Return Trigger Quarantine Cascade (Database Defect)",
      whyText: "The inventory blackout was caused by an erroneous database trigger on returned merchandise that quarantined the entire warehouse aisle rather than the single returned unit.",
      problemRecap: "12 flagship electronics SKUs showed 'Sold Out' online for 9 days, costing $340,000 in unfulfilled consumer demand while warehouse shelves were full.",
      whatHappened: "A customer returned 1 open-box damaged television. When the intake operator selected 'DAMAGED_99', an automated SQL trigger executed with an overly broad clause, updating all 4,820 items in Aisle 14 to quarantined status.",
      rootCause: "The stored procedure executed `WHERE bin_aisle = NEW.bin_aisle` instead of `WHERE item_serial = NEW.item_serial`.",
      businessAction: "1. Run database remediation script to reset sellable status on all 4,820 verified pallet units, restoring online availability immediately.\n2. Fix the SQL trigger stored procedure to strictly filter by unique serial number.\n3. Add an automated safeguard alert when any database trigger updates >10 inventory rows simultaneously.",
      datasetInsight: "Reconciling physical WMS counts against ERP sellable inventory quickly exposed that the problem was a digital state discrepancy rather than a physical supply chain failure."
    },

    hints: [
      {
        level: 1,
        title: "Directional Clue",
        text: "Compare physical warehouse units on hand with the sellable quantity shown in the ERP database."
      },
      {
        level: 2,
        title: "Stronger Clue",
        text: "Look at the status code 'DAMAGED_99'. Why would all 12 SKUs share the exact same damage quarantine code?"
      },
      {
        level: 3,
        title: "Near-Answer Explanation",
        text: "A database trigger on returns updated all items in Aisle 14 instead of just the one damaged return, locking 4,820 pristine units."
      }
    ],

    csvData: `SKU,ProductName,Warehouse,Aisle,WMS_Physical_Stock,ERP_Sellable_Stock,StatusCode
ELEC-OLED-65,65-inch OLED 4K TV,Dallas Hub,Aisle-14,420,0,DAMAGED_99
ELEC-ANC-HEAD,Wireless ANC Headphones,Dallas Hub,Aisle-14,850,0,DAMAGED_99
ELEC-CON-GEN5,Next-Gen Gaming Console,Chicago Hub,Aisle-14,310,0,DAMAGED_99
ELEC-SND-BAR,Dolby Atmos Soundbar,Chicago Hub,Aisle-14,240,0,DAMAGED_99
APP-HOODIE-BLK,Classic Fleece Hoodie,Atlanta Hub,Aisle-03,2400,2400,AVAILABLE
HOME-AIR-FRY,Digital Air Fryer,Seattle Hub,Aisle-08,1200,1200,AVAILABLE`,

    columnDescriptions: {
      "SKU": "Stock keeping unit code",
      "ProductName": "Merchandise title",
      "Warehouse": "Regional distribution center hub",
      "Aisle": "Physical warehouse storage location",
      "WMS_Physical_Stock": "Laser barcode count of physical units on pallets",
      "ERP_Sellable_Stock": "Marketplace API available inventory for sale",
      "StatusCode": "Inventory quarantine / availability classification"
    },

    starterCode: `import pandas as pd

# 1. Compare physical WMS stock vs ERP sellable stock
df['Discrepancy'] = df['WMS_Physical_Stock'] - df['ERP_Sellable_Stock']
print("=== INVENTORY DISCREPANCY AUDIT ===")
print(df[['SKU', 'Warehouse', 'Aisle', 'WMS_Physical_Stock', 'ERP_Sellable_Stock', 'StatusCode', 'Discrepancy']])

# 2. Check which aisles have DAMAGED_99 status
print("\n=== QUARANTINE STATUS BY AISLE ===")
print(df[df['StatusCode'] == 'DAMAGED_99'][['Warehouse', 'Aisle', 'Discrepancy']].groupby(['Warehouse', 'Aisle']).sum())
`
  },
  ...BEGINNER_EXTRA_CASES
];
