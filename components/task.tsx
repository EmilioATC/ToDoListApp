import { Id } from "@/convex/_generated/dataModel";
import { Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export type ToDo = {
    title: string;
    description: string;
    _id: Id<"tasks">;
    completed: boolean;
}

interface TaskProps {
    toDo: ToDo;
    onChangeCheckbox: (id: string) => void;
    onChangeInputDescription: (id: string, description: string) => void;
    onChangeInputTitle: (id: string, title: string) => void;
    onDelete: (id: string) => void;
}

export default function Task({ 
    toDo, 
    onChangeCheckbox, 
    onDelete, 
    onChangeInputDescription, 
    onChangeInputTitle 
}: TaskProps) {
    const taskId = toDo._id ?? "";

    return (
        <div className="group relative w-full bg-card border rounded-lg transition-all duration-200 hover:shadow-md hover:border-foreground/20 mb-3">
            <div className="absolute left-2 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing">
                <GripVertical className="w-4 h-4 text-muted-foreground" />
            </div>

            <div className="pl-10 pr-4 py-4 space-y-3">
                <div className="flex items-start gap-3">
                    <Checkbox
                        checked={toDo.completed}
                        onCheckedChange={() => onChangeCheckbox(taskId)}
                        className="mt-1"
                    />
                    
                    <div className="flex-1 min-w-0">
                        <Input
                            value={toDo.title}
                            onChange={(e) => onChangeInputTitle(taskId, e.target.value)}
                            placeholder="Título de la tarea"
                            className={cn(
                                "border-0 font-medium text-base bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0",
                                toDo.completed && "line-through text-muted-foreground"
                            )}
                        />
                    </div>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => onDelete(taskId)}
                        className="h-8 w-8 text-white hover:text-destructive shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Eliminar tarea</span>
                    </Button>
                </div>

                {/* Description */}
                <div className="pl-7">
                    <Textarea
                        value={toDo.description}
                        onChange={(e) => onChangeInputDescription(taskId, e.target.value)}
                        placeholder="Agregar descripción..."
                        className={cn(
                            "min-h-15 resize-none border-0  text-sm bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/50",
                            toDo.completed && "line-through text-muted-foreground"
                        )}
                    />
                </div>

                {/* Footer: Task ID */}
                {toDo._id && (
                    <div className="pl-7">
                        <p className="text-xs text-muted-foreground/60 font-mono">
                            ID: {toDo._id.slice(0, 12)}...
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}