import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TreePineIcon, MapIcon, BarChartIcon, CalendarIcon, TrophyIcon, LogOutIcon } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import FamilyTreeView from "@/components/genealogy/FamilyTreeView";
import GeographicMap from "@/components/genealogy/GeographicMap";
import Statistics from "@/components/genealogy/Statistics";
import Timeline from "@/components/genealogy/Timeline";
import Gamification from "@/components/genealogy/Gamification";
import CreateTreeDialog from "@/components/genealogy/CreateTreeDialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FamilyTree {
  id: string;
  name: string;
  description: string | null;
}

const Index = () => {
  const { user, loading: authLoading, signOut } = useAuth();
  const navigate = useNavigate();
  const [trees, setTrees] = useState<FamilyTree[]>([]);
  const [selectedTreeId, setSelectedTreeId] = useState<string>("");
  const [loadingTrees, setLoadingTrees] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  const loadTrees = async () => {
    if (!user) return;
    
    setLoadingTrees(true);
    try {
      const { data, error } = await supabase
        .from("family_trees")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      if (data && data.length > 0) {
        setTrees(data);
        if (!selectedTreeId) {
          setSelectedTreeId(data[0].id);
        }
      }
    } catch (error) {
      console.error("Error loading trees:", error);
    } finally {
      setLoadingTrees(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadTrees();
    }
  }, [user]);

  if (authLoading || loadingTrees) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Caricamento...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <header className="border-b bg-card shadow-sm">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <TreePineIcon className="h-8 w-8 text-primary" />
            <h1 className="font-display text-2xl font-bold text-foreground">Natively</h1>
          </div>
          <div className="flex items-center gap-4">
            {trees.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Albero:</span>
                <Select value={selectedTreeId} onValueChange={setSelectedTreeId}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {trees.map((tree) => (
                      <SelectItem key={tree.id} value={tree.id}>
                        {tree.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <CreateTreeDialog onTreeCreated={loadTrees} />
            <Button variant="outline" onClick={signOut}>
              <LogOutIcon className="mr-2 h-4 w-4" />
              Esci
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {trees.length === 0 ? (
          <Card className="p-12 text-center">
            <TreePineIcon className="mx-auto mb-4 h-16 w-16 text-primary opacity-50" />
            <h2 className="mb-2 font-display text-2xl font-bold text-foreground">
              Inizia il Tuo Albero Genealogico
            </h2>
            <p className="mb-6 text-muted-foreground">
              Crea il tuo primo albero genealogico e inizia a documentare la storia della tua famiglia.
            </p>
            <CreateTreeDialog onTreeCreated={loadTrees} />
          </Card>
        ) : (
          <>
            <Card className="mb-6 bg-gradient-to-r from-primary/10 via-primary-glow/10 to-accent/10 p-6 shadow-elegant">
              <h2 className="mb-2 font-display text-3xl font-bold text-foreground">
                {trees.find((t) => t.id === selectedTreeId)?.name}
              </h2>
              <p className="text-muted-foreground">
                {trees.find((t) => t.id === selectedTreeId)?.description || 
                  "Esplora e documenta la storia della tua famiglia attraverso generazioni."}
              </p>
            </Card>

            <Tabs defaultValue="tree" className="w-full">
              <TabsList className="grid w-full grid-cols-5 bg-muted/50">
                <TabsTrigger value="tree" className="gap-2">
                  <TreePineIcon className="h-4 w-4" />
                  Albero
                </TabsTrigger>
                <TabsTrigger value="map" className="gap-2">
                  <MapIcon className="h-4 w-4" />
                  Mappa
                </TabsTrigger>
                <TabsTrigger value="stats" className="gap-2">
                  <BarChartIcon className="h-4 w-4" />
                  Statistiche
                </TabsTrigger>
                <TabsTrigger value="timeline" className="gap-2">
                  <CalendarIcon className="h-4 w-4" />
                  Timeline
                </TabsTrigger>
                <TabsTrigger value="achievements" className="gap-2">
                  <TrophyIcon className="h-4 w-4" />
                  Obiettivi
                </TabsTrigger>
              </TabsList>

              <div className="mt-6">
                <TabsContent value="tree">
                  <FamilyTreeView treeId={selectedTreeId} />
                </TabsContent>
                <TabsContent value="map">
                  <GeographicMap />
                </TabsContent>
                <TabsContent value="stats">
                  <Statistics />
                </TabsContent>
                <TabsContent value="timeline">
                  <Timeline />
                </TabsContent>
                <TabsContent value="achievements">
                  <Gamification />
                </TabsContent>
              </div>
            </Tabs>
          </>
        )}
      </main>
    </div>
  );
};

export default Index;
