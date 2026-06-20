import { useState } from "react";
import { useNavigate } from "react-router";
import { useTodos } from "@/hooks/useTodos";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Check, Trash2, Plus, Award, ClipboardList } from "lucide-react";

export function TodoPage() {
  const navigate = useNavigate();
  const { todos, addTodo, removeTodo, completeTodo, clearTodos } = useTodos();
  const [newTodoText, setNewTodoText] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodoText.trim()) return;
    addTodo(newTodoText.trim());
    setNewTodoText("");
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.isComplete).length;
  const activeCount = totalCount - completedCount;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const filteredTodos = todos.filter((todo) => {
    if (filter === "active") return !todo.isComplete;
    if (filter === "completed") return todo.isComplete;
    return true;
  });

  return (
    <div className="relative min-h-screen bg-[#09090b] text-[#fafafa] overflow-hidden py-12 px-4 md:px-8 flex items-center justify-center">
      {/* Immersive ambient glows */}
      <div className="absolute inset-0 bg-gradient-to-br from-lime-500/10 via-emerald-500/5 to-[#09090b] pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-2xl flex flex-col gap-6">
        {/* Navigation / Header Actions */}
        <div className="flex items-center justify-between">
          <Button
            onClick={() => navigate("/")}
            variant="ghost"
            className="text-[#a1a1aa] hover:text-[#fafafa] hover:bg-white/[0.06] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to menu
          </Button>

          {totalCount > 0 && completionPercentage === 100 && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-lime-500/10 border border-lime-500/20 text-xs font-semibold text-lime-400 animate-bounce">
              <Award className="w-3.5 h-3.5" />
              <span>All Tasks Completed!</span>
            </div>
          )}
        </div>

        {/* Main Card */}
        <Card className="bg-[#09090b]/40 border-white/[0.08] backdrop-blur-xl shadow-2xl overflow-hidden rounded-2xl">
          <CardHeader className="border-b border-white/[0.08] pb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-lime-500/10 border border-lime-500/20 text-lime-400">
                  <ClipboardList className="w-6 h-6" />
                </div>
                <div>
                  <CardTitle className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                    Todo Workspace
                  </CardTitle>
                  <CardDescription className="text-[#a1a1aa] text-xs">
                    Manage your tasks and stay productive
                  </CardDescription>
                </div>
              </div>
            </div>

            {/* Progress Section */}
            {totalCount > 0 && (
              <div className="mt-6 space-y-2">
                <div className="flex justify-between items-center text-xs text-[#a1a1aa]">
                  <span>Progress</span>
                  <span className="font-semibold text-lime-400">{completionPercentage}% Completed ({completedCount}/{totalCount})</span>
                </div>
                <div className="h-2 w-full bg-white/[0.05] rounded-full overflow-hidden border border-white/[0.08]">
                  <div
                    className="h-full bg-gradient-to-r from-lime-500 to-emerald-500 rounded-full transition-all duration-500 ease-out"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>
              </div>
            )}
          </CardHeader>

          <CardContent className="p-6 md:p-8 space-y-6">
            {/* Form Input */}
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                value={newTodoText}
                onChange={(e) => setNewTodoText(e.target.value)}
                placeholder="Add a new task..."
                className="bg-white/[0.02] border-white/[0.08] focus:border-lime-500/50 focus:ring-lime-500/20 text-[#fafafa] placeholder-[#52525b] rounded-xl h-11 transition-all"
              />
              <Button
                type="submit"
                className="bg-gradient-to-r from-lime-500 to-emerald-500 hover:from-lime-400 hover:to-emerald-400 text-black font-bold h-11 px-4 rounded-xl shadow-lg shadow-lime-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Add
              </Button>
            </form>

            {/* Filter Toggle Row */}
            <div className="flex gap-1.5 border-b border-white/[0.04] pb-4">
              {(["all", "active", "completed"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all cursor-pointer ${
                    filter === t
                      ? "bg-white/[0.08] text-[#fafafa] border border-white/[0.08]"
                      : "text-[#a1a1aa] hover:text-[#fafafa] hover:bg-white/[0.04]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Todo Items */}
            <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
              {filteredTodos.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-3">
                  <div className="p-3 rounded-full bg-white/[0.02] border border-white/[0.05] text-[#52525b]">
                    <ClipboardList className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#fafafa]">No tasks found</h3>
                    <p className="text-xs text-[#a1a1aa] max-w-[240px] mx-auto mt-1">
                      {filter === "all"
                        ? "Get started by typing a task in the field above."
                        : filter === "active"
                        ? "No active tasks in your list."
                        : "You haven't completed any tasks yet."}
                    </p>
                  </div>
                </div>
              ) : (
                filteredTodos.map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-center justify-between p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] transition-all group duration-200"
                  >
                    <div className="flex items-center gap-3.5 flex-1 min-w-0">
                      {todo.isComplete ? (
                        <div
                          className="flex items-center justify-center w-5 h-5 rounded-full bg-lime-500 text-black border border-lime-500 cursor-default shrink-0"
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      ) : (
                        <button
                          onClick={() => completeTodo(todo.id)}
                          className="flex items-center justify-center w-5 h-5 rounded-full border border-white/[0.2] hover:border-lime-400 text-transparent hover:text-lime-400 hover:bg-lime-500/10 cursor-pointer transition-all shrink-0 group/check"
                        >
                          <Check className="w-3 h-3 group-hover/check:scale-110 transition-transform" />
                        </button>
                      )}
                      <span
                        className={`text-sm truncate select-none ${
                          todo.isComplete
                            ? "text-[#a1a1aa] line-through font-light decoration-1"
                            : "text-[#fafafa] font-medium"
                        }`}
                      >
                        {todo.text}
                      </span>
                    </div>

                    <Button
                      onClick={() => removeTodo(todo.id)}
                      variant="ghost"
                      size="icon"
                      className="opacity-0 group-hover:opacity-100 focus:opacity-100 text-[#a1a1aa] hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-all size-8 cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))
              )}
            </div>

            {/* Card Footer Actions */}
            {totalCount > 0 && (
              <div className="flex items-center justify-between pt-4 border-t border-white/[0.08] text-xs text-[#a1a1aa]">
                <span>
                  {activeCount} {activeCount === 1 ? "task" : "tasks"} left
                </span>
                <Button
                  onClick={clearTodos}
                  variant="ghost"
                  className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all font-semibold rounded-lg h-8 px-3 cursor-pointer"
                >
                  Clear All
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}