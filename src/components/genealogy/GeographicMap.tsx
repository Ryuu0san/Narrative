import { Card } from "@/components/ui/card";
import { MapPinIcon, HomeIcon } from "lucide-react";

const GeographicMap = () => {
  const locations = [
    { name: "Roma, Italia", type: "Nascita", count: 5, lat: 41.9028, lng: 12.4964 },
    { name: "Milano, Italia", type: "Residenza", count: 3, lat: 45.4642, lng: 9.19 },
    { name: "Napoli, Italia", type: "Matrimonio", count: 2, lat: 40.8518, lng: 14.2681 }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-muted/20 p-6 shadow-elegant">
        <h2 className="mb-4 text-xl font-bold text-foreground">Mappa Geografica</h2>
        <p className="text-muted-foreground">
          Visualizza i luoghi significativi nella storia della tua famiglia: nascite, matrimoni, residenze e spostamenti.
        </p>
      </Card>

      {/* Map Placeholder */}
      <Card className="relative h-96 overflow-hidden bg-muted shadow-elegant">
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <MapPinIcon className="mx-auto h-16 w-16 text-primary opacity-50" />
            <p className="mt-4 text-sm text-muted-foreground">
              Mappa interattiva (integrazione Mapbox in arrivo)
            </p>
          </div>
        </div>
      </Card>

      {/* Locations List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {locations.map((location, index) => (
          <Card 
            key={index} 
            className="group cursor-pointer border-2 p-4 transition-all hover:border-primary hover:shadow-glow"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary-glow/20">
                <HomeIcon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-foreground">{location.name}</h3>
                <p className="text-sm text-muted-foreground">{location.type}</p>
                <p className="mt-1 text-xs text-accent">{location.count} eventi</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default GeographicMap;
