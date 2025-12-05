// TMG (Talaat Moustafa Group) Financial Data
export const TMG_FINANCIALS = [
    {
        period: "9M Ended 30/09/2025",
        revenue: 38.32,
        operating_profit: 15.2,
        net_profit: 12.63,
        total_assets: 418.53,
        total_liabilities: 268.0,
        equity: 150.53,
        operating_cf: 1.05,
        investing_cf: -18.5,
        financing_cf: 12.3
    },
    {
        period: "9M Ended 30/09/2024",
        revenue: 27.96,
        operating_profit: 10.8,
        net_profit: 7.41,
        total_assets: 355.17,
        total_liabilities: 225.29,
        equity: 129.88,
        operating_cf: 16.69,
        investing_cf: -12.2,
        financing_cf: 8.5
    },
    {
        period: "As of 31/12/2024",
        revenue: 35.5,
        operating_profit: 12.5,
        net_profit: 9.2,
        total_assets: 355.17,
        total_liabilities: 225.29,
        equity: 129.88,
        operating_cf: 18.5,
        investing_cf: -14.0,
        financing_cf: 10.2
    }
];

// Customer Orders CSV Data
export const CUSTOMER_ORDERS_CSV = [
    {
        customer_name: "Mohamed Ahmed",
        email: "mohamed.ahmed@example.com",
        amount: 125000,
        order_date: "2024-11-15",
        active: true
    },
    {
        customer_name: "Fatima Hassan",
        email: "fatima.hassan@example.com",
        amount: 89500,
        order_date: "2024-11-20",
        active: true
    },
    {
        customer_name: "Ali Mahmoud",
        email: "ali.mahmoud@example.com",
        amount: 156000,
        order_date: "2024-11-22",
        active: false
    },
    {
        customer_name: "Sara Ibrahim",
        email: "sara.ibrahim@example.com",
        amount: 203000,
        order_date: "2024-11-25",
        active: true
    },
    {
        customer_name: "Omar Khaled",
        email: "omar.khaled@example.com",
        amount: 98000,
        order_date: "2024-11-28",
        active: true
    }
];

// Calculated Metrics
export const calculateMetrics = () => {
    const current = TMG_FINANCIALS[0]; // 9M 2025
    const previous = TMG_FINANCIALS[1]; // 9M 2024

    return {
        revenueGrowth: ((current.revenue / previous.revenue - 1) * 100).toFixed(1),
        netProfitMargin: ((current.net_profit / current.revenue) * 100).toFixed(2),
        debtToEquity: (current.total_liabilities / current.equity).toFixed(2),
        debtToEquityPrevious: (previous.total_liabilities / previous.equity).toFixed(2)
    };
};

export default {
    TMG_FINANCIALS,
    CUSTOMER_ORDERS_CSV,
    calculateMetrics
};
