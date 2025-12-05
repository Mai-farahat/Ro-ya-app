// Realistic organizational/sales data for demo purposes
export const organizationData = {
    companyName: "TechVision Solutions",
    datasetName: "Q4 2024 Sales & Operations",
    lastUpdated: "December 3, 2024",

    // Summary Metrics
    metrics: {
        totalRows: 15847,
        totalColumns: 24,
        missingValues: 342,
        cleanPercentage: 97.8,
        timeRange: "Oct 1 - Dec 3, 2024"
    },

    // Sales by Region
    salesByRegion: [
        { region: "North America", sales: 2847500, percentage: 42, growth: "+12%" },
        { region: "Europe", sales: 1923400, percentage: 28, growth: "+8%" },
        { region: "Asia Pacific", sales: 1456200, percentage: 21, growth: "+15%" },
        { region: "Middle East", sales: 608900, percentage: 9, growth: "+22%" }
    ],

    // Monthly Sales Trend
    monthlySales: [
        { month: "Jan", revenue: 485000, target: 450000 },
        { month: "Feb", revenue: 512000, target: 480000 },
        { month: "Mar", revenue: 548000, target: 520000 },
        { month: "Apr", revenue: 523000, target: 510000 },
        { month: "May", revenue: 567000, target: 540000 },
        { month: "Jun", revenue: 602000, target: 570000 },
        { month: "Jul", revenue: 589000, target: 580000 },
        { month: "Aug", revenue: 634000, target: 600000 },
        { month: "Sep", revenue: 678000, target: 630000 },
        { month: "Oct", revenue: 712000, target: 670000 },
        { month: "Nov", revenue: 745000, target: 700000 },
        { month: "Dec", revenue: 689000, target: 720000 }
    ],

    // Top Products
    topProducts: [
        { name: "Enterprise Suite Pro", sales: 1247, revenue: 2494000, growth: "+18%" },
        { name: "Cloud Analytics Platform", sales: 956, revenue: 1912000, growth: "+24%" },
        { name: "Security Shield Advanced", sales: 834, revenue: 1668000, growth: "+15%" },
        { name: "Data Integration Hub", sales: 723, revenue: 1446000, growth: "+12%" },
        { name: "AI Assistant Plus", sales: 612, revenue: 1224000, growth: "+31%" }
    ],

    // Department Performance
    departments: [
        { name: "Sales", employees: 124, performance: 94, budget: 2400000 },
        { name: "Engineering", employees: 187, performance: 91, budget: 5600000 },
        { name: "Marketing", employees: 45, performance: 88, budget: 1800000 },
        { name: "Customer Success", employees: 89, performance: 96, budget: 1200000 },
        { name: "Operations", employees: 67, performance: 89, budget: 1400000 }
    ],

    // AI Insights
    insights: [
        {
            type: "trend",
            priority: "high",
            title: "Revenue Growth Acceleration",
            description: "Sales increased by 18% compared to Q3. North America and Middle East showing strongest growth.",
            confidence: 94
        },
        {
            type: "anomaly",
            priority: "medium",
            title: "December Performance Gap",
            description: "December revenue 4.3% below target. Likely due to holiday season - typical Q4 pattern.",
            confidence: 87
        },
        {
            type: "opportunity",
            priority: "high",
            title: "AI Assistant Plus Trending",
            description: "AI Assistant Plus showing 31% growth - highest among all products. Consider increasing marketing budget.",
            confidence: 91
        },
        {
            type: "prediction",
            priority: "medium",
            title: "Q1 2025 Forecast",
            description: "Based on current trajectory, Q1 2025 projected revenue: $2.1M (+14% YoY)",
            confidence: 89
        }
    ],

    // Sample Data Rows (for preview)
    sampleData: [
        { id: 1, date: "2024-12-01", product: "Enterprise Suite Pro", region: "North America", sales: 15, revenue: 30000, customer: "Acme Corp" },
        { id: 2, date: "2024-12-01", product: "Cloud Analytics Platform", region: "Europe", sales: 8, revenue: 16000, customer: "TechGlobal Ltd" },
        { id: 3, date: "2024-12-02", product: "Security Shield Advanced", region: "Asia Pacific", sales: 12, revenue: 24000, customer: "DataSystems Inc" },
        { id: 4, date: "2024-12-02", product: "AI Assistant Plus", region: "Middle East", sales: 20, revenue: 40000, customer: "Innovation Hub" },
        { id: 5, date: "2024-12-03", product: "Data Integration Hub", region: "North America", sales: 6, revenue: 12000, customer: "CloudFirst Co" },
        { id: 6, date: "2024-12-03", product: "Enterprise Suite Pro", region: "Europe", sales: 11, revenue: 22000, customer: "European Dynamics" },
        { id: 7, date: "2024-11-30", product: "Cloud Analytics Platform", region: "Asia Pacific", sales: 9, revenue: 18000, customer: "Pacific Solutions" },
        { id: 8, date: "2024-11-30", product: "Security Shield Advanced", region: "North America", sales: 14, revenue: 28000, customer: "SecureNet LLC" }
    ]
};

export default organizationData;
