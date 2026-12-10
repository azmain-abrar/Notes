import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NoteItem({ note, onEdit, onDelete }) {
  const created = note.createdAt?.toDate ? note.createdAt.toDate().toLocaleString() : "Saving...";
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="break-words text-lg">{note.title}</CardTitle>
        <p className="text-xs text-muted-foreground">{created}</p>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words text-sm">{note.content}</p>
        <div className="mt-4 flex gap-2">
          <Button size="sm" variant="outline" onClick={() => onEdit(note)}>Edit</Button>
          <Button size="sm" variant="destructive" onClick={() => onDelete(note)}>Delete</Button>
        </div>
      </CardContent>
    </Card>
  );
}
