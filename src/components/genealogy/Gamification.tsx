import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AwardIcon, TrophyIcon, StarIcon, ZapIcon } from "lucide-react";

const Gamification = () => {
  const achievements = [
    {
      id: 1,
      title: "Scopritore di Radici",
      description: "Aggiungi i tuoi primi 10 membri familiari",
      icon: AwardIcon,
      progress: 10,
      maxProgress: 10,
      unlocked: true,
      points: 100
    },
    {
      id: 2,
      title: "Storico della Famiglia",
      description: "Carica 25 documenti storici",
      icon: TrophyIcon,
      progress: 18,
      maxProgress: 25,
      unlocked: false,
      points: 250
    },
    {
      id: 3,
      title: "Cartografo Genealogico",
      description: "Aggiungi luoghi per 15 eventi",
      icon: StarIcon,
      progress: 12,
      maxProgress: 15,
      unlocked: false,
      points: 150
    },
    {
      id: 4,
      title: "Custode della Memoria",
      description: "Completa 3 generazioni complete",
      icon: ZapIcon,
      progress: 2,
      maxProgress: 3,
      unlocked: false,
      points: 300
    }
  ];

  const totalPoints = achievements.reduce((sum, a) => sum + (a.unlocked ? a.points : 0), 0);
  const level = Math.floor(totalPoints / 200) + 1;
  const nextLevelPoints = level * 200;

  return (
    <div className="space-y-6">
      {/* Profile Card */}
      <Card className="bg-gradient-to-br from-card to-muted/20 p-6 shadow-elegant">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground">I Tuoi Traguardi</h2>
            <p className="text-muted-foreground">Sblocca achievement esplorando la tua storia familiare</p>
          </div>
          <div className="text-right">
            <div className="mb-1 flex items-center gap-2">
              <TrophyIcon className="h-5 w-5 text-accent" />
              <span className="text-2xl font-bold text-foreground">{totalPoints}</span>
            </div>
            <p className="text-sm text-muted-foreground">Punti Totali</p>
          </div>
        </div>
      </Card>

      {/* Level Progress */}
      <Card className="p-6 shadow-elegant">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-glow text-sm font-bold text-white">
                {level}
              </div>
              <div>
                <div className="font-semibold text-foreground">Livello {level}</div>
                <div className="text-xs text-muted-foreground">
                  {nextLevelPoints - totalPoints} punti al prossimo livello
                </div>
              </div>
            </div>
            <Badge className="bg-gradient-to-r from-accent to-secondary">
              {Math.round((totalPoints % 200) / 2)}%
            </Badge>
          </div>
          <Progress value={(totalPoints % 200) / 2} className="h-3" />
        </div>
      </Card>

      {/* Achievements Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {achievements.map((achievement) => {
          const Icon = achievement.icon;
          const progressPercentage = (achievement.progress / achievement.maxProgress) * 100;

          return (
            <Card 
              key={achievement.id}
              className={`group relative overflow-hidden border-2 p-6 transition-all ${
                achievement.unlocked 
                  ? 'border-primary bg-gradient-to-br from-primary/5 to-primary-glow/5 shadow-glow' 
                  : 'border-border hover:border-primary hover:shadow-elegant'
              }`}
            >
              {achievement.unlocked && (
                <div className="absolute right-3 top-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent to-secondary">
                    <StarIcon className="h-4 w-4 text-white" fill="white" />
                  </div>
                </div>
              )}

              <div className="mb-4 flex items-center gap-3">
                <div className={`flex h-12 w-12 items-center justify-center rounded-lg ${
                  achievement.unlocked 
                    ? 'bg-gradient-to-br from-primary to-primary-glow' 
                    : 'bg-muted'
                }`}>
                  <Icon className={`h-6 w-6 ${achievement.unlocked ? 'text-white' : 'text-muted-foreground'}`} />
                </div>
                <div className="flex-1">
                  <h3 className={`font-semibold ${achievement.unlocked ? 'text-primary' : 'text-foreground'}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Progresso</span>
                  <span className="font-semibold text-foreground">
                    {achievement.progress}/{achievement.maxProgress}
                  </span>
                </div>
                <Progress value={progressPercentage} className="h-2" />
                {achievement.unlocked && (
                  <div className="mt-3 flex items-center justify-between">
                    <Badge variant="secondary">Sbloccato!</Badge>
                    <span className="text-sm font-semibold text-accent">+{achievement.points} punti</span>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default Gamification;
