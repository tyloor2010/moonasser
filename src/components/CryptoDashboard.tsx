import { TrendingUp, TrendingDown, DollarSign, Activity, BarChart3, Zap } from "lucide-react";
import { Card } from "@/components/ui/card";

const CryptoDashboard = () => {
  const marketData = [
    {
      name: "Bitcoin",
      symbol: "BTC",
      price: "$67,234.50",
      change: "+5.24%",
      trend: "up",
      volume: "$32.4B",
      marketCap: "$1.31T",
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      price: "$3,456.78",
      change: "+3.87%",
      trend: "up",
      volume: "$18.2B",
      marketCap: "$415.6B",
    },
    {
      name: "Solana",
      symbol: "SOL",
      price: "$156.23",
      change: "-2.15%",
      trend: "down",
      volume: "$4.8B",
      marketCap: "$72.3B",
    },
    {
      name: "Cardano",
      symbol: "ADA",
      price: "$0.68",
      change: "+1.92%",
      trend: "up",
      volume: "$1.2B",
      marketCap: "$24.1B",
    },
  ];

  const tradingStats = [
    {
      icon: <DollarSign className="w-6 h-6" />,
      label: "Total Portfolio Value",
      value: "$124,567",
      change: "+12.4%",
      trend: "up",
    },
    {
      icon: <Activity className="w-6 h-6" />,
      label: "24h Trading Volume",
      value: "$45,234",
      change: "+8.7%",
      trend: "up",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      label: "Active Positions",
      value: "12",
      change: "+3",
      trend: "up",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: "Win Rate",
      value: "68.5%",
      change: "+2.3%",
      trend: "up",
    },
  ];

  return (
    <section className="relative py-20 bg-background" id="crypto-dashboard">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            Crypto Trading Dashboard
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time market insights and trading performance analytics
          </p>
        </div>

        {/* Trading Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {tradingStats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    stat.trend === "up" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {stat.trend === "up" ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Market Overview */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold mb-6">Market Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {marketData.map((crypto, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-bold mb-1">{crypto.name}</h4>
                    <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
                  </div>
                  <div
                    className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                      crypto.trend === "up"
                        ? "bg-green-500/10 text-green-500"
                        : "bg-red-500/10 text-red-500"
                    }`}
                  >
                    {crypto.trend === "up" ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {crypto.change}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <p className="text-3xl font-bold text-primary mb-1">
                      {crypto.price}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">24h Volume</p>
                      <p className="text-sm font-semibold">{crypto.volume}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Market Cap</p>
                      <p className="text-sm font-semibold">{crypto.marketCap}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Analysis Note */}
        <Card className="p-6 bg-card/50 border-border">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-lg bg-primary/10 text-primary">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2">Market Analysis</h4>
              <p className="text-muted-foreground">
                Based on current market trends and technical indicators, the crypto market
                is showing strong bullish momentum. Key resistance levels are being tested
                across major assets. Risk management and proper position sizing remain
                crucial in this volatile environment.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CryptoDashboard;
