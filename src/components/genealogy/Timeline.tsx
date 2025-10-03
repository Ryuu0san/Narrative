import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, HeartIcon, BriefcaseIcon, HomeIcon } from "lucide-react";

const Timeline = () => {
  const events = [
    {
      year: "1920",
      type: "birth",
      title: "Nascita di Giovanni Rossi",
      description: "Roma, Italia",
      icon: CalendarIcon
    },
    {
      year: "1942",
      type: "marriage",
      title: "Matrimonio Giovanni e Maria",
      description: "Napoli, Italia",
      icon: HeartIcon
    },
    {
      year: "1945",
      type: "birth",
      title: "Nascita di Maria Rossi",
      description: "Roma, Italia",
      icon: CalendarIcon
    },
    {
      year: "1950",
      type: "occupation",
      title: "Giovanni diventa capofamiglia",
      description: "Avvia attività agricola",
      icon: BriefcaseIcon
    },
    {
      year: "1965",
      type: "move",
      title: "Trasferimento a Milano",
      description: "La famiglia si trasferisce al nord",
      icon: HomeIcon
    },
    {
      year: "1970",
      type: "birth",
      title: "Nascita di Paolo Bianchi",
      description: "Milano, Italia",
      icon: CalendarIcon
    }
  ];

  const getEventColor = (type: string) => {
    switch (type) {
      case "birth": return "from-primary to-primary-glow";
      case "marriage": return "from-accent to-secondary";
      case "occupation": return "from-secondary to-accent";
      case "move": return "from-primary-glow to-primary";
      default: return "from-primary to-primary-glow";
    }
  };

  const getEventBadge = (type: string) => {
    switch (type) {
      case "birth": return { text: "Nascita", variant: "default" as const };
      case "marriage": return { text: "Matrimonio", variant: "secondary" as const };
      case "occupation": return { text: "Professione", variant: "outline" as const };
      case "move": return { text: "Trasferimento", variant: "default" as const };
      default: return { text: "Evento", variant: "default" as const };
    }
  };

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-muted/20 p-6 shadow-elegant">
        <h2 className="mb-4 text-xl font-bold text-foreground">Timeline Storica</h2>
        <p className="text-muted-foreground">
          Esplora gli eventi chiave della tua famiglia attraverso il tempo: nascite, matrimoni, carriere e spostamenti.
        </p>
      </Card>

      <div className="relative space-y-4">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary-glow to-transparent" />

        {events.map((event, index) => {
          const Icon = event.icon;
          const badge = getEventBadge(event.type);
          
          return (
            <div key={index} className="relative flex gap-4 pl-16">
              {/* Year Badge */}
              <div className="absolute left-0 flex h-16 w-16 items-center justify-center">
                <div className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br ${getEventColor(event.type)} shadow-glow`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>

              {/* Event Card */}
              <Card className="group flex-1 border-2 p-4 transition-all hover:border-primary hover:shadow-glow">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-2">
                      <Badge variant={badge.variant}>{badge.text}</Badge>
                      <span className="text-sm font-semibold text-accent">{event.year}</span>
                    </div>
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{event.description}</p>
                  </div>
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
