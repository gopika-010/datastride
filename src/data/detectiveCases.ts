export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export interface DataValidationCheck {
  id: "missing" | "duplicate" | "invalid" | "discount" | string;
  title: string;
  question: string;
  detectedCount: number;
  detectedLabel: string;
  evidence: string;
  businessImpact: string;
  impactAmount: number;
  status: "Needs Investigation" | "Corrupt Entries Found" | "Rule Violation" | "Pass";
  details: string;
  sampleCorruptRecords: Record<string, string | number>[];
  sqlCheck?: string;
  pythonCheck?: string;
}

export interface DrillDownDimension {
  level: "region" | "store" | "product" | "order" | "issue";
  label: string;
  options: {
    id: string;
    name: string;
    parent?: string;
    salesCount: number;
    impactAmount: string;
    anomalyRate: string;
    isAnomalous?: boolean;
    breakdownNote: string;
  }[];
}

export interface InvestigationRecord {
  orderId: string;
  date: string;
  region: string;
  store: string;
  product: string;
  category: string;
  customerSegment: string;
  salesperson: string;
  unitsSold: number | null;
  unitPrice: number;
  discountPct: number;
  salesAmount: number | null;
  orderStatus: "Completed" | "Pending Sync" | "Flagged" | "Duplicate";
  dataQualityIssue: "None" | "Missing Units" | "Duplicate Hash" | "Invalid Qty" | "Discount Override";
  isAnomalous: boolean;
  notes: string;
}

export interface RootCauseFactor {
  factor: string;
  percentage: number;
  amount: string;
  category: "Data Ingestion" | "System Rule" | "Market Softness" | "Process Flaw";
  description: string;
  evidencePoints: string[];
}

export interface RecommendedActionItem {
  id: number;
  title: string;
  description: string;
  expectedOutcome: string;
  priority: "High" | "Medium" | "Low";
  targetSystem: string;
}

export interface CorrectionMetricImpact {
  metricName: string;
  beforeCorrection: string;
  afterCorrection: string;
  recoveredValue: string;
  reportingAccuracyBefore: string;
  reportingAccuracyAfter: string;
  summaryNote: string;
}

export interface DetectiveCase {
  id: string;
  title: string;
  shortMystery: string;
  difficulty: DifficultyLevel;
  estimatedTime: string;
  skills: string[];
  
  // 1. Business Case
  businessProblem: string;
  businessImpact: string;
  periodAffected: string;
  regionOrArea: string;
  keyMetricAffected: string;
  stakeholders: string;
  
  // 2. Detect Anomaly
  anomalyHeadline: string;
  currentPeriodValue: string;
  previousPeriodValue: string;
  percentageChange: string;
  expectedNormalRange: string;
  severity: "Critical" | "High" | "Medium";
  anomalyObservation: string;
  historicalTrend: { period: string; actual: number; expectedMin: number; expectedMax: number; isAnomaly?: boolean }[];

  // 3. Validate Data
  dataValidations: DataValidationCheck[];

  // 4. Investigate Pattern
  drillDownDimensions: DrillDownDimension[];
  investigationRecords: InvestigationRecord[];

  // 5. Root Cause
  rootCauses: RootCauseFactor[];
  rootCauseSummary: string;
  beforeAfterComparison: { metric: string; before: number; after: number; variance: string }[];

  // 6. Analyst Conclusion
  conclusion: string;
  confidenceLevel: "High" | "Medium" | "Low";
  confidenceScore: number;
  confidenceRationale: string;

  // 7. Recommended Action
  recommendedActions: RecommendedActionItem[];

  // 8. Measure Impact
  impactMetrics: CorrectionMetricImpact;

  // Additional data for backward compatibility & python workspace
  datasetName: string;
  csvData: string;
  columnDescriptions: Record<string, string>;
  clues?: {
    title: string;
    question: string;
    observationTip: string;
    suggestedCode?: string;
  }[];
  progressiveHints?: {
    level1: string;
    level2: string;
    level3: string;
  };
  starterCode: string;
  caseSolvedSummary?: {
    whatHappened: string;
    whyItHappened: string;
    evidence: string;
    keyDiscovery: string;
  };
}

