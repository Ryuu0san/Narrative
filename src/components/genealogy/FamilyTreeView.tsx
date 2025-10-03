import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UserIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import AddMemberDialog from "./AddMemberDialog";

interface FamilyMember {
  id: string;
  first_name: string;
  last_name: string | null;
  birth_date: string | null;
  birth_place: string | null;
  occupation: string | null;
  parent_id: string | null;
  children?: FamilyMember[];
}

interface FamilyTreeViewProps {
  treeId: string;
}

const FamilyTreeView = ({ treeId }: FamilyTreeViewProps) => {
  const [members, setMembers] = useState<FamilyMember[]>([]);
  const [rootMember, setRootMember] = useState<FamilyMember | null>(null);
  const [loading, setLoading] = useState(true);

  const loadMembers = async () => {
    try {
      const { data, error } = await supabase
        .from("family_members")
        .select("*")
        .eq("tree_id", treeId);

      if (error) throw error;

      if (data) {
        setMembers(data as FamilyMember[]);
        buildTree(data as FamilyMember[]);
      }
    } catch (error) {
      console.error("Error loading members:", error);
    } finally {
      setLoading(false);
    }
  };

  const buildTree = (allMembers: FamilyMember[]) => {
    const memberMap = new Map<string, FamilyMember>();
    allMembers.forEach((member) => {
      memberMap.set(member.id, { ...member, children: [] });
    });

    let root: FamilyMember | null = null;
    allMembers.forEach((member) => {
      const node = memberMap.get(member.id)!;
      if (!member.parent_id) {
        root = node;
      } else {
        const parent = memberMap.get(member.parent_id);
        if (parent) {
          parent.children = parent.children || [];
          parent.children.push(node);
        }
      }
    });

    setRootMember(root);
  };

  useEffect(() => {
    loadMembers();
  }, [treeId]);

  const renderMember = (member: FamilyMember, level: number = 0) => (
    <div key={member.id} className="relative">
      <Card className="group relative overflow-hidden border-2 border-border bg-card p-4 shadow-elegant transition-all hover:border-primary hover:shadow-glow">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary-glow/20">
              <UserIcon className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">
                {member.first_name} {member.last_name}
              </h3>
              {member.birth_date && (
                <p className="text-sm text-muted-foreground">
                  Nato: {new Date(member.birth_date).toLocaleDateString('it-IT')}
                </p>
              )}
              {member.birth_place && (
                <p className="text-sm text-muted-foreground">{member.birth_place}</p>
              )}
              {member.occupation && (
                <p className="text-xs text-accent">{member.occupation}</p>
              )}
            </div>
          </div>
          <div className="opacity-0 transition-opacity group-hover:opacity-100">
            <AddMemberDialog treeId={treeId} parentId={member.id} onMemberAdded={loadMembers} />
          </div>
        </div>
      </Card>
      
      {member.children && member.children.length > 0 && (
        <div className="ml-8 mt-4 space-y-4 border-l-2 border-border pl-8">
          {member.children.map(child => renderMember(child, level + 1))}
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <p className="text-muted-foreground">Caricamento...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-card to-muted/20 p-6 shadow-elegant">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="mb-2 text-xl font-bold text-foreground">Albero Genealogico</h2>
            <p className="text-muted-foreground">
              Esplora la storia della tua famiglia attraverso generazioni.
            </p>
          </div>
          {members.length === 0 && (
            <AddMemberDialog treeId={treeId} onMemberAdded={loadMembers} />
          )}
        </div>
      </Card>

      {members.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground">
            Nessun membro nell'albero. Inizia aggiungendo il primo membro della famiglia.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {rootMember && renderMember(rootMember)}
        </div>
      )}
    </div>
  );
};

export default FamilyTreeView;
