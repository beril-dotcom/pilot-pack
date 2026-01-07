// 所有可配置的业务计划数据 - 修改此文件即可更新页面内容

export const businessPlanData = {
  // 标题区域
  header: {
    title: "Pilot Pack",
    subtitle: "Alumni to First Gift",
    planNumber: "Plan 1",
    presentedBy: "Fridge Channel",
  },

  // 核心声明
  oneSentence: {
    title: "The One-Sentence Statement",
    content:
      "Fridge Channel will conduct a verifiable, attributable Randomized Controlled Trial (RCT) over 8 weeks to validate if FC can drive more non-donors to complete their first gift while reducing drop-off rates—without sacrificing donor quality or institutional reputation for the sake of vanity metrics.",
  },

  // 试点目标
  objectives: {
    title: "Pilot Objectives",
    primary: {
      label: "Primary KPI",
      value: "Incremental New Donor Acquisition",
      description: "sustainers、recurring revenue、donor retention",
    },
    secondary: {
      label: "Secondary KPI",
      value: "Gift Completion Rate",
      description: "Conversion",
    },
    attribution: {
      label: "Attribution Rule",
      value: "14 Days",
      description:
        "A first gift completed within 14 days of the initial scan or landing page visit counts toward the primary metric.",
    },
  },

  // 目标受众
  target: {
    title: "Pilot Target",
    audience: "Non-donor Alumni / Prospective Donors",
    icon: "🎯",
  },

  // 方法论
  methodology: {
    title: "Methodology",
    treatment: {
      label: "Treatment Group",
      description: 'Receives the FC NFC Magnet; accesses "Impact Content + One-click Donation" page.',
    },
    control: {
      label: "Holdout Group",
      description: "Alumni with identical criteria who intentionally do not receive the magnet (maintained as BAU).",
    },
    grouping: {
      randomization: "Randomized by Alumni ID",
      stratification: "Stratified by Class Year (5-year bands)",
      split: "80/20 (or 90/10)",
    },
    success: [
      "Treatment group shows statistically significant increase in first-time donors",
      "Gift Completion Rate is demonstrably higher in the Treatment group",
    ],
  },

  // 可观测性
  observability: {
    title: "Observability Metrics",
    metrics: [
      {
        stage: "Scan",
        items: ["Distribution volume", "Activation rate", "Time to First Scan", "Scan Frequency"],
      },
      {
        stage: "Consume",
        items: ["Engagement depth", "Frequency / Duration", "Retention rate"],
      },
      {
        stage: "CTA",
        items: ["Donation triggers (clicks)", "Successful transactions", "Success Rate"],
      },
      {
        stage: "Guardrails",
        items: ["Post-donation engagement", "Returns within 30 days"],
      },
    ],
  },

  // 时间线
  timeline: {
    title: "Timeline",
    weeks: [
      {
        week: "0",
        label: "Kickoff",
        description: "Lock target audience, randomization logic, page destination, and tracking parameters",
      },
      {
        week: "1",
        label: "Design Finalization + Link Validation",
        description: 'Ensure the "Scan-to-Donate" flow is seamless',
      },
      {
        week: "2",
        label: "Prototyping Approval to Mass Production",
        description: "",
      },
      {
        week: "3",
        label: "Shipping / Deployment",
        description: "",
      },
      {
        week: "4–7",
        label: "Observation Window",
        description: "4 weeks of rolling data; primary attribution looks at a 7-day window",
      },
      {
        week: "8",
        label: "Final Review",
        description: "Conclusions + Recommendations: Scale / Iterate / Stop",
      },
    ],
  },

  // 最小输入
  inputs: {
    title: "Minimum Inputs",
    required: {
      label: "You Provide (Minimum)",
      items: [
        "Cohort rules / List OR Selection logic",
        'Success event definition (What counts as a "win"?)',
        "Landing Page / CTA destination URL(s)",
      ],
    },
    optional: {
      label: "If Available (Nice-to-have)",
      items: ["Donation/RSVP outcomes export", "Segment tags (Donor Type / Class Year)"],
    },
  },

  // FC 交付物
  deliverables: {
    title: "FC Deliverables",
    items: [
      {
        label: "Pilot Dashboard",
        description: "Full funnel visualization: Delivered → Scanned → Consumed → Clicked → Gift Completed",
      },
      {
        label: "Evidence Pack",
        description: "CSV + Proof Links for verification",
      },
      {
        label: "Conclusion Brief",
        description: '"True Incremental First Gifts" analysis + Next step recommendations',
      },
    ],
  },

  // 职责分工
  responsibilities: {
    title: "Roles & Responsibilities",
    fc: {
      label: "FC Responsibilities",
      items: [
        "Magnet design, production, and logistics",
        "Scan link validation and tracking setup",
        "Dashboard and Evidence Pack output",
      ],
    },
    university: {
      label: "University Responsibilities",
      items: [
        "Confirm pilot cohort rules",
        "Internal approvals (Brand / Compliance)",
        "Landing Page and Payment Gateway",
        'Data exports for "Donation Completion"',
      ],
    },
  },

  // 下一步
  nextSteps: {
    title: "Next Steps",
    items: [
      "Schedule a 15-minute Call",
    ],
  },

  // 页脚
  footer: {
    website: "https://fridgechannels.com/",
    email: "hello@fridgechannel.com",
    tagline: "Driving First Gifts Through Innovation",
  },
}