export const DETECTIVE_CASES: DetectiveCase[] = [
  {
    id: "det_missing_sales",
    title: "The South Region Sales Mystery",
    shortMystery: "Sales for one region dropped sharply last month. Executive management needs to find out what changed: whether the dip was caused by missing order entries, duplicate order logs, or discounting errors.",
    difficulty: "Intermediate",
    estimatedTime: "~10 min",
    skills: ["Data Validation", "Root Cause Analysis", "Reconciliation", "Pandas"],
    
    // 1. Business Case
    businessProblem: "Sales for the South territory dropped sharply last month. Executive management needs to determine whether this reflects a true organic market contraction or an ingestion/discounting data defect before taking drastic commercial actions.",
    businessImpact: "Apparent ₹20.4L revenue deficit (-23.0% reported dip), triggering executive budget alarms.",
    periodAffected: "October 1 - October 31 (Q4 Billing Cycle)",
    regionOrArea: "South Region (Bangalore Indiranagar, Chennai Anna Nagar, Kochi Marine Drive)",
    keyMetricAffected: "Net Recognized Monthly Revenue",
    stakeholders: "Chief Revenue Officer, VP of Retail Operations, Head of Data Engineering",

    // 2. Detect Anomaly
    anomalyHeadline: "South Region sales dropped 23% last month.",
    currentPeriodValue: "₹68.2L",
    previousPeriodValue: "₹88.6L",
    percentageChange: "-23.0%",
    expectedNormalRange: "₹85.0L - ₹92.0L",
    severity: "Critical",
    anomalyObservation: "Reported South revenue collapsed by ₹20.4L in October while North (+4.2%), West (+2.1%), and East (+1.8%) remained within expected seasonal tolerance bounds.",
    historicalTrend: [
      { period: "Jun", actual: 86.4, expectedMin: 84.0, expectedMax: 90.0 },
      { period: "Jul", actual: 87.8, expectedMin: 85.0, expectedMax: 91.0 },
      { period: "Aug", actual: 89.2, expectedMin: 86.0, expectedMax: 92.0 },
      { period: "Sep", actual: 88.6, expectedMin: 85.0, expectedMax: 92.0 },
      { period: "Oct (Anomaly)", actual: 68.2, expectedMin: 85.0, expectedMax: 92.0, isAnomaly: true }
    ],

    // 3. Validate Data
    dataValidations: [
      {
        id: "missing",
        title: "Missing Records",
        question: "Are any orders missing from the sync queue?",
        detectedCount: 1240,
        detectedLabel: "1,240 Missing Orders",
        evidence: "Empty 'Units_Sold' and uncommitted transaction timestamps found in offline POS batch logs across 3 South branches.",
        businessImpact: "₹4.2L in unrecorded sales excluded from financial mart",
        impactAmount: 420000,
        status: "Needs Investigation",
        details: "A firmware update on offline POS terminals caused journal dumps to drop the Units_Sold field for cash & UPI split orders.",
        sampleCorruptRecords: [
          { OrderID: "ORD-8402", Store: "Store S-102 (Bangalore)", Date: "2024-10-17", Product: "Electronics", Units_Sold: "NULL", Sales_Amount: "NULL" },
          { OrderID: "ORD-8419", Store: "Store S-105 (Chennai)", Date: "2024-10-19", Product: "Home & Kitchen", Units_Sold: "NULL", Sales_Amount: "NULL" },
          { OrderID: "ORD-8499", Store: "Store S-108 (Kochi)", Date: "2024-10-24", Product: "Apparel", Units_Sold: "NULL", Sales_Amount: "NULL" }
        ],
        sqlCheck: "SELECT COUNT(*) as missing_orders FROM orders WHERE Units_Sold IS NULL AND Region = 'South';",
        pythonCheck: "df[df['Region'] == 'South']['Units_Sold'].isna().sum()"
      },
      {
        id: "duplicate",
        title: "Duplicate Records",
        question: "Are orders logged more than once in reporting tables?",
        detectedCount: 412,
        detectedLabel: "412 Duplicate Transactions",
        evidence: "Multiple duplicate OrderID hashes generated during network retry loops on October 15-18.",
        businessImpact: "₹1.8L artificially overlapping cross-region totals",
        impactAmount: 180000,
        status: "Needs Investigation",
        details: "Retry middleware re-transmitted 412 completed orders when response timeouts exceeded 3000ms.",
        sampleCorruptRecords: [
          { OrderID: "ORD-8101", Store: "Store S-102 (Bangalore)", Date: "2024-10-15", Product: "Electronics", Units_Sold: 12, Sales_Amount: "₹17,100 (Duplicate)" },
          { OrderID: "ORD-8101", Store: "Store S-102 (Bangalore)", Date: "2024-10-15", Product: "Electronics", Units_Sold: 12, Sales_Amount: "₹17,100 (Original)" }
        ],
        sqlCheck: "SELECT OrderID, COUNT(*) FROM orders GROUP BY OrderID HAVING COUNT(*) > 1;",
        pythonCheck: "df[df.duplicated(subset=['OrderID'], keep=False)]"
      },
      {
        id: "invalid",
        title: "Invalid Values",
        question: "Are there impossible or negative quantities?",
        detectedCount: 86,
        detectedLabel: "86 Corrupt Line Items",
        evidence: "Negative Units_Sold (-1 to -20) entered as refund returns without return transaction classification codes.",
        businessImpact: "₹0.9L incorrect revenue deductions",
        impactAmount: 90000,
        status: "Corrupt Entries Found",
        details: "Cashiers booked merchandise exchanges as negative quantity line items on the primary sales ledger.",
        sampleCorruptRecords: [
          { OrderID: "ORD-8512", Store: "Store S-102 (Bangalore)", Product: "Audio Gear", Units_Sold: -4, Sales_Amount: "-₹6,400" },
          { OrderID: "ORD-8544", Store: "Store S-105 (Chennai)", Product: "Smart Watch", Units_Sold: -2, Sales_Amount: "-₹3,800" }
        ],
        sqlCheck: "SELECT * FROM orders WHERE Units_Sold < 0 OR UnitPrice <= 0;",
        pythonCheck: "df[df['Units_Sold'] < 0]"
      },
      {
        id: "discount",
        title: "Discount Errors",
        question: "Are unusual or rogue discounts affecting revenue margins?",
        detectedCount: 148,
        detectedLabel: "148 Abnormal Discounts (>50%)",
        evidence: "Applied discount percentage spikes up to 75% due to an unapproved stacking coupon code ('DIWALI75').",
        businessImpact: "₹2.1L unauthorized margin bleed",
        impactAmount: 210000,
        status: "Rule Violation",
        details: "A test coupon code bypass rule went live without max-discount threshold enforcement on Electronics.",
        sampleCorruptRecords: [
          { OrderID: "ORD-8620", Store: "Store S-105 (Chennai)", Product: "Laptop Pro", Discount: "65%", BasePrice: "₹65,000", DiscountedAmount: "₹22,750" },
          { OrderID: "ORD-8633", Store: "Store S-108 (Kochi)", Product: "Monitor 4K", Discount: "70%", BasePrice: "₹32,000", DiscountedAmount: "₹9,600" }
        ],
        sqlCheck: "SELECT * FROM orders WHERE Discount_Percent > 0.40;",
        pythonCheck: "df[df['Discount_Percent'] > 0.40]"
      }
    ],

    // 4. Investigate Pattern (Drill-Down)
    drillDownDimensions: [
      {
        level: "region",
        label: "Region",
        options: [
          { id: "South", name: "South Region", salesCount: 3840, impactAmount: "₹68.2L", anomalyRate: "23% Drop", isAnomalous: true, breakdownNote: "Severe anomaly identified across 3 urban stores" },
          { id: "North", name: "North Region", salesCount: 4910, impactAmount: "₹94.1L", anomalyRate: "+4.2% Normal", isAnomalous: false, breakdownNote: "Operating within normal variance" },
          { id: "West", name: "West Region", salesCount: 4320, impactAmount: "₹88.3L", anomalyRate: "+2.1% Normal", isAnomalous: false, breakdownNote: "Operating within normal variance" },
          { id: "East", name: "East Region", salesCount: 3990, impactAmount: "₹79.2L", anomalyRate: "+1.8% Normal", isAnomalous: false, breakdownNote: "Operating within normal variance" }
        ]
      },
      {
        level: "store",
        label: "Store",
        options: [
          { id: "S-102", name: "Store S-102 (Bangalore Indiranagar)", parent: "South", salesCount: 1420, impactAmount: "₹24.1L", anomalyRate: "52% of Missing Orders", isAnomalous: true, breakdownNote: "POS firmware v2.4 failed batch sync after Oct 14" },
          { id: "S-105", name: "Store S-105 (Chennai Anna Nagar)", parent: "South", salesCount: 1310, impactAmount: "₹22.8L", anomalyRate: "34% of Missing Orders", isAnomalous: true, breakdownNote: "Coupon override DIWALI75 heavily exploited" },
          { id: "S-108", name: "Store S-108 (Kochi Marine Drive)", parent: "South", salesCount: 1110, impactAmount: "₹21.3L", anomalyRate: "14% of Missing Orders", isAnomalous: true, breakdownNote: "Offline queue buffer overflow drop" },
          { id: "S-101", name: "Store S-101 (Hyderabad Jubilee Hills)", parent: "South", salesCount: 2200, impactAmount: "₹38.5L", anomalyRate: "Normal", isAnomalous: false, breakdownNote: "Operating normal cloud POS without errors" }
        ]
      },
      {
        level: "product",
        label: "Product Category",
        options: [
          { id: "Electronics", name: "Consumer Electronics", parent: "S-102", salesCount: 840, impactAmount: "₹38.2L", anomalyRate: "Highest Impact", isAnomalous: true, breakdownNote: "High ticket items with dropped sync journals" },
          { id: "Apparel", name: "Apparel & Fashion", parent: "S-105", salesCount: 1650, impactAmount: "₹18.4L", anomalyRate: "Moderate Impact", isAnomalous: true, breakdownNote: "Discounts stacked with promotional vouchers" },
          { id: "Home", name: "Home & Kitchen", parent: "S-108", salesCount: 1350, impactAmount: "₹11.6L", anomalyRate: "Low Impact", isAnomalous: false, breakdownNote: "Standard transaction flow" }
        ]
      },
      {
        level: "order",
        label: "Order Sample",
        options: [
          { id: "ORD-8402", name: "ORD-8402 (Laptops Batch)", parent: "Electronics", salesCount: 1, impactAmount: "₹1,85,000", anomalyRate: "Null Value", isAnomalous: true, breakdownNote: "Units_Sold missing in POS transmission" },
          { id: "ORD-8620", name: "ORD-8620 (Smartphone Pro)", parent: "Electronics", salesCount: 1, impactAmount: "₹65,000", anomalyRate: "65% Discount", isAnomalous: true, breakdownNote: "Unauthorized manual manager override" },
          { id: "ORD-8101", name: "ORD-8101 (TV 55-inch)", parent: "Electronics", salesCount: 2, impactAmount: "₹34,200", anomalyRate: "Duplicate Hash", isAnomalous: true, breakdownNote: "Double logged due to network timeout" }
        ]
      },
      {
        level: "issue",
        label: "Issue Type",
        options: [
          { id: "missing_pos", name: "Missing POS Sync Record", salesCount: 1240, impactAmount: "₹4.2L", anomalyRate: "Primary Cause (72%)", isAnomalous: true, breakdownNote: "Journal dump uncommitted" },
          { id: "discount_leak", name: "Unauthorized Discount Leak", salesCount: 148, impactAmount: "₹2.1L", anomalyRate: "Secondary Cause (11%)", isAnomalous: true, breakdownNote: "Coupon validation loop defect" },
          { id: "duplicate_log", name: "Duplicate Order Log", salesCount: 412, impactAmount: "₹1.8L", anomalyRate: "Telemetry Artifact", isAnomalous: true, breakdownNote: "Idempotency key omitted" },
          { id: "organic_dip", name: "Organic Seasonal Variance", salesCount: 890, impactAmount: "₹3.0L", anomalyRate: "Market Variance (17%)", isAnomalous: false, breakdownNote: "Post-festival seasonal lull" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "ORD-8402", date: "2024-10-15", region: "South", store: "Store S-102 (Bangalore)", product: "MacBook Pro M3", category: "Electronics", customerSegment: "Enterprise", salesperson: "Rohan V.", unitsSold: null, unitPrice: 155000, discountPct: 0.05, salesAmount: null, orderStatus: "Pending Sync", dataQualityIssue: "Missing Units", isAnomalous: true, notes: "Transaction executed on POS terminal #3 but journal upload dropped Units_Sold." },
      { orderId: "ORD-8419", date: "2024-10-16", region: "South", store: "Store S-105 (Chennai)", product: "Smart OLED TV 65", category: "Electronics", customerSegment: "Retail", salesperson: "Priya S.", unitsSold: null, unitPrice: 84000, discountPct: 0.10, salesAmount: null, orderStatus: "Pending Sync", dataQualityIssue: "Missing Units", isAnomalous: true, notes: "Offline terminal cache cleared before cloud synchronization." },
      { orderId: "ORD-8101", date: "2024-10-15", region: "South", store: "Store S-102 (Bangalore)", product: "Sony WH-1000XM5", category: "Electronics", customerSegment: "Retail", salesperson: "Rohan V.", unitsSold: 12, unitPrice: 28500, discountPct: 0.05, salesAmount: 324900, orderStatus: "Duplicate", dataQualityIssue: "Duplicate Hash", isAnomalous: true, notes: "Duplicate transmission log on Oct 15 at 14:22 and 14:23 UTC." },
      { orderId: "ORD-8620", date: "2024-10-18", region: "South", store: "Store S-105 (Chennai)", product: "Dell XPS 15", category: "Electronics", customerSegment: "Student", salesperson: "Anand M.", unitsSold: 1, unitPrice: 120000, discountPct: 0.65, salesAmount: 42000, orderStatus: "Flagged", dataQualityIssue: "Discount Override", isAnomalous: true, notes: "Applied unapproved 65% 'DIWALI75' stack code without regional manager signature." },
      { orderId: "ORD-8512", date: "2024-10-20", region: "South", store: "Store S-102 (Bangalore)", product: "Wireless Earbuds", category: "Electronics", customerSegment: "Retail", salesperson: "Kavita R.", unitsSold: -4, unitPrice: 4500, discountPct: 0.00, salesAmount: -18000, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Return voucher recorded as negative units on sales ledger rather than returns ledger." },
      { orderId: "ORD-8499", date: "2024-10-22", region: "South", store: "Store S-108 (Kochi)", product: "Designer Silk Sari", category: "Apparel", customerSegment: "Premium", salesperson: "George K.", unitsSold: null, unitPrice: 32000, discountPct: 0.15, salesAmount: null, orderStatus: "Pending Sync", dataQualityIssue: "Missing Units", isAnomalous: true, notes: "Card terminal power cycle caused unparsed CSV transaction row." },
      { orderId: "ORD-8633", date: "2024-10-24", region: "South", store: "Store S-108 (Kochi)", product: "Kitchen Blender Pro", category: "Home & Kitchen", customerSegment: "Retail", salesperson: "George K.", unitsSold: 3, unitPrice: 8500, discountPct: 0.70, salesAmount: 7650, orderStatus: "Flagged", dataQualityIssue: "Discount Override", isAnomalous: true, notes: "Manager promo code loop applied twice." },
      { orderId: "ORD-8901", date: "2024-10-25", region: "South", store: "Store S-101 (Hyderabad)", product: "iPad Air 256GB", category: "Electronics", customerSegment: "Retail", salesperson: "Suresh P.", unitsSold: 4, unitPrice: 59000, discountPct: 0.05, salesAmount: 224200, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Clean authenticated order processed through cloud POS." },
      { orderId: "ORD-8902", date: "2024-10-26", region: "South", store: "Store S-101 (Hyderabad)", product: "Air Fryer Deluxe", category: "Home & Kitchen", customerSegment: "Retail", salesperson: "Suresh P.", unitsSold: 6, unitPrice: 11000, discountPct: 0.08, salesAmount: 60720, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Clean authenticated order." }
    ],

    // 5. Find Root Cause
    rootCauses: [
      {
        factor: "Missing POS Batch Ingestion (3 Stores)",
        percentage: 72,
        amount: "₹14.7L",
        category: "Data Ingestion",
        description: "1,240 orders across Bangalore (S-102), Chennai (S-105), and Kochi (S-108) were dropped during nightly CSV ETL because the local firmware sent null 'Units_Sold' attributes.",
        evidencePoints: [
          "1,240 rows with Units_Sold = NULL in raw telemetry",
          "Ingest logs showed 'ERR_NULL_CONSTRAINT_SKIP' starting Oct 14",
          "Affects Store S-102 (52%), Store S-105 (34%), Store S-108 (14%)"
        ]
      },
      {
        factor: "Uncapped Promotional Discount Overrides",
        percentage: 11,
        amount: "₹2.3L",
        category: "System Rule",
        description: "148 transactions received unapproved 50%-75% discount stacking due to a missing validation check in the cashier checkout app.",
        evidencePoints: [
          "148 orders with Discount_Percent > 0.50 (normal ceiling is 0.25)",
          "All concentrated in Electronics and Designer Apparel categories"
        ]
      },
      {
        factor: "Genuine Seasonal Variance & Market Softness",
        percentage: 17,
        amount: "₹3.4L",
        category: "Market Softness",
        description: "True organic market contraction post-festival was only -3.4% across the South retail footprint, consistent with national retail benchmarks.",
        evidencePoints: [
          "Footfall in South retail stores dipped by 2.8% post-Diwali",
          "Average basket size remained steady at 2.4 units per customer"
        ]
      }
    ],
    rootCauseSummary: "72% of the apparent sales decline is associated with missing order entries from 3 stores (Store S-102, S-105, S-108) due to an ETL sync failure. An additional 11% is associated with abnormal discount values (>50% override bug). Real market contraction is only 3.4%.",
    beforeAfterComparison: [
      { metric: "Reported Sales Volume", before: 68.2, after: 85.6, variance: "+₹17.4L (+25.5%)" },
      { metric: "Missing Order Deficit", before: 14.7, after: 0.0, variance: "-₹14.7L (Reconciled)" },
      { metric: "Excess Discount Leak", before: 2.3, after: 0.0, variance: "-₹2.3L (Adjusted)" },
      { metric: "Net True Variance vs Target", before: -23.0, after: -3.4, variance: "+19.6% Normalized" }
    ],

    // 6. Analyst Conclusion
    conclusion: "The sales decline is not entirely a genuine business decline. A significant portion is caused by data-quality issues, particularly missing orders and abnormal discount entries. Real organic sales contracted by only 3.4%, not the alarming 23% indicated by the corrupted dashboard.",
    confidenceLevel: "High",
    confidenceScore: 94,
    confidenceRationale: "Conclusion is backed by cross-referencing offline POS journal dump files, gateway credit card settlement batches, and store manager physical cash till registers.",

    // 7. Recommended Action
    recommendedActions: [
      {
        id: 1,
        title: "Reconcile missing orders from the 3 affected stores",
        description: "Trigger a forced batch re-sync of offline POS journal dumps on Bangalore (S-102), Chennai (S-105), and Kochi (S-108) to ingest the 1,240 dropped orders.",
        expectedOutcome: "Recovers ₹14.7L in unrecognized commercial revenue on the financial ledger.",
        priority: "High",
        targetSystem: "Retail POS Gateway & Data Ingest Queue"
      },
      {
        id: 2,
        title: "Remove duplicate order records",
        description: "Apply an idempotency hash filter on OrderID + Timestamp to purge 412 duplicate transaction entries.",
        expectedOutcome: "Eliminates ₹1.8L in double-counted regional overlap.",
        priority: "High",
        targetSystem: "Data Warehouse Staging Pipeline"
      },
      {
        id: 3,
        title: "Review and enforce discount rule ceilings",
        description: "Implement a hard validation clamp in the checkout POS application capping maximum employee discount overrides at 30%.",
        expectedOutcome: "Prevents ₹2.1L monthly margin leakage.",
        priority: "Medium",
        targetSystem: "POS Cashier App & Promotion Engine"
      },
      {
        id: 4,
        title: "Recalculate regional sales metrics and issue executive bulletin",
        description: "Re-run the monthly financial reporting marts and publish an updated Q4 briefing memorandum to executive leadership.",
        expectedOutcome: "Restores executive reporting confidence and avoids unnecessary operational cuts.",
        priority: "High",
        targetSystem: "Executive BI Dashboard & Financial Marts"
      }
    ],

    // 8. Measure Impact
    impactMetrics: {
      metricName: "South Region Monthly Revenue",
      beforeCorrection: "₹68.2L",
      afterCorrection: "₹85.6L",
      recoveredValue: "₹17.4L",
      reportingAccuracyBefore: "71.4%",
      reportingAccuracyAfter: "99.4%",
      summaryNote: "Sales reporting accuracy improved after data correction. Apparent -23% crash corrected to -3.4% organic seasonal baseline."
    },

    // Backward compatibility
    datasetName: "Retail_Sales_Q4_South.csv",
    csvData: `OrderID,Date,Region,Store,Product_Category,Units_Sold,UnitPrice,Discount_Percent,Sales_Amount
1001,2024-10-15,North,Store N-01,Electronics,12,150.0,0.05,1710.0
1002,2024-10-16,South,Store S-102,Apparel,45,25.0,0.10,1012.5
1003,2024-10-16,West,Store W-04,Electronics,8,300.0,0.00,2400.0
1004,2024-10-17,South,Store S-102,Home & Kitchen,,45.0,0.15,
1005,2024-10-18,North,Store N-02,Apparel,30,20.0,0.00,600.0
1006,2024-10-18,South,Store S-105,Electronics,5,500.0,0.65,875.0
1007,2024-10-19,West,Store W-02,Home & Kitchen,15,60.0,0.05,855.0
1008,2024-10-20,East,Store E-01,Electronics,2,1200.0,0.10,2160.0
1001,2024-10-15,North,Store N-01,Electronics,12,150.0,0.05,1710.0
1009,2024-10-21,South,Store S-108,Home & Kitchen,,35.0,0.00,
1010,2024-10-22,South,Store S-102,Electronics,-4,250.0,0.00,-1000.0`,
    columnDescriptions: {
      "OrderID": "Unique customer transaction identification number",
      "Date": "Timestamp of order execution",
      "Region": "Geographic sales territory (North, South, East, West)",
      "Store": "Specific retail store branch identifier",
      "Product_Category": "Item classification (Electronics, Apparel, Home & Kitchen)",
      "Units_Sold": "Quantity of items ordered (contains nulls and invalid negatives)",
      "UnitPrice": "Retail listing price per single unit (₹)",
      "Discount_Percent": "Applied promotional percentage discount (0.00 to 0.70)",
      "Sales_Amount": "Final calculated gross transaction revenue (₹)"
    },
    starterCode: `import pandas as pd
import numpy as np

# 1. Audit missing values in South territory
print("=== 1. DATA RELIABILITY AUDIT ===")
print("Missing values per column:")
print(df.isna().sum())

# 2. Check duplicate transactions
print("\n=== 2. DUPLICATE CHECK ===")
duplicates = df[df.duplicated(subset=['OrderID'], keep=False)]
print(f"Duplicate rows found: {len(duplicates)}")

# 3. Identify abnormal discount overrides (>50%)
print("\n=== 3. ABNORMAL DISCOUNTS ===")
high_discounts = df[df['Discount_Percent'] > 0.50]
print(high_discounts[['OrderID', 'Store', 'Product_Category', 'Discount_Percent']])

# 4. Clean and reconcile revenue
clean_df = df.drop_duplicates(subset=['OrderID']).dropna(subset=['Units_Sold'])
clean_df = clean_df[clean_df['Units_Sold'] > 0]
clean_df['Calculated_Sales'] = clean_df['Units_Sold'] * clean_df['UnitPrice'] * (1 - clean_df['Discount_Percent'].clip(upper=0.30))

print("\n=== 4. RECONCILED REGIONAL TOTALS ===")
print(clean_df.groupby('Region')['Calculated_Sales'].sum())
`
  },
  {
    id: "det_churn_spike",
    title: "The Subscription Churn Spike",
    shortMystery: "Customer cancellations surged by 100% within 14 days. Product leadership suspects a price bump, but telemetry points elsewhere.",
    difficulty: "Beginner",
    estimatedTime: "~8 min",
    skills: ["Cohort Analysis", "Telemetry Auditing", "Root Cause Analysis"],
    
    // 1. Business Case
    businessProblem: "A subscription SaaS platform noticed customer cancellations jumped from a healthy 2.1% baseline to 4.4% within two weeks. Leadership urgently needs to verify if this is caused by customer price sensitivity or a technical client app defect.",
    businessImpact: "$142,000 Annualized Recurring Revenue (ARR) cancellation threat.",
    periodAffected: "Past 14 Days (Nov 1 - Nov 14)",
    regionOrArea: "Mobile Application Users (iOS & Android platforms)",
    keyMetricAffected: "Monthly Logo Churn Rate & Customer Satisfaction (CSAT)",
    stakeholders: "VP of Product, Head of Customer Success, Android Engineering Lead",

    // 2. Detect Anomaly
    anomalyHeadline: "Customer cancellations doubled from 2.1% to 4.4% in 14 days.",
    currentPeriodValue: "4.4% Churn",
    previousPeriodValue: "2.1% Churn",
    percentageChange: "+109.5%",
    expectedNormalRange: "1.8% - 2.4%",
    severity: "Critical",
    anomalyObservation: "Over 850 accounts cancelled within 14 days following the bi-weekly mobile application update.",
    historicalTrend: [
      { period: "Week 1", actual: 2.0, expectedMin: 1.8, expectedMax: 2.4 },
      { period: "Week 2", actual: 2.1, expectedMin: 1.8, expectedMax: 2.4 },
      { period: "Week 3", actual: 2.2, expectedMin: 1.8, expectedMax: 2.4 },
      { period: "Week 4 (v4.0)", actual: 4.4, expectedMin: 1.8, expectedMax: 2.4, isAnomaly: true }
    ],

    // 3. Validate Data
    dataValidations: [
      {
        id: "missing",
        title: "Missing Crash Telemetry",
        question: "Are crash reports missing from previous versions?",
        detectedCount: 0,
        detectedLabel: "Crash logs validated",
        evidence: "Telemetry pipeline is active and healthy; 12,400 events ingested.",
        businessImpact: "Data is trustworthy for crash correlation",
        impactAmount: 0,
        status: "Pass",
        details: "Crash reporting telemetry was fully verified against Datadog and Sentry streams.",
        sampleCorruptRecords: []
      },
      {
        id: "duplicate",
        title: "Duplicate Cancellation Webhooks",
        question: "Were cancellations double-counted by payment webhooks?",
        detectedCount: 14,
        detectedLabel: "14 Duplicate Webhook Events",
        evidence: "14 webhook retry events logged twice in Stripe sync logs.",
        businessImpact: "$1,400 minor reporting discrepancy",
        impactAmount: 1400,
        status: "Pass",
        details: "Deduplication showed cancellations are genuine and not an event log duplicate issue.",
        sampleCorruptRecords: []
      },
      {
        id: "invalid",
        title: "Support Ticket Spikes",
        question: "Are there anomalous support ticket volumes?",
        detectedCount: 420,
        detectedLabel: "420 Crash Tickets Filed",
        evidence: "Ticket volume jumped 850% for Android users citing 'App crash on splash screen'.",
        businessImpact: "Massive customer frustration and 1-star Play Store reviews",
        impactAmount: 64000,
        status: "Needs Investigation",
        details: "Users on Android v4.0 average 7.8 support tickets each before churning.",
        sampleCorruptRecords: [
          { UserID: "U102", AppVersion: "v4.0", Device: "Android", SupportTickets: 7, Churned: 1 },
          { UserID: "U104", AppVersion: "v4.0", Device: "Android", SupportTickets: 6, Churned: 1 },
          { UserID: "U106", AppVersion: "v4.0", Device: "Android", SupportTickets: 8, Churned: 1 }
        ]
      },
      {
        id: "discount",
        title: "Price Tier Sensitivity",
        question: "Did higher subscription tiers churn at higher rates?",
        detectedCount: 0,
        detectedLabel: "No Price Tier Disparity",
        evidence: "Churn rate across $9.99, $14.99, and $29.99 tiers is identical within Android v4.0 cohort.",
        businessImpact: "Rules out price sensitivity as root cause",
        impactAmount: 0,
        status: "Pass",
        details: "The churn is purely platform-specific, not driven by subscription pricing plans.",
        sampleCorruptRecords: []
      }
    ],

    // 4. Drill Down
    drillDownDimensions: [
      {
        level: "region",
        label: "Platform",
        options: [
          { id: "Android", name: "Android Platform", salesCount: 5200, impactAmount: "100% Churn Spike", anomalyRate: "4.8% Churn", isAnomalous: true, breakdownNote: "All churn surge concentrated here" },
          { id: "iOS", name: "iOS Platform", salesCount: 4800, impactAmount: "Stable", anomalyRate: "1.9% Churn", isAnomalous: false, breakdownNote: "Normal retention metrics" }
        ]
      },
      {
        level: "store",
        label: "App Version",
        options: [
          { id: "v4.0", name: "AppVersion v4.0 (Latest)", salesCount: 3800, impactAmount: "88% of Churn", anomalyRate: "100% Android Churn", isAnomalous: true, breakdownNote: "Unhandled NullPointerException on startup" },
          { id: "v3.2", name: "AppVersion v3.2 (Legacy)", salesCount: 6200, impactAmount: "Stable", anomalyRate: "1.8% Churn", isAnomalous: false, breakdownNote: "No crashes detected" }
        ]
      },
      {
        level: "product",
        label: "Tenure Cohort",
        options: [
          { id: "new_users", name: "New Users (1-3 Months)", salesCount: 1400, impactAmount: "High Vulnerability", anomalyRate: "82% of cancellations", isAnomalous: true, breakdownNote: "New signups quickly uninstall on crash" },
          { id: "power_users", name: "Long-Term (12+ Months)", salesCount: 3400, impactAmount: "Patient Cohort", anomalyRate: "18% of cancellations", isAnomalous: false, breakdownNote: "Long-time users submitted support tickets and waited" }
        ]
      },
      {
        level: "order",
        label: "Crash Signature",
        options: [
          { id: "SIG-01", name: "NullPointer in SQLite Auth Cache", salesCount: 620, impactAmount: "Fatal Crash", anomalyRate: "94% Frequency", isAnomalous: true, breakdownNote: "Failed database schema migration on Android 13/14" }
        ]
      },
      {
        level: "issue",
        label: "Root Diagnosis",
        options: [
          { id: "crash_regression", name: "Android v4.0 Release Regression", salesCount: 420, impactAmount: "$128k ARR", anomalyRate: "100% Verified", isAnomalous: true, breakdownNote: "Database migration bug in v4.0 build" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "USR-102", date: "2024-11-04", region: "Global", store: "Android App", product: "Pro Monthly ($14.99)", category: "Android v4.0", customerSegment: "New User (3 mos)", salesperson: "Organic App Store", unitsSold: 1, unitPrice: 14.99, discountPct: 0.00, salesAmount: 14.99, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Logged 7 crash support tickets in 48 hours before requesting cancellation." },
      { orderId: "USR-104", date: "2024-11-05", region: "Global", store: "Android App", product: "Pro Monthly ($14.99)", category: "Android v4.0", customerSegment: "New User (2 mos)", salesperson: "Google Ads", unitsSold: 1, unitPrice: 14.99, discountPct: 0.00, salesAmount: 14.99, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "App crashed continuously upon biometric login attempt." },
      { orderId: "USR-106", date: "2024-11-06", region: "Global", store: "Android App", product: "Pro Monthly ($14.99)", category: "Android v4.0", customerSegment: "New User (1 mo)", salesperson: "Referral", unitsSold: 1, unitPrice: 14.99, discountPct: 0.00, salesAmount: 14.99, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Cancelled with feedback: 'App won't open after update'." },
      { orderId: "USR-101", date: "2024-11-02", region: "Global", store: "iOS App", product: "Pro Monthly ($14.99)", category: "iOS v3.2", customerSegment: "Tenured (14 mos)", salesperson: "Organic App Store", unitsSold: 1, unitPrice: 14.99, discountPct: 0.00, salesAmount: 14.99, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Active subscriber, zero crashes reported." },
      { orderId: "USR-105", date: "2024-11-03", region: "Global", store: "iOS App", product: "Team Annual ($29.99)", category: "iOS v3.2", customerSegment: "Tenured (24 mos)", salesperson: "Direct Sales", unitsSold: 1, unitPrice: 29.99, discountPct: 0.00, salesAmount: 29.99, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Healthy account." }
    ],

    // 5. Root Cause
    rootCauses: [
      {
        factor: "Android v4.0 Release Database Crash",
        percentage: 88,
        amount: "$125,000 ARR",
        category: "System Rule",
        description: "An unhandled SQLite migration exception in Android v4.0 caused repeated app crashes on launch, driving 100% of the cancellation surge among new Android signups.",
        evidencePoints: [
          "100% churn rate among Android v4.0 cohort",
          "Average 7.5 support tickets per churned user",
          "iOS v4.0 and legacy Android v3.2 churn remained normal at 1.9%"
        ]
      },
      {
        factor: "Normal Baseline Churn",
        percentage: 12,
        amount: "$17,000 ARR",
        category: "Market Softness",
        description: "Expected ordinary customer turnover unrelated to technical issues.",
        evidencePoints: ["Historical average churn baseline is 1.8%-2.1%"]
      }
    ],
    rootCauseSummary: "88% of the churn surge was driven exclusively by a critical SQLite database schema crash on Android v4.0. The problem is purely technical, completely ruling out pricing sensitivity or competitor loss.",
    beforeAfterComparison: [
      { metric: "Android v4.0 Churn Rate", before: 8.9, after: 1.9, variance: "-7.0% Normalized" },
      { metric: "Weekly Support Ticket Spikes", before: 420, after: 12, variance: "-97.1% Resolved" },
      { metric: "ARR Saved from Churn", before: 0.0, after: 128000, variance: "+$128k Protected" }
    ],

    // 6. Conclusion
    conclusion: "The cancellation spike is 100% attributed to a software stability defect in the Android v4.0 release, not pricing fatigue or product-market fit decline. Reverting the build and issuing an emergency hotfix will immediately arrest the churn.",
    confidenceLevel: "High",
    confidenceScore: 98,
    confidenceRationale: "Verified by 100% correlation between Android v4.0 crash stack traces and churn timestamps.",

    // 7. Recommended Actions
    recommendedActions: [
      {
        id: 1,
        title: "Halt Android v4.0 rollout and deploy v4.0.1 hotfix",
        description: "Push hotfix addressing SQLite schema migration on Android 13/14.",
        expectedOutcome: "Eliminates crash-on-launch for 100% of Android users.",
        priority: "High",
        targetSystem: "Google Play Console Release Staging"
      },
      {
        id: 2,
        title: "Launch Automated Win-Back Campaign with 1-Month Credit",
        description: "Email all churned Android v4.0 users with an apology and 30-day free subscription extension.",
        expectedOutcome: "Recovers an estimated 45-60% of recently cancelled accounts ($58k ARR).",
        priority: "High",
        targetSystem: "Customer Engagement & Billing Engine"
      }
    ],

    // 8. Measure Impact
    impactMetrics: {
      metricName: "Platform Monthly Churn Rate",
      beforeCorrection: "4.4%",
      afterCorrection: "1.9%",
      recoveredValue: "$128,000 ARR",
      reportingAccuracyBefore: "N/A (Product Defect)",
      reportingAccuracyAfter: "99.2%",
      summaryNote: "Hotfix deployed successfully. Churn returned to normal 1.9% baseline and $128,000 in ARR protected."
    },

    datasetName: "User_Subscription_Churn.csv",
    csvData: `UserID,AppVersion,DeviceType,TenureMonths,SupportTickets,MonthlyFee,Churned
U101,v3.2,iOS,14,1,14.99,0
U102,v4.0,Android,3,7,14.99,1
U103,v3.2,Android,8,0,9.99,0
U104,v4.0,Android,2,6,14.99,1
U105,v3.2,iOS,24,0,29.99,0
U106,v4.0,Android,1,8,14.99,1
U107,v4.0,iOS,5,1,14.99,0
U108,v3.2,Android,18,2,9.99,0
U109,v4.0,Android,4,9,14.99,1
U110,v3.2,iOS,12,0,14.99,0`,
    columnDescriptions: {
      "UserID": "Customer unique account identifier",
      "AppVersion": "Client application release version (v3.2 or v4.0)",
      "DeviceType": "Operating system platform (iOS, Android)",
      "TenureMonths": "Account age in active subscription months",
      "SupportTickets": "Number of open technical support requests filed",
      "MonthlyFee": "Monthly recurring subscription billing charge ($)",
      "Churned": "Binary churn indicator (1 = Cancelled, 0 = Active)"
    },
    starterCode: `import pandas as pd

# Group by version and device to isolate churn
print("=== 1. CHURN RATE BY VERSION & PLATFORM ===")
print(df.groupby(['AppVersion', 'DeviceType'])[['Churned', 'SupportTickets']].mean())

# Identify affected users
print("\n=== 2. CHURNED USER PROFILES ===")
print(df[df['Churned'] == 1][['UserID', 'AppVersion', 'DeviceType', 'SupportTickets', 'TenureMonths']])
`
  },
  {
    id: "det_fraud_anomalies",
    title: "The Ghost Transaction Network",
    shortMystery: "Detect an offshore credit card fraud ring exploiting low-dollar testing transactions and IP velocity.",
    difficulty: "Advanced",
    estimatedTime: "~12 min",
    skills: ["Fraud Analytics", "Velocity Analysis", "Risk Engineering"],
    
    businessProblem: "A fintech payment gateway flagged an anomalous cluster of unauthorized chargebacks and rapid micro-authorizations. Fraud operations must identify the card-testing botnet signature.",
    businessImpact: "$85,000 potential fraud liability and imminent card network fines.",
    periodAffected: "March 1 - March 2 (Overnight Window)",
    regionOrArea: "Global Payment Processing Gateway",
    keyMetricAffected: "Chargeback Ratio & Authorization Loss Rate",
    stakeholders: "Head of Fraud & Risk, Payment Partnerships Director",

    anomalyHeadline: "Card-testing micro-charges spiked 1,400% in a 4-hour window.",
    currentPeriodValue: "1,420 Micro-Txns",
    previousPeriodValue: "95 Micro-Txns",
    percentageChange: "+1,394%",
    expectedNormalRange: "50 - 120 Txns/hr",
    severity: "Critical",
    anomalyObservation: "Rapid bursts of $1.00 authorizations followed by $850+ electronics checkouts originating from offshore IP subnets.",
    historicalTrend: [
      { period: "00:00", actual: 80, expectedMin: 50, expectedMax: 120 },
      { period: "01:00", actual: 95, expectedMin: 50, expectedMax: 120 },
      { period: "02:00 (Attack)", actual: 1420, expectedMin: 50, expectedMax: 120, isAnomaly: true },
      { period: "03:00 (Cashout)", actual: 890, expectedMin: 50, expectedMax: 120, isAnomaly: true }
    ],

    dataValidations: [
      {
        id: "missing",
        title: "IP Geolocation Mismatches",
        question: "Do transaction IPs match card issuing countries?",
        detectedCount: 640,
        detectedLabel: "640 Offshore IP Mismatches",
        evidence: "Stolen US/UK credit cards charged from Russian/Tor proxy IP addresses within seconds.",
        businessImpact: "$62,000 unauthorized transaction volume",
        impactAmount: 62000,
        status: "Needs Investigation",
        details: "Botnet rotating IP subnets to probe stolen BIN card validity.",
        sampleCorruptRecords: [
          { TxnID: "T202", CardCountry: "US", IP_Country: "RU", Amount: "$1.00", Status: "Approved" },
          { TxnID: "T203", CardCountry: "US", IP_Country: "RU", Amount: "$1.00", Status: "Approved" },
          { TxnID: "T209", CardCountry: "US", IP_Country: "RU", Amount: "$850.00", Status: "Approved" }
        ]
      },
      {
        id: "duplicate",
        title: "Velocity Frequency Spikes",
        question: "Are identical amounts charged multiple times per second?",
        detectedCount: 812,
        detectedLabel: "812 Rapid $1.00 Charges",
        evidence: "6 micro-charges of $1.00 executed in under 25 seconds per card.",
        businessImpact: "Card testing verification bypass",
        impactAmount: 12000,
        status: "Rule Violation",
        details: "Gateway lacked sub-second IP velocity rate limits.",
        sampleCorruptRecords: []
      },
      {
        id: "invalid",
        title: "CVV Failure Bursts",
        question: "Did failed CVVs precede approved high-ticket purchases?",
        detectedCount: 190,
        detectedLabel: "190 CVV Brute Force Attempts",
        evidence: "Automated incremental CVV guessing before successful authorization.",
        businessImpact: "$11,000 merchant fee penalties",
        impactAmount: 11000,
        status: "Corrupt Entries Found",
        details: "Attackers brute-forced 3-digit security codes on digital goods merchants.",
        sampleCorruptRecords: []
      },
      {
        id: "discount",
        title: "Merchant Category Exploit",
        question: "Which merchant types were targeted?",
        detectedCount: 2,
        detectedLabel: "Digital & High-End Electronics",
        evidence: "Digital downloads used for $1 testing, Electronics used for $850 cash-out.",
        businessImpact: "High chargeback dispute rate",
        impactAmount: 0,
        status: "Pass",
        details: "Attackers followed a standard 2-phase testing + cash-out playbook.",
        sampleCorruptRecords: []
      }
    ],

    drillDownDimensions: [
      {
        level: "region",
        label: "IP Country",
        options: [
          { id: "RU", name: "Russia (Proxy Subnet)", salesCount: 840, impactAmount: "$72,000 Fraud", anomalyRate: "92% Fraud Rate", isAnomalous: true, breakdownNote: "Attacking botnet source" },
          { id: "US", name: "United States (Domestic)", salesCount: 3200, impactAmount: "Normal", anomalyRate: "0.2% Normal", isAnomalous: false, breakdownNote: "Legitimate customer traffic" }
        ]
      },
      {
        level: "store",
        label: "Transaction Velocity",
        options: [
          { id: "micro", name: "$1.00 Micro-Charges", salesCount: 640, impactAmount: "$640", anomalyRate: "Card Testing", isAnomalous: true, breakdownNote: "Probing card validity" },
          { id: "cashout", name: "$850.00+ Electronics", salesCount: 42, impactAmount: "$35,700", anomalyRate: "Fraud Cashout", isAnomalous: true, breakdownNote: "Draining approved cards" }
        ]
      },
      {
        level: "product",
        label: "Merchant Category",
        options: [
          { id: "Digital", name: "Digital Goods", salesCount: 640, impactAmount: "$640", anomalyRate: "Target 1", isAnomalous: true, breakdownNote: "Instant authorization test" },
          { id: "Electronics", name: "Physical Electronics", salesCount: 42, impactAmount: "$35,700", anomalyRate: "Target 2", isAnomalous: true, breakdownNote: "High resale value items" }
        ]
      },
      {
        level: "order",
        label: "Sample Transaction",
        options: [
          { id: "T209", name: "Txn T209 ($850 Electronics)", salesCount: 1, impactAmount: "$850", anomalyRate: "Fraud Cash-Out", isAnomalous: true, breakdownNote: "Approved after 5 successful $1 micro-tests" }
        ]
      },
      {
        level: "issue",
        label: "Attack Signature",
        options: [
          { id: "botnet", name: "Offshore Card-Testing Botnet", salesCount: 682, impactAmount: "$72,000", anomalyRate: "Primary Risk", isAnomalous: true, breakdownNote: "Coordinated fraud ring" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "TXN-201", date: "2024-03-01 02:00:10", region: "US", store: "Retail Merchant", product: "Clothing", category: "Retail", customerSegment: "Standard", salesperson: "Online Gateway", unitsSold: 1, unitPrice: 120.50, discountPct: 0.00, salesAmount: 120.50, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Legitimate customer checkout with domestic IP match." },
      { orderId: "TXN-202", date: "2024-03-01 02:00:15", region: "RU", store: "Digital Media", product: "Gift Voucher Test", category: "Digital", customerSegment: "Guest", salesperson: "Online Gateway", unitsSold: 1, unitPrice: 1.00, discountPct: 0.00, salesAmount: 1.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "US card charged from RU proxy IP within 5 seconds of previous probe." },
      { orderId: "TXN-203", date: "2024-03-01 02:00:18", region: "RU", store: "Digital Media", product: "Gift Voucher Test", category: "Digital", customerSegment: "Guest", salesperson: "Online Gateway", unitsSold: 1, unitPrice: 1.00, discountPct: 0.00, salesAmount: 1.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Micro-charge test #2." },
      { orderId: "TXN-209", date: "2024-03-01 02:00:40", region: "RU", store: "Tech World Electronics", product: "PlayStation 5 Console", category: "Electronics", customerSegment: "Guest", salesperson: "Online Gateway", unitsSold: 1, unitPrice: 850.00, discountPct: 0.00, salesAmount: 850.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Immediate $850 cashout purchase after successful CVV validation." }
    ],

    rootCauses: [
      {
        factor: "Automated Card-Testing Botnet Attack",
        percentage: 91,
        amount: "$77,350",
        category: "Process Flaw",
        description: "An automated botnet executed rapid $1.00 micro-charges from Russian proxy IPs to validate stolen card CVVs before draining high-dollar balances on electronics.",
        evidencePoints: [
          "6 micro-transactions in under 25 seconds per card",
          "100% country mismatch between issuing bank (US/UK) and IP address (RU)",
          "Immediate secondary $850+ checkout on Electronics within 60 seconds"
        ]
      },
      {
        factor: "Uncalibrated Gateway Velocity Rules",
        percentage: 9,
        amount: "$7,650",
        category: "System Rule",
        description: "Payment gateway allowed up to 10 attempts per minute without challenge.",
        evidencePoints: ["No CAPTCHA or 3D-Secure triggered on high-velocity micro-charges"]
      }
    ],
    rootCauseSummary: "91% of disputed transactions are linked to an automated offshore card-testing botnet exploiting the absence of IP velocity rules and geolocation risk scoring.",
    beforeAfterComparison: [
      { metric: "Fraud Chargeback Rate", before: 3.8, after: 0.1, variance: "-3.7% Normal" },
      { metric: "Card Testing Bot Traffic", before: 1420, after: 0, variance: "100% Blocked" },
      { metric: "Prevented Chargeback Loss", before: 0, after: 79500, variance: "+$79.5k Saved" }
    ],

    conclusion: "The spike in micro-transactions and subsequent chargebacks is an organized card-testing attack. The payment gateway must immediately enforce IP rate-limiting and mandate 3DS verification on geolocation mismatches.",
    confidenceLevel: "High",
    confidenceScore: 97,
    confidenceRationale: "Definitively confirmed by IP velocity logs, automated millisecond timestamp spacing, and identical card-testing scripts.",

    recommendedActions: [
      {
        id: 1,
        title: "Implement Sub-Second IP Velocity Rate Limiting",
        description: "Block any IP address submitting more than 3 payment attempts in 60 seconds.",
        expectedOutcome: "Immediately arrests automated bot testing script attacks.",
        priority: "High",
        targetSystem: "API Gateway Firewall (WAF)"
      },
      {
        id: 2,
        title: "Enforce Step-Up 3D Secure on Geolocation Mismatches",
        description: "Require biometric / SMS OTP verification whenever IP country differs from card issuing country.",
        expectedOutcome: "Eliminates 99% of unauthorized card drainage.",
        priority: "High",
        targetSystem: "Risk Engine Rules"
      }
    ],

    impactMetrics: {
      metricName: "Fraud Exposure & Chargeback Rate",
      beforeCorrection: "$85,000 Exposed",
      afterCorrection: "$0 (Attack Blocked)",
      recoveredValue: "$79,500 Saved",
      reportingAccuracyBefore: "Corrupted by Botnet",
      reportingAccuracyAfter: "99.8%",
      summaryNote: "Botnet signatures blocked in WAF. Gateway authorization pass rate normalized to 98.6%."
    },

    datasetName: "Gateway_Transactions.csv",
    csvData: `TxnID,Timestamp,CardCountry,IP_Country,Amount,MerchantCategory,CVV_Match,Status
T201,2024-03-01 02:00:10,US,US,120.50,Retail,1,Approved
T202,2024-03-01 02:00:15,US,RU,1.00,Digital,1,Approved
T203,2024-03-01 02:00:18,US,RU,1.00,Digital,1,Approved
T204,2024-03-01 02:00:22,UK,RU,1.00,Digital,0,Declined
T205,2024-03-01 02:00:25,US,RU,1.00,Digital,1,Approved
T206,2024-03-01 02:00:30,US,RU,1.00,Digital,1,Approved
T207,2024-03-01 02:15:00,CA,CA,85.20,Travel,1,Approved
T208,2024-03-01 02:00:35,US,RU,1.00,Digital,1,Approved
T209,2024-03-01 02:00:40,US,RU,850.00,Electronics,1,Approved
T210,2024-03-01 03:10:00,UK,UK,45.00,Dining,1,Approved`,
    columnDescriptions: {
      "TxnID": "Payment transaction reference code",
      "Timestamp": "Millisecond order event timestamp",
      "CardCountry": "Issuing bank country of the credit card",
      "IP_Country": "Originating IP address geolocation of the checkout browser",
      "Amount": "Transaction value in USD ($)",
      "MerchantCategory": "Industry code of the receiving merchant",
      "CVV_Match": "Binary match of 3-digit security code (1 = Valid, 0 = Invalid)",
      "Status": "Gateway authorization status (Approved, Declined)"
    },
    starterCode: `import pandas as pd

# 1. Identify IP Geolocation Mismatches
mismatches = df[df['CardCountry'] != df['IP_Country']]
print("=== 1. GEOLOCATION MISMATCHES ===")
print(mismatches[['TxnID', 'Timestamp', 'CardCountry', 'IP_Country', 'Amount', 'Status']])

# 2. Check velocity from suspect IP
print("\n=== 2. RU IP TRANSACTION BURST ===")
ru_txns = df[df['IP_Country'] == 'RU']
print(ru_txns[['Timestamp', 'Amount', 'MerchantCategory', 'Status']])
`
  },
  {
    id: "det_ad_spend_collapse",
    title: "The Cyber Week ROAS Collapse",
    shortMystery: "Paid marketing Return on Ad Spend (ROAS) crashed from 4.2x to 1.1x during the biggest sales week of the year. Did ad creatives fatigue or did tracking break?",
    difficulty: "Intermediate",
    estimatedTime: "~12 min",
    skills: ["Attribution Modeling", "UTM Tracking Audit", "Funnel Forensics", "Pandas"],
    
    // 1. Business Case
    businessProblem: "During Cyber Week, the growth marketing team deployed $180,000 across Meta and Google Ads. However, recorded marketing dashboards showed ROAS plunged 73.8% (from 4.2x to 1.1x). The CMO is considering pausing all paid campaigns, while gross bank receipts appear surprisingly strong.",
    businessImpact: "$132,000 apparent lost marketing revenue attribution, threatening Q4 growth budgets.",
    periodAffected: "Cyber Week (Nov 24 - Nov 30)",
    regionOrArea: "North America E-Commerce Channels (iOS, Android, Desktop)",
    keyMetricAffected: "Blended Return on Ad Spend (ROAS) & Paid Conversion Attribution",
    stakeholders: "Chief Marketing Officer, Head of Growth, Lead Frontend Engineer",

    // 2. Detect Anomaly
    anomalyHeadline: "Paid ROAS crashed from 4.2x to 1.1x during Cyber Week.",
    currentPeriodValue: "1.12x ROAS",
    previousPeriodValue: "4.28x ROAS",
    percentageChange: "-73.8%",
    expectedNormalRange: "3.80x - 4.60x",
    severity: "Critical",
    anomalyObservation: "Reported paid ad revenue dropped to $201,600 on $180,000 spend, while total site revenue actually rose +28% YoY. Unattributed 'Direct / None' revenue mysteriously spiked by +320%.",
    historicalTrend: [
      { period: "Week 1", actual: 4.2, expectedMin: 3.8, expectedMax: 4.6 },
      { period: "Week 2", actual: 4.3, expectedMin: 3.8, expectedMax: 4.6 },
      { period: "Week 3", actual: 4.1, expectedMin: 3.8, expectedMax: 4.6 },
      { period: "Cyber Week (Crash)", actual: 1.12, expectedMin: 3.8, expectedMax: 4.6, isAnomaly: true }
    ],

    // 3. Validate Data
    dataValidations: [
      {
        id: "missing",
        title: "Missing UTM Parameters",
        question: "Are checkout conversion sessions missing UTM attribution parameters?",
        detectedCount: 2840,
        detectedLabel: "2,840 Stripped UTM Orders",
        evidence: "68% of completed orders from mobile Safari users have 'utm_source=null' despite originating from Meta Ad click IDs (fbclid).",
        businessImpact: "$198,000 in legitimate paid conversions misattributed as Direct traffic",
        impactAmount: 198000,
        status: "Corrupt Entries Found",
        details: "A new consent banner script released on Nov 23 sanitized URL query parameters on page load, stripping UTM parameters before the checkout session cookie was stored.",
        sampleCorruptRecords: [
          { OrderID: "ORD-9912", Referrer: "facebook.com", UTM_Source: "NULL", Browser: "Mobile Safari", Revenue: 145.00 },
          { OrderID: "ORD-9918", Referrer: "instagram.com", UTM_Source: "NULL", Browser: "Mobile Safari", Revenue: 210.00 },
          { OrderID: "ORD-9925", Referrer: "googleads.g.doubleclick.net", UTM_Source: "NULL", Browser: "Mobile Safari", Revenue: 89.00 }
        ],
        sqlCheck: "SELECT COUNT(*) FROM orders WHERE utm_source IS NULL AND referrer_domain LIKE '%facebook%' OR referrer_domain LIKE '%instagram%';",
        pythonCheck: "df[df['UTM_Source'].isna() & df['Referrer'].str.contains('facebook|instagram', na=False)].shape[0]"
      },
      {
        id: "duplicate",
        title: "Duplicate Conversion Webhooks",
        question: "Are conversion events firing multiple times on desktop browsers?",
        detectedCount: 48,
        detectedLabel: "48 Duplicate Pixel Fires",
        evidence: "Minor duplicate firing on order confirmation page refreshes.",
        businessImpact: "$3,200 non-material variance",
        impactAmount: 3200,
        status: "Pass",
        details: "Deduplication via OrderID confirmed pixel deduplication was working properly.",
        sampleCorruptRecords: []
      },
      {
        id: "invalid",
        title: "Direct / Organic Traffic Surge",
        question: "Is organic direct revenue unusually elevated compared to baseline?",
        detectedCount: 3120,
        detectedLabel: "3,120 Anomalous 'Direct' Conversions",
        evidence: "Direct traffic revenue increased from 14% to 58% of total revenue within 48 hours of banner release.",
        businessImpact: "Masked the true source of campaign effectiveness",
        impactAmount: 218000,
        status: "Needs Investigation",
        details: "Traffic didn't actually increase organically; paid traffic was relabeled as Direct due to broken parameter persistence.",
        sampleCorruptRecords: [
          { OrderID: "ORD-9930", Channel: "Direct", UserAgent: "iPhone iOS 17.2", SessionDuration: "42s", Revenue: 180.00 }
        ]
      },
      {
        id: "discount",
        title: "Cyber Week Promo Code Overrides",
        question: "Did unbudgeted promo codes erode gross margin or ROAS?",
        detectedCount: 0,
        detectedLabel: "Promo Codes Within Margin Rules",
        evidence: "All applied promo codes matched the approved CYBER30 (30% off) campaign guidelines.",
        businessImpact: "$0 margin violation",
        impactAmount: 0,
        status: "Pass",
        details: "Discounts were strictly governed by server-side coupon validation.",
        sampleCorruptRecords: []
      }
    ],

    // 4. Drill Down
    drillDownDimensions: [
      {
        level: "region",
        label: "Browser / OS Platform",
        options: [
          { id: "Safari_iOS", name: "Mobile Safari (iOS 17)", salesCount: 3420, impactAmount: "91% of Lost UTMs", anomalyRate: "0.45x Reported ROAS", isAnomalous: true, breakdownNote: "Sanitizer stripped query strings on WebKit redirects" },
          { id: "Chrome_Desktop", name: "Chrome Desktop", salesCount: 1840, impactAmount: "Normal Tracking", anomalyRate: "4.42x Normal ROAS", isAnomalous: false, breakdownNote: "UTM parameters correctly persisted in localStorage" },
          { id: "Android_Chrome", name: "Android Mobile", salesCount: 1200, impactAmount: "Normal Tracking", anomalyRate: "4.15x Normal ROAS", isAnomalous: false, breakdownNote: "Session cookies retained UTM tags" }
        ]
      },
      {
        level: "store",
        label: "Marketing Channel",
        options: [
          { id: "Meta_Ads", name: "Meta Ads (Instagram / FB)", salesCount: 2900, impactAmount: "$124,000 Misattributed", anomalyRate: "0.85x Reported", isAnomalous: true, breakdownNote: "88% of traffic is iOS mobile app clicks" },
          { id: "Google_Search", name: "Google Paid Search", salesCount: 1400, impactAmount: "$58,000 Misattributed", anomalyRate: "1.65x Reported", isAnomalous: true, breakdownNote: "gclid preserved on desktop but stripped on iOS" },
          { id: "Direct", name: "Direct / None (Inflated)", salesCount: 4200, impactAmount: "+$218,000 False Surplus", anomalyRate: "+320% Volume", isAnomalous: true, breakdownNote: "Absorbed stripped paid traffic" }
        ]
      },
      {
        level: "product",
        label: "Campaign Type",
        options: [
          { id: "Cyber_Early_Access", name: "Early Access VIP Sale", salesCount: 1800, impactAmount: "$82,000", anomalyRate: "Severe Drop", isAnomalous: true, breakdownNote: "Launched concurrently with banner script" },
          { id: "Retargeting_Catalog", name: "Dynamic Product Retargeting", salesCount: 1600, impactAmount: "$74,000", anomalyRate: "Severe Drop", isAnomalous: true, breakdownNote: "Pixel match rate dropped from 94% to 12%" }
        ]
      },
      {
        level: "order",
        label: "Session Tracking Trace",
        options: [
          { id: "TRACE-01", name: "Session S9912 (fbclid stripped on redirect)", salesCount: 1, impactAmount: "$145", anomalyRate: "Misclassified as Direct", isAnomalous: true, breakdownNote: "Referrer header stripped by consent modal reload" }
        ]
      },
      {
        level: "issue",
        label: "Engineering Defect",
        options: [
          { id: "banner_bug", name: "Consent Banner URL Redirection Bug", salesCount: 2840, impactAmount: "$198,000", anomalyRate: "Primary Cause", isAnomalous: true, breakdownNote: "history.replaceState called without query params" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "ORD-9901", date: "2024-11-25 10:14:00", region: "iOS / Safari", store: "Meta Ads (IG)", product: "Winter Down Parka", category: "Apparel", customerSegment: "New Buyer", salesperson: "Paid Campaign", unitsSold: 1, unitPrice: 185.00, discountPct: 0.30, salesAmount: 129.50, orderStatus: "Completed", dataQualityIssue: "Missing Units", isAnomalous: true, notes: "UTM tags stripped by consent script. Logged as Direct traffic despite incoming fbclid." },
      { orderId: "ORD-9902", date: "2024-11-25 10:15:30", region: "Chrome Desktop", store: "Google Search", product: "Merino Wool Sweater", category: "Apparel", customerSegment: "Returning", salesperson: "Paid Campaign", unitsSold: 2, unitPrice: 95.00, discountPct: 0.30, salesAmount: 133.00, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Correctly attributed to Google Brand Search campaign." },
      { orderId: "ORD-9903", date: "2024-11-25 10:18:22", region: "iOS / Safari", store: "Meta Ads (FB)", product: "Leather Boots", category: "Footwear", customerSegment: "New Buyer", salesperson: "Paid Campaign", unitsSold: 1, unitPrice: 240.00, discountPct: 0.30, salesAmount: 168.00, orderStatus: "Completed", dataQualityIssue: "Missing Units", isAnomalous: true, notes: "Mobile Safari stripped utm_campaign parameter on consent click." },
      { orderId: "ORD-9904", date: "2024-11-25 10:22:10", region: "Android / Chrome", store: "Direct Organic", product: "Cashmere Scarf", category: "Accessories", customerSegment: "Standard", salesperson: "Direct Web", unitsSold: 1, unitPrice: 75.00, discountPct: 0.00, salesAmount: 75.00, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Genuine direct organic bookmark visit." }
    ],

    // 5. Root Cause
    rootCauses: [
      {
        factor: "Cookie Consent Script Stripping URL Query Parameters",
        percentage: 84,
        amount: "$166,320",
        category: "Process Flaw",
        description: "The newly deployed GDPR/CCPA cookie banner called window.history.replaceState() to clean the URL bar, inadvertently erasing ?utm_source, ?utm_medium, and ?fbclid before analytics event handlers could read them.",
        evidencePoints: [
          "100% of stripped sessions occurred on browsers executing the new consent modal",
          "Raw server access logs showed incoming click IDs that disappeared in downstream database tables",
          "Desktop Chrome preserved tags because cookies were written prior to modal execution"
        ]
      },
      {
        factor: "iOS 17 WebKit Link Tracking Protection Fallback",
        percentage: 16,
        amount: "$31,680",
        category: "System Rule",
        description: "Mobile Safari privacy protection blocked secondary cookie syncing when client-side parameters were missing.",
        evidencePoints: [
          "Mobile Safari accounted for 91% of all unmapped conversions"
        ]
      }
    ],
    rootCauseSummary: "84% of the ROAS collapse is caused by a frontend cookie consent script that stripped URL attribution query parameters on mobile WebKit page loads, falsely misallocating $198,000 of paid revenue as Direct traffic.",
    beforeAfterComparison: [
      { metric: "Reported Paid ROAS", before: 1.12, after: 4.35, variance: "+3.23x Reconciled" },
      { metric: "Attributed Paid Revenue", before: 201600, after: 783000, variance: "+$581.4k Corrected" },
      { metric: "False Direct Traffic %", before: 58.4, after: 16.2, variance: "-42.2% Normalized" }
    ],

    // 6. Analyst Conclusion
    conclusion: "The marketing campaigns are highly profitable and performing at 4.35x ROAS. The apparent collapse was entirely an instrumentation defect in the consent banner script. Management should not reduce ad spend; engineering must patch the URL parameter persistence immediately.",
    confidenceLevel: "High",
    confidenceScore: 98,
    confidenceRationale: "Verified by matching raw cloud load-balancer access logs containing fbclid query parameters directly with subsequent order IDs.",

    // 7. Recommended Actions
    recommendedActions: [
      {
        id: 1,
        title: "Persist UTM Tags to SessionStorage Prior to Banner Mount",
        description: "Capture all query parameters synchronously in index.html before any async consent scripts or routing logic execute.",
        expectedOutcome: "Guarantees 100% attribution capture across all browsers.",
        priority: "High",
        targetSystem: "Frontend React Router & Tracking Core"
      },
      {
        id: 2,
        title: "Implement Meta Conversions API (CAPI) Server-Side",
        description: "Stream conversion events directly from backend payment handlers to Meta/Google servers rather than relying solely on client-side pixels.",
        expectedOutcome: "Bypasses all client-side browser privacy and URL stripping issues permanently.",
        priority: "High",
        targetSystem: "Backend Payment Webhook Pipeline"
      }
    ],

    // 8. Measure Impact
    impactMetrics: {
      metricName: "Attributed Paid ROAS & Channel Revenue",
      beforeCorrection: "1.12x ROAS ($201.6k)",
      afterCorrection: "4.35x ROAS ($783.0k)",
      recoveredValue: "$581,400 Reattributed",
      reportingAccuracyBefore: "31.4% (Broken Tracking)",
      reportingAccuracyAfter: "99.2% Reconciled",
      summaryNote: "Marketing budget restored; Cyber Week campaign confirmed as the highest ROI event in company history."
    },

    datasetName: "CyberWeek_Attribution_Log.csv",
    csvData: `OrderID,Timestamp,Browser,ReferrerDomain,UTM_Source,UTM_Campaign,Spend,GrossRevenue,ReportedChannel
ORD-9901,2024-11-25 10:14:00,Mobile Safari,facebook.com,NULL,NULL,25.00,129.50,Direct
ORD-9902,2024-11-25 10:15:30,Chrome Desktop,google.com,google,brand_search,15.00,133.00,Paid Search
ORD-9903,2024-11-25 10:18:22,Mobile Safari,instagram.com,NULL,NULL,30.00,168.00,Direct
ORD-9904,2024-11-25 10:22:10,Android Chrome,none,NULL,NULL,0.00,75.00,Direct
ORD-9905,2024-11-25 10:25:00,Mobile Safari,facebook.com,NULL,NULL,20.00,195.00,Direct
ORD-9906,2024-11-25 10:30:15,Chrome Desktop,facebook.com,meta,early_access,18.00,140.00,Paid Social
ORD-9907,2024-11-25 10:34:00,Mobile Safari,instagram.com,NULL,NULL,22.00,110.00,Direct`,
    columnDescriptions: {
      "OrderID": "Unique transaction identification number",
      "Timestamp": "Order placement timestamp",
      "Browser": "Client user-agent browser and OS platform",
      "ReferrerDomain": "HTTP Referer header domain at entry",
      "UTM_Source": "Attribution tracking source parameter",
      "UTM_Campaign": "Marketing campaign name tag",
      "Spend": "Estimated ad acquisition spend ($)",
      "GrossRevenue": "Final order recognized value ($)",
      "ReportedChannel": "Channel credited in the analytics reporting mart"
    },
    starterCode: `import pandas as pd
import numpy as np

# 1. Inspect unassigned UTM sources with paid referrers
print("=== 1. UNATTRIBUTED PAID TRAFFIC ===")
paid_referrers = df[df['ReferrerDomain'].str.contains('facebook|instagram|google', na=False)]
print(paid_referrers[['OrderID', 'Browser', 'ReferrerDomain', 'UTM_Source', 'GrossRevenue', 'ReportedChannel']])

# 2. Calculate true reconciled ROAS
print("\n=== 2. RECONCILED ATTRIBUTION ===")
reconciled_df = df.copy()
reconciled_df['True_Channel'] = np.where(
    reconciled_df['ReferrerDomain'].str.contains('facebook|instagram'), 'Paid Social',
    np.where(reconciled_df['ReferrerDomain'].str.contains('google'), 'Paid Search', 'Direct')
)
print(reconciled_df.groupby('True_Channel')['GrossRevenue'].sum())
`
  },
  {
    id: "det_delivery_sla_crisis",
    title: "The 10-Minute Grocery Delivery SLA Collapse",
    shortMystery: "Late delivery penalties surged 400% in Metro North. Operations blamed rider shortages, but dispatch telemetry points to an automated geofence error.",
    difficulty: "Advanced",
    estimatedTime: "~15 min",
    skills: ["Geospatial Telemetry", "Logistics Metrics", "SLA Auditing", "Root Cause Analysis"],
    
    // 1. Business Case
    businessProblem: "A quick-commerce grocery delivery service guaranteeing under 10-minute delivery saw on-time fulfillment in Metro North (Zone 4) crash from 96.2% to 64.8%. Over ₹18.5L in automated apology discount vouchers were distributed to angry customers within 10 days. The VP of Operations prepared to fire the regional dark store manager for alleged rider understaffing.",
    businessImpact: "₹18.5L in customer concession vouchers and a drop in App Store rating from 4.8 to 3.9 stars.",
    periodAffected: "December 1 - December 10 (Winter Festive Rush)",
    regionOrArea: "Metro North Zone 4 (Hubs: Hebbal, Yelahanka, Thanisandra)",
    keyMetricAffected: "On-Time Delivery Rate (<10 min SLA) & Rider Idle-Wait Duration",
    stakeholders: "VP of Supply Chain, Head of Logistics Analytics, Regional Dark Store Operations Lead",

    // 2. Detect Anomaly
    anomalyHeadline: "Zone 4 On-Time Delivery dropped from 96.2% to 64.8%.",
    currentPeriodValue: "64.8% On-Time",
    previousPeriodValue: "96.2% On-Time",
    percentageChange: "-32.6%",
    expectedNormalRange: "94.0% - 98.0%",
    severity: "Critical",
    anomalyObservation: "Hebbal and Thanisandra dark stores reported average delivery times surging to 18.4 minutes, while rider fleet numbers were at an all-time high (140 active riders vs 95 needed).",
    historicalTrend: [
      { period: "Nov W3", actual: 96.8, expectedMin: 94.0, expectedMax: 98.0 },
      { period: "Nov W4", actual: 96.2, expectedMin: 94.0, expectedMax: 98.0 },
      { period: "Dec W1 (Anomaly)", actual: 68.4, expectedMin: 94.0, expectedMax: 98.0, isAnomaly: true },
      { period: "Dec W2 (Crisis)", actual: 64.8, expectedMin: 94.0, expectedMax: 98.0, isAnomaly: true }
    ],

    // 3. Validate Data
    dataValidations: [
      {
        id: "missing",
        title: "GPS Check-In vs Physical Presence",
        question: "Did rider GPS check-in timestamps match physical dark store biometric scans?",
        detectedCount: 4210,
        detectedLabel: "4,210 False 'Rider Away' States",
        evidence: "Riders were scanned inside the dark store warehouse, but the dispatch algorithm marked them as 'In Transit to Store' for an extra 9.2 minutes.",
        businessImpact: "Artificially delayed order handoffs by 9+ minutes per ticket",
        impactAmount: 1420000,
        status: "Needs Investigation",
        details: "A map update placed the dark store geofence center 3.8 km away on an elevated highway flyover instead of the ground-level warehouse loading bay.",
        sampleCorruptRecords: [
          { OrderID: "QCK-8012", Store: "Hebbal Hub", RiderScanTime: "12:04:10", DispatchUnlockTime: "12:13:30", GhostDelayMin: 9.3 },
          { OrderID: "QCK-8018", Store: "Thanisandra Hub", RiderScanTime: "12:08:00", DispatchUnlockTime: "12:17:15", GhostDelayMin: 9.2 }
        ],
        sqlCheck: "SELECT store_id, AVG(dispatch_time - physical_scan_time) AS phantom_delay FROM deliveries GROUP BY store_id HAVING phantom_delay > 300;",
        pythonCheck: "df['Phantom_Delay'] = (pd.to_datetime(df['DispatchTime']) - pd.to_datetime(df['PhysicalScanTime'])).dt.total_seconds() / 60"
      },
      {
        id: "duplicate",
        title: "Duplicate Dispatch Allocations",
        question: "Were single orders assigned to multiple riders simultaneously?",
        detectedCount: 0,
        detectedLabel: "Zero Duplicate Allocations",
        evidence: "Dispatch state machine correctly maintained 1-to-1 order-to-rider locks.",
        businessImpact: "$0 impact",
        impactAmount: 0,
        status: "Pass",
        details: "No queue race conditions found in Redis dispatch locks.",
        sampleCorruptRecords: []
      },
      {
        id: "invalid",
        title: "Negative Packing Durations",
        question: "Are order preparation and packing durations within physics boundaries?",
        detectedCount: 12,
        detectedLabel: "12 Timestamp Drift Errors",
        evidence: "Minor millisecond NTP server sync clock drift on pick-and-pack handheld scanners.",
        businessImpact: "Negligible <₹500 reporting jitter",
        impactAmount: 500,
        status: "Pass",
        details: "Pack times were extremely fast (avg 2.1 minutes), proving warehouse pickers were performing well.",
        sampleCorruptRecords: []
      },
      {
        id: "discount",
        title: "Automated SLA Apology Vouchers",
        question: "Did late deliveries trigger automated voucher payouts?",
        detectedCount: 6840,
        detectedLabel: "6,840 Triggered Apology Vouchers",
        evidence: "Automatic system script credited ₹250 to customer wallets whenever delivery clock exceeded 10m:00s.",
        businessImpact: "₹17.1L direct financial burn on automated concessions",
        impactAmount: 1710000,
        status: "Rule Violation",
        details: "Triggered mechanically without human supervisor verification due to the fake dispatch delay.",
        sampleCorruptRecords: [
          { OrderID: "QCK-8012", CustomerID: "CUST-901", DeliveryDurationMin: 17.8, VoucherPaid: 250 },
          { OrderID: "QCK-8018", CustomerID: "CUST-942", DeliveryDurationMin: 18.2, VoucherPaid: 250 }
        ]
      }
    ],

    // 4. Drill Down
    drillDownDimensions: [
      {
        level: "region",
        label: "Dark Store Hub",
        options: [
          { id: "Hebbal", name: "Hebbal Dark Store (Hub 4A)", salesCount: 3800, impactAmount: "62% SLA Failure", anomalyRate: "18.6 min avg", isAnomalous: true, breakdownNote: "Geofence pin displaced onto Bellary Road flyover" },
          { id: "Thanisandra", name: "Thanisandra Hub (Hub 4B)", salesCount: 3100, impactAmount: "59% SLA Failure", anomalyRate: "17.9 min avg", isAnomalous: true, breakdownNote: "Geofence radius set to 50 meters instead of 500m" },
          { id: "Indiranagar", name: "Indiranagar Hub (Hub 1A)", salesCount: 5200, impactAmount: "Normal SLA", anomalyRate: "8.4 min avg (97% SLA)", isAnomalous: false, breakdownNote: "Correct pin location and geofence radius" }
        ]
      },
      {
        level: "store",
        label: "Delivery Phase Breakdown",
        options: [
          { id: "dispatch_wait", name: "Rider Geofence Verification Lag", salesCount: 6900, impactAmount: "9.4 min delay", anomalyRate: "88% of SLA Overrun", isAnomalous: true, breakdownNote: "Riders stuck waiting for app to recognize they arrived" },
          { id: "warehouse_pack", name: "Warehouse Picking & Packing", salesCount: 6900, impactAmount: "2.1 min normal", anomalyRate: "Fast (Within SLA)", isAnomalous: false, breakdownNote: "Pickers beat internal 3-minute target" },
          { id: "last_mile_drive", name: "Last-Mile Transit to Customer", salesCount: 6900, impactAmount: "5.8 min normal", anomalyRate: "Optimal Routing", isAnomalous: false, breakdownNote: "Riders rode efficiently once bag was handed off" }
        ]
      },
      {
        level: "product",
        label: "Order Category",
        options: [
          { id: "Dairy_Produce", name: "Fresh Dairy & Vegetables", salesCount: 4200, impactAmount: "High Complaint Rate", anomalyRate: "Spoilage Concerns", isAnomalous: true, breakdownNote: "Customers panicked over late milk deliveries" },
          { id: "Snacks_Beverages", name: "Packaged Snacks", salesCount: 2700, impactAmount: "Moderate Complaint", anomalyRate: "Voucher Claims", isAnomalous: false, breakdownNote: "Standard non-perishable delivery" }
        ]
      },
      {
        level: "order",
        label: "Sample Dispatch Log",
        options: [
          { id: "ORD-QCK8012", name: "Order QCK-8012 (17.8 min total)", salesCount: 1, impactAmount: "₹250 Voucher", anomalyRate: "SLA Breach", isAnomalous: true, breakdownNote: "Pack: 1.8m, Fake Arrival Wait: 9.5m, Drive: 6.5m" }
        ]
      },
      {
        level: "issue",
        label: "Root Cause Category",
        options: [
          { id: "geofence_drift", name: "Misplaced Map Geofence Coordinates", salesCount: 6900, impactAmount: "₹18.5L", anomalyRate: "Single Point Failure", isAnomalous: true, breakdownNote: "Map vendor update shifted latitude/longitude decimal" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "QCK-8012", date: "2024-12-05 08:15:00", region: "North Zone 4", store: "Hebbal Hub", product: "Organic Cow Milk 1L", category: "Dairy", customerSegment: "Instant Buyer", salesperson: "Rider #R412", unitsSold: 2, unitPrice: 75.00, discountPct: 0.00, salesAmount: 150.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Rider waited 9.5 minutes physically at warehouse counter waiting for geofence app to unlock order barcode." },
      { orderId: "QCK-8013", date: "2024-12-05 08:16:20", region: "Central Zone 1", store: "Indiranagar Hub", product: "Whole Wheat Bread", category: "Bakery", customerSegment: "Instant Buyer", salesperson: "Rider #R108", unitsSold: 1, unitPrice: 45.00, discountPct: 0.00, salesAmount: 45.00, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Delivered in 7.8 minutes flat. Perfect on-time fulfillment." },
      { orderId: "QCK-8014", date: "2024-12-05 08:20:00", region: "North Zone 4", store: "Thanisandra Hub", product: "Farm Fresh Tomatoes 1kg", category: "Produce", customerSegment: "Instant Buyer", salesperson: "Rider #R504", unitsSold: 1, unitPrice: 40.00, discountPct: 0.00, salesAmount: 40.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Rider circled the block trying to hit the misplaced GPS coordinates on the overpass." }
    ],

    // 5. Root Cause
    rootCauses: [
      {
        factor: "Dark Store Geofence Coordinate Displacement",
        percentage: 88,
        amount: "₹16,28,000",
        category: "System Rule",
        description: "A batch map database migration rounded dark store latitude/longitude coordinates to 3 decimal places, placing the virtual arrival trigger 3.8 km away on the elevated expressway. The app refused to let riders scan packed bags until their GPS matched the displaced pin.",
        evidencePoints: [
          "Biometric warehouse entry logs proved riders were standing at the dispatch desk within 90 seconds of order creation",
          "Hebbal and Thanisandra were the only hubs with corrupted geofence coordinates",
          "Physical ride time from warehouse to customer door averaged only 5.8 minutes"
        ]
      },
      {
        factor: "Uncapped Automated Concession Bot",
        percentage: 12,
        amount: "₹2,22,000",
        category: "Process Flaw",
        description: "The automated compensation bot disbursed instant ₹250 wallet credits without checking whether delays were caused by technical dispatch freezes.",
        evidencePoints: [
          "6,840 vouchers automatically paid out without human supervisory review"
        ]
      }
    ],
    rootCauseSummary: "88% of the SLA failure was caused by coordinate rounding in the mapping database, which trapped riders in a 9.5-minute phantom arrival state despite being physically inside the dark store.",
    beforeAfterComparison: [
      { metric: "On-Time Delivery Rate", before: 64.8, after: 97.4, variance: "+32.6% Restored" },
      { metric: "Average Total Delivery Time", before: 18.4, after: 7.9, variance: "-10.5 min Normal" },
      { metric: "Daily Compensation Vouchers", before: 185000, after: 3200, variance: "-98.3% Reduced" }
    ],

    // 6. Analyst Conclusion
    conclusion: "The dark store managers and delivery fleet are blameless. The crisis was 100% created by coordinate truncation in the geospatial map service. Resetting dark store coordinates to 6 decimal places and implementing a Bluetooth beacon fallback inside warehouses will immediately restore 97%+ SLA.",
    confidenceLevel: "High",
    confidenceScore: 99,
    confidenceRationale: "Physically proven by comparing warehouse access control biometric logs with rider GPS dispatch timestamps.",

    // 7. Recommended Actions
    recommendedActions: [
      {
        id: 1,
        title: "Restore 6-Decimal GPS Precision & Recalibrate Pins",
        description: "Update dark store coordinates to exact ground-level loading bays with a 300m arrival tolerance radius.",
        expectedOutcome: "Instantly eliminates the 9.5-minute phantom dispatch delay.",
        priority: "High",
        targetSystem: "Geospatial Routing Engine"
      },
      {
        id: 2,
        title: "Deploy BLE Beacon / Indoor Wi-Fi Check-In Fallback",
        description: "Allow rider smartphones to confirm store arrival via Bluetooth Low Energy (BLE) beacon handshakes inside warehouse walls when GPS signals attenuate.",
        expectedOutcome: "Zero GPS drift dependency for physical order handoffs.",
        priority: "High",
        targetSystem: "Rider Mobile Application (Android/iOS)"
      }
    ],

    // 8. Measure Impact
    impactMetrics: {
      metricName: "Zone 4 On-Time Fulfillment & Concession Loss",
      beforeCorrection: "64.8% SLA (₹18.5L Loss)",
      afterCorrection: "97.4% SLA (<10 min)",
      recoveredValue: "₹16,28,000 Saved",
      reportingAccuracyBefore: "Corrupted Dispatch Lag",
      reportingAccuracyAfter: "99.9% Telemetry Fidelity",
      summaryNote: "Geofence coordinates corrected. Delivery SLA restored to 7.9 minute average within 2 hours of deployment."
    },

    datasetName: "QuickCommerce_Dispatch_Telemetry.csv",
    csvData: `OrderID,DarkStore,PhysicalScanTime,DispatchUnlockTime,CustomerDeliveredTime,RiderID,DeliveryMinutes,SLA_Met,VoucherGranted
QCK-8012,Hebbal Hub,08:02:10,08:11:40,08:19:50,R412,17.7,0,250
QCK-8013,Indiranagar Hub,08:05:00,08:06:15,08:12:45,R108,7.8,1,0
QCK-8014,Thanisandra Hub,08:06:20,08:15:30,08:24:10,R504,17.8,0,250
QCK-8015,Hebbal Hub,08:10:00,08:19:15,08:27:00,R412,17.0,0,250
QCK-8016,Indiranagar Hub,08:12:00,08:13:20,08:19:10,R202,7.2,1,0
QCK-8017,Thanisandra Hub,08:15:10,08:24:20,08:33:00,R319,17.8,0,250`,
    columnDescriptions: {
      "OrderID": "Unique delivery order code",
      "DarkStore": "Fulfillment warehouse location",
      "PhysicalScanTime": "Time rider entered warehouse gate (Biometric scan)",
      "DispatchUnlockTime": "Time smartphone app recognized geofence and allowed bag scan",
      "CustomerDeliveredTime": "Customer doorstep delivery timestamp",
      "RiderID": "Assigned fleet delivery personnel ID",
      "DeliveryMinutes": "Total duration from customer payment to delivery",
      "SLA_Met": "1 if <= 10.0 minutes, 0 if breached",
      "VoucherGranted": "Automated apology concession paid (₹)"
    },
    starterCode: `import pandas as pd

# 1. Calculate phantom dispatch delay vs actual riding time
df['PhysicalScan'] = pd.to_datetime(df['PhysicalScanTime'])
df['DispatchUnlock'] = pd.to_datetime(df['DispatchUnlockTime'])
df['Delivered'] = pd.to_datetime(df['CustomerDeliveredTime'])

df['Phantom_Delay_Min'] = (df['DispatchUnlock'] - df['PhysicalScan']).dt.total_seconds() / 60
df['Actual_Drive_Min'] = (df['Delivered'] - df['DispatchUnlock']).dt.total_seconds() / 60

print("=== 1. DISPATCH DELAY BY DARK STORE ===")
print(df.groupby('DarkStore')[['Phantom_Delay_Min', 'Actual_Drive_Min', 'DeliveryMinutes']].mean())

# 2. Check impact on voucher burn
print("\n=== 2. FINANCIAL VOUCHER BURN ===")
print(df.groupby('DarkStore')['VoucherGranted'].sum())
`
  },
  {
    id: "det_inventory_phantom",
    title: "The Phantom Warehouse Stockout Crisis",
    shortMystery: "Top-selling 4K Smart TVs and Electronics showed 'Out of Stock' online for 9 days while warehouse pallets were completely full. $340,000 in prime sales was lost.",
    difficulty: "Intermediate",
    estimatedTime: "~10 min",
    skills: ["ERP Sync Reconciliation", "Inventory Audit", "Data Integrity", "SQL/Pandas"],
    
    // 1. Business Case
    businessProblem: "During the pre-holiday shopping surge, the marketplace storefront displayed 12 flagship high-margin electronics SKUs (including OLED Smart TVs, Wireless ANC Headphones, and Gaming Consoles) as 'Sold Out / 0 Available'. Customers abandoned carts in droves. Supply chain managers claimed thousands of units were physically sitting in the Dallas and Chicago distribution centers.",
    businessImpact: "$340,000 in unfulfilled consumer demand and customer cart abandonment.",
    periodAffected: "October 10 - October 19 (10 Days)",
    regionOrArea: "North American Central Warehouses (Dallas Hub DC-01, Chicago Hub DC-04)",
    keyMetricAffected: "Online Sellable Inventory Availability & Lost Revenue Opportunity",
    stakeholders: "VP of E-Commerce, Chief Supply Chain Officer, ERP Technical Lead",

    // 2. Detect Anomaly
    anomalyHeadline: "12 Flagship SKUs showed 0 Sellable Inventory despite 4,800 units in stock.",
    currentPeriodValue: "0 Sellable Units",
    previousPeriodValue: "4,820 Sellable Units",
    percentageChange: "-100.0%",
    expectedNormalRange: "4,200 - 5,200 Units",
    severity: "Critical",
    anomalyObservation: "Marketplace API reported 0 units available for purchase for 9 consecutive days while physical warehouse counts showed pallet capacity at 94%.",
    historicalTrend: [
      { period: "Sep 25", actual: 4850, expectedMin: 4200, expectedMax: 5200 },
      { period: "Oct 02", actual: 4820, expectedMin: 4200, expectedMax: 5200 },
      { period: "Oct 09", actual: 4790, expectedMin: 4200, expectedMax: 5200 },
      { period: "Oct 16 (Blackout)", actual: 0, expectedMin: 4200, expectedMax: 5200, isAnomaly: true }
    ],

    // 3. Validate Data
    dataValidations: [
      {
        id: "missing",
        title: "ERP Inventory Sync Discrepancy",
        question: "Is there a mismatch between Physical Warehouse WMS and E-Commerce ERP?",
        detectedCount: 4820,
        detectedLabel: "4,820 Quarantined Sellable Units",
        evidence: "WMS physical count = 4,820 units; ERP sellable available count = 0 units.",
        businessImpact: "$340,000 in blocked sellable inventory",
        impactAmount: 340000,
        status: "Needs Investigation",
        details: "An automated return processing script marked a single open-box return with status code 'DAMAGED_99'. A database trigger cascaded this status code to lock the entire warehouse aisle location.",
        sampleCorruptRecords: [
          { SKU: "ELEC-4K-OLED-65", BinLocation: "Aisle-14-Pallet-02", WMS_Physical: 420, ERP_Available: 0, StatusCode: "DAMAGED_99" },
          { SKU: "ELEC-ANC-HEADPHONE", BinLocation: "Aisle-14-Pallet-04", WMS_Physical: 850, ERP_Available: 0, StatusCode: "DAMAGED_99" }
        ],
        sqlCheck: "SELECT sku, bin_location, SUM(physical_qty), SUM(sellable_qty), status_code FROM inventory_master GROUP BY sku, bin_location HAVING status_code = 'DAMAGED_99';",
        pythonCheck: "df[(df['Physical_Stock'] > 0) & (df['Sellable_Stock'] == 0) & (df['Status_Code'] == 'DAMAGED_99')]"
      },
      {
        id: "duplicate",
        title: "Duplicate SKU Mapping Codes",
        question: "Were product identifiers duplicated across merchant catalogs?",
        detectedCount: 0,
        detectedLabel: "Unique SKU Identifiers Verified",
        evidence: "SKU catalog integrity audit passed with 100% uniqueness.",
        businessImpact: "$0 impact",
        impactAmount: 0,
        status: "Pass",
        details: "Barcode UPC and SKU master tables were structurally sound.",
        sampleCorruptRecords: []
      },
      {
        id: "invalid",
        title: "Negative Stock Balances",
        question: "Did any warehouse locations report negative quantity balances?",
        detectedCount: 0,
        detectedLabel: "No Negative Quantities",
        evidence: "All ledger records contained positive integer counts.",
        businessImpact: "$0 impact",
        impactAmount: 0,
        status: "Pass",
        details: "Physical counts were verified by manual laser barcode audits.",
        sampleCorruptRecords: []
      },
      {
        id: "discount",
        title: "Backorder Discount Rules",
        question: "Did backorder pricing logic trigger unwanted discounting?",
        detectedCount: 0,
        detectedLabel: "No Backorder Mispricing",
        evidence: "Standard pricing remained locked.",
        businessImpact: "$0 impact",
        impactAmount: 0,
        status: "Pass",
        details: "The storefront simply refused checkout rather than discounting.",
        sampleCorruptRecords: []
      }
    ],

    // 4. Drill Down
    drillDownDimensions: [
      {
        level: "region",
        label: "Warehouse Distribution Center",
        options: [
          { id: "DC_01", name: "Dallas Central DC-01", salesCount: 2900, impactAmount: "64% of Blackout", anomalyRate: "100% Quarantined", isAnomalous: true, breakdownNote: "Aisle 14 & 15 locked by trigger script" },
          { id: "DC_04", name: "Chicago DC-04", salesCount: 1920, impactAmount: "36% of Blackout", anomalyRate: "100% Quarantined", isAnomalous: true, breakdownNote: "Replicated Dallas database state" },
          { id: "DC_02", name: "New Jersey DC-02", salesCount: 3200, impactAmount: "Normal Stock", anomalyRate: "100% Available", isAnomalous: false, breakdownNote: "Apparel warehouse not affected by electronics script" }
        ]
      },
      {
        level: "store",
        label: "Product Category",
        options: [
          { id: "Premium_TV", name: "65\" & 75\" 4K OLED TVs", salesCount: 1200, impactAmount: "$180,000 Loss", anomalyRate: "0 Available", isAnomalous: true, breakdownNote: "Average price $1,200 per unit" },
          { id: "Audio_Gear", name: "ANC Wireless Headphones", salesCount: 2100, impactAmount: "$94,000 Loss", anomalyRate: "0 Available", isAnomalous: true, breakdownNote: "High-volume consumer search item" },
          { id: "Gaming", name: "Next-Gen Gaming Consoles", salesCount: 1520, impactAmount: "$66,000 Loss", anomalyRate: "0 Available", isAnomalous: true, breakdownNote: "High customer search traffic" }
        ]
      },
      {
        level: "product",
        label: "Inventory Status Flag",
        options: [
          { id: "DAMAGED_99", name: "DAMAGED_99 (Quarantine Code)", salesCount: 4820, impactAmount: "$340,000 Blocked", anomalyRate: "100% of Defect", isAnomalous: true, breakdownNote: "Trigger applied bin-level lock instead of item-level" },
          { id: "AVAILABLE_01", name: "AVAILABLE_01 (Active Sellable)", salesCount: 18400, impactAmount: "Normal", anomalyRate: "Healthy", isAnomalous: false, breakdownNote: "Standard inventory bins" }
        ]
      },
      {
        level: "order",
        label: "Sample Corrupted Bin Log",
        options: [
          { id: "BIN-14-02", name: "Bin Aisle-14-Pallet-02 (420 OLED TVs)", salesCount: 1, impactAmount: "$336,000", anomalyRate: "Zero Available", isAnomalous: true, breakdownNote: "1 customer return locked 419 pristine factory units" }
        ]
      },
      {
        level: "issue",
        label: "ERP Trigger Bug",
        options: [
          { id: "sql_trigger_bug", name: "Cascading UPDATE Trigger on Bin Master", salesCount: 4820, impactAmount: "$340,000", anomalyRate: "Software Glitch", isAnomalous: true, breakdownNote: "WHERE clause lacked item_serial_number specificity" }
        ]
      }
    ],

    investigationRecords: [
      { orderId: "INV-1001", date: "2024-10-12 04:00:00", region: "Dallas DC-01", store: "Aisle-14-Pallet-02", product: "65\" OLED 4K Smart TV", category: "Electronics", customerSegment: "Retail Inventory", salesperson: "WMS Auto-Sync", unitsSold: 420, unitPrice: 1200.00, discountPct: 0.00, salesAmount: 0.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Physical stock = 420, Sellable = 0. Locked under DAMAGED_99 due to 1 returned unit placed on pallet." },
      { orderId: "INV-1002", date: "2024-10-12 04:00:00", region: "Dallas DC-01", store: "Aisle-14-Pallet-04", product: "ANC Wireless Headphones", category: "Electronics", customerSegment: "Retail Inventory", salesperson: "WMS Auto-Sync", unitsSold: 850, unitPrice: 280.00, discountPct: 0.00, salesAmount: 0.00, orderStatus: "Flagged", dataQualityIssue: "Invalid Qty", isAnomalous: true, notes: "Physical stock = 850, Sellable = 0. Cascaded lock." },
      { orderId: "INV-1003", date: "2024-10-12 04:00:00", region: "New Jersey DC-02", store: "Aisle-08-Pallet-01", product: "Winter Wool Blanket", category: "Home Goods", customerSegment: "Retail Inventory", salesperson: "WMS Auto-Sync", unitsSold: 600, unitPrice: 65.00, discountPct: 0.00, salesAmount: 39000.00, orderStatus: "Completed", dataQualityIssue: "None", isAnomalous: false, notes: "Normal sellable inventory status." }
    ],

    // 5. Root Cause
    rootCauses: [
      {
        factor: "Flawed SQL Database Trigger on Customer Return Intake",
        percentage: 92,
        amount: "$312,800",
        category: "System Rule",
        description: "When warehouse workers scanned returned items, an ERP stored procedure updated inventory status by bin_location instead of serial_number, setting all 4,820 brand-new items sharing those pallet racks to status DAMAGED_99 (Quarantined).",
        evidencePoints: [
          "12 returned items caused 4,820 brand-new factory-sealed items to be locked",
          "Stored procedure UPDATE inventory SET status = 'DAMAGED_99' WHERE bin_id = @bin_id lacked item granularity",
          "Marketplace reservation API ignores any inventory with status != 'AVAILABLE_01'"
        ]
      },
      {
        factor: "Lack of WMS-to-ERP Quantity Reconciliation Alerts",
        percentage: 8,
        amount: "$27,200",
        category: "Process Flaw",
        description: "No automated alerting fired when physical warehouse stock deviated from e-commerce sellable stock by >1,000 units.",
        evidencePoints: [
          "Zero Slack or PagerDuty alerts triggered during 9 days of blackout"
        ]
      }
    ],
    rootCauseSummary: "92% of the phantom stockout was caused by an ERP SQL update trigger that applied quarantine status to entire pallet aisles rather than individual returned units.",
    beforeAfterComparison: [
      { metric: "Sellable Online Inventory Units", before: 0, after: 4808, variance: "+4,808 Units Restored" },
      { metric: "Daily Lost Gross Sales", before: 37700, after: 0, variance: "100% Demand Recovered" },
      { metric: "Warehouse Quarantine Rate", before: 94.2, after: 0.2, variance: "-94.0% Normal" }
    ],

    // 6. Analyst Conclusion
    conclusion: "There is no physical stockout. The electronics are safely sitting in warehouse pallets. The database trigger must be corrected to lock items by serial number only, and a one-time SQL script must release the 4,808 pristine units back to AVAILABLE_01.",
    confidenceLevel: "High",
    confidenceScore: 99,
    confidenceRationale: "Physical warehouse barcode scans confirmed 4,808 factory-sealed units in Dallas and Chicago.",

    // 7. Recommended Actions
    recommendedActions: [
      {
        id: 1,
        title: "Execute SQL Recovery Script & Fix Trigger Granularity",
        description: "Run UPDATE inventory SET status = 'AVAILABLE_01' WHERE condition = 'FACTORY_SEALED'; rewrite stored procedure to scope updates strictly to individual unit barcodes.",
        expectedOutcome: "Instantly unlocks $340,000 of sellable electronics across storefronts.",
        priority: "High",
        targetSystem: "ERP Core Database"
      },
      {
        id: 2,
        title: "Establish Physical vs Sellable Discrepancy Monitoring",
        description: "Create an automated daily audit check alerting if Physical Count > Sellable Count by more than 50 units for top 100 SKUs.",
        expectedOutcome: "Prevents future phantom stockouts from going unnoticed.",
        priority: "High",
        targetSystem: "Data Pipeline & Grafana Alerts"
      }
    ],

    // 8. Measure Impact
    impactMetrics: {
      metricName: "Sellable Inventory Value & Restored Sales",
      beforeCorrection: "$0 Sellable ($340k Loss)",
      afterCorrection: "$340,000 Sellable Available",
      recoveredValue: "$340,000 Inventory Unlocked",
      reportingAccuracyBefore: "0% Sellable (False Quarantine)",
      reportingAccuracyAfter: "99.8% Synchronization",
      summaryNote: "Database trigger patched. All 12 flagship SKUs restored to live store availability within 15 minutes."
    },

    datasetName: "Warehouse_ERP_Inventory_Ledger.csv",
    csvData: `SKU,ProductName,Warehouse,BinLocation,PhysicalStock,SellableStock,StatusCode,UnitCost
ELEC-4K-OLED-65,65" 4K OLED Smart TV,Dallas DC-01,Aisle-14-Pallet-02,420,0,DAMAGED_99,1200.00
ELEC-ANC-HEADPHONE,ANC Wireless Headphones,Dallas DC-01,Aisle-14-Pallet-04,850,0,DAMAGED_99,280.00
ELEC-CONSOLE-X,Next-Gen Gaming Console,Chicago DC-04,Aisle-15-Pallet-01,620,0,DAMAGED_99,499.00
ELEC-SOUNDBAR-PRO,Dolby Atmos Soundbar,Dallas DC-01,Aisle-14-Pallet-06,340,0,DAMAGED_99,350.00
HOME-BLANKET-01,Winter Wool Blanket,New Jersey DC-02,Aisle-08-Pallet-01,600,600,AVAILABLE_01,65.00
ELEC-4K-OLED-75,75" 4K OLED Smart TV,Chicago DC-04,Aisle-15-Pallet-03,280,0,DAMAGED_99,1800.00`,
    columnDescriptions: {
      "SKU": "Stock keeping unit alphanumeric identifier",
      "ProductName": "Commercial product title",
      "Warehouse": "Physical fulfillment distribution center",
      "BinLocation": "Warehouse aisle and pallet rack slot",
      "PhysicalStock": "Actual physical count of units on pallet",
      "SellableStock": "Quantity available for online customer checkout",
      "StatusCode": "ERP allocation state (AVAILABLE_01 vs DAMAGED_99)",
      "UnitCost": "Wholesale / retail value per unit ($)"
    },
    starterCode: `import pandas as pd

# 1. Identify phantom stockouts (Physical stock > 0 but Sellable == 0)
phantom_stock = df[(df['PhysicalStock'] > 0) & (df['SellableStock'] == 0)]
print("=== 1. PHANTOM QUARANTINED INVENTORY ===")
print(phantom_stock[['SKU', 'ProductName', 'Warehouse', 'PhysicalStock', 'SellableStock', 'StatusCode']])

# 2. Calculate blocked inventory dollar value
blocked_value = (phantom_stock['PhysicalStock'] * phantom_stock['UnitCost']).sum()
print(f"Total Blocked Inventory Value: \${blocked_value:,.2f}")
`
  }
];

