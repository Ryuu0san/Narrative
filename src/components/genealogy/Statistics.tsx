import { Card } from "@/components/ui/card";
import { BarChart3Icon, TrendingUpIcon, UsersIcon, BriefcaseIcon } from "lucide-react";

const Statistics = () => {
  const stats = [
    {
      title: "Membri Totali",
      value: "127",
      icon: UsersIcon,
      trend: "+12 questo mese",
      color: "from-primary to-primary-glow"
    },
    {
      title: "Età Media",
      value: "76 anni",
      icon: TrendingUpIcon,
      trend: "Generazioni: 5",
      color: "from-accent to-secondary"
    },
    {
      title: "Mestieri Unici",
      value: "32",
      icon: BriefcaseIcon,
      trend: "Più comune: Agricoltore",
      color: "from-secondary to-accent"
    },
    {
      title: "Luoghi",
      value: "18",
      icon: BarChart3Icon,
      trend: "3 paesi",
      color: "from-primary-glow to-primary"
    }
  ];

  const topOccupations = [
    { name: "Agricoltore", count: 34 },
    { name: "Insegnante", count: 18 },
    { name: "Commerciante", count: 15 },
    { name: "Artigiano", count: 12 },
    { name: "Impiegato", count: 9 }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-muted/20 p-6 shadow-elegant">
        <h2 className="mb-4 text-xl font-bold text-foreground">Statistiche Familiari</h2>
        <p className="text-muted-foreground">
          Analisi approfondita della storia della tua famiglia: demografia, professioni, distribuzione geografica.
        </p>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card 
              key={index}
              className="group relative overflow-hidden border-2 p-6 transition-all hover:border-primary hover:shadow-glow"
            >
              <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full bg-gradient-to-br opacity-10 transition-all group-hover:opacity-20" 
                style={{ backgroundImage: `linear-gradient(135deg, var(--primary), var(--primary-glow))` }}
              />
              <div className="relative">
                <div className="mb-3 flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${stat.color}`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm font-medium text-muted-foreground">{stat.title}</div>
                <div className="mt-2 text-xs text-accent">{stat.trend}</div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Top Occupations */}
      <Card className="p-6 shadow-elegant">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Mestieri più Comuni</h3>
        <div className="space-y-3">
          {topOccupations.map((occupation, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary-glow/20 text-sm font-semibold text-primary">
                {index + 1}
              </div>
              <div className="flex-1">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">{occupation.name}</span>
                  <span className="text-sm text-muted-foreground">{occupation.count} persone</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-muted">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary-glow transition-all"
                    style={{ width: `${(occupation.count / topOccupations[0].count) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Statistics;
