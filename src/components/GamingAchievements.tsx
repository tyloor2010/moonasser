import { Trophy, Target, Zap, Award, Gamepad2, Medal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TrophyCase from "@/components/TrophyCase";

const GamingAchievements = () => {
  const stats = [
    {
      icon: <Trophy className="w-6 h-6" />,
      label: "Tournament Wins",
      value: "47",
      color: "text-yellow-500",
    },
    {
      icon: <Target className="w-6 h-6" />,
      label: "Win Rate",
      value: "73.5%",
      color: "text-green-500",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: "Games Played",
      value: "1,234",
      color: "text-blue-500",
    },
    {
      icon: <Award className="w-6 h-6" />,
      label: "Career Goals",
      value: "2,856",
      color: "text-purple-500",
    },
  ];

  const achievements = [
    {
      title: "Abu Dhabi FC 25 Championship",
      rank: "2nd Place",
      description: "Runner-up in the prestigious Abu Dhabi FC 25 tournament",
      date: "2025",
      icon: <Medal className="w-8 h-8" />,
      highlight: true,
    },
    {
      title: "Division 1 Elite",
      rank: "Top 1%",
      description: "Reached and maintained Division 1 Elite status",
      date: "2024-2025",
      icon: <Trophy className="w-8 h-8" />,
    },
    {
      title: "FUT Champions Finalist",
      rank: "Rank 3",
      description: "Consistent top-tier finishes in FUT Champions Weekend League",
      date: "Season 3-5",
      icon: <Award className="w-8 h-8" />,
    },
    {
      title: "Pro Clubs Legend",
      rank: "Level 50",
      description: "Maximum level achieved in Pro Clubs with 500+ appearances",
      date: "2024",
      icon: <Gamepad2 className="w-8 h-8" />,
    },
  ];

  const highlights = [
    {
      title: "Undefeated Streak",
      value: "28 Games",
      description: "Longest winning streak in competitive matches",
    },
    {
      title: "Perfect Weekend",
      value: "20-0",
      description: "Flawless FUT Champions Weekend League record",
    },
    {
      title: "Hat-Trick Master",
      value: "156",
      description: "Total hat-tricks scored across all game modes",
    },
    {
      title: "Clean Sheets",
      value: "542",
      description: "Defensive excellence with zero goals conceded",
    },
  ];

  return (
    <section className="relative py-20 bg-card/30" id="gaming-achievements">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 glow-text">
            Gaming Achievements
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            EA Sports competitive gaming stats and tournament accomplishments
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
            >
              <div className={`mb-4 ${stat.color}`}>{stat.icon}</div>
              <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Major Achievements */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold mb-6">Major Achievements</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card
                key={index}
                className={`p-6 bg-card border-border transition-all duration-300 hover:shadow-lg ${
                  achievement.highlight
                    ? "border-yellow-500/50 hover:border-yellow-500 hover:shadow-yellow-500/20"
                    : "hover:border-primary/50 hover:shadow-primary/20"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-lg ${
                      achievement.highlight
                        ? "bg-yellow-500/10 text-yellow-500"
                        : "bg-primary/10 text-primary"
                    }`}
                  >
                    {achievement.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-lg font-bold">{achievement.title}</h4>
                      {achievement.highlight && (
                        <Badge variant="default" className="bg-yellow-500 text-black">
                          Featured
                        </Badge>
                      )}
                    </div>
                    <Badge
                      variant="outline"
                      className={`mb-3 ${
                        achievement.highlight
                          ? "border-yellow-500/50 text-yellow-500"
                          : ""
                      }`}
                    >
                      {achievement.rank}
                    </Badge>
                    <p className="text-sm text-muted-foreground mb-2">
                      {achievement.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.date}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Interactive Trophy Case */}
        <div className="mb-12">
          <TrophyCase />
        </div>

        {/* Performance Highlights */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Performance Highlights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all duration-300"
              >
                <h4 className="text-sm font-medium text-muted-foreground mb-2">
                  {highlight.title}
                </h4>
                <p className="text-2xl font-bold text-primary mb-2">
                  {highlight.value}
                </p>
                <p className="text-xs text-muted-foreground">
                  {highlight.description}
                </p>
              </Card>
            ))}
          </div>
        </div>

        {/* Featured Achievement Callout */}
        <Card className="mt-12 p-8 bg-gradient-to-r from-yellow-500/10 to-primary/10 border-yellow-500/30">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="p-4 rounded-full bg-yellow-500/20 text-yellow-500">
              <Medal className="w-12 h-12" />
            </div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-2">
                2nd Place - Abu Dhabi FC 25 Championship
              </h3>
              <p className="text-muted-foreground">
                Competed against the best players in the region and secured runner-up position
                in one of the most prestigious FC 25 tournaments in Abu Dhabi.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default GamingAchievements;
