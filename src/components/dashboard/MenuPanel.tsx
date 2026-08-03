import { useEffect, useState } from "react";
import { UtensilsCrossed, RefreshCw, Trash2, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { api, ApiError } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

type MenuItem = {
  id: string;
  name: string;
  category?: string;
  price: number;
  description?: string;
  image?: string;
  veg: boolean;
  bestseller: boolean;
  rating?: number;
};

const emptyForm = {
  name: "",
  category: "",
  price: "",
  description: "",
  image: "",
  veg: true,
  bestseller: false,
};

/** Menu management for a single canteen — add, edit, and delete menu items. */
export function MenuPanel({ vendorId }: { vendorId: string }) {
  const { toast } = useToast();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<MenuItem | null>(null);
  const [form, setForm] = useState(emptyForm);

  async function load() {
    if (!vendorId) return;
    setLoading(true);
    try {
      const data = await api.get<MenuItem[]>(`/api/vendors/${vendorId}/items`, "staff");
      setItems(data);
    } catch (err) {
      toast({
        title: "Couldn't load menu",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vendorId]);

  function openAddDialog() {
    setEditing(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEditDialog(item: MenuItem) {
    setEditing(item);
    setForm({
      name: item.name,
      category: item.category || "",
      price: String(item.price),
      description: item.description || "",
      image: item.image || "",
      veg: item.veg,
      bestseller: item.bestseller,
    });
    setDialogOpen(true);
  }

  async function handleSave() {
    if (!form.name.trim()) {
      toast({ title: "Item name required", variant: "destructive" });
      return;
    }
    const priceNum = Number(form.price);
    if (!form.price || Number.isNaN(priceNum) || priceNum <= 0) {
      toast({ title: "Enter a valid price", variant: "destructive" });
      return;
    }
    const payload = {
      name: form.name,
      category: form.category || undefined,
      price: priceNum,
      description: form.description || undefined,
      image: form.image || undefined,
      veg: form.veg,
      bestseller: form.bestseller,
    };
    try {
      if (editing) {
        const updated = await api.put<MenuItem>(`/api/items/${editing.id}`, payload, "staff");
        setItems((prev) => prev.map((i) => (i.id === editing.id ? updated : i)));
        toast({ title: "Menu item updated", description: `${updated.name} was saved.` });
      } else {
        const created = await api.post<MenuItem>(`/api/vendors/${vendorId}/items`, payload, "staff");
        setItems((prev) => [...prev, created]);
        toast({ title: "Menu item added", description: `${created.name} is now on the menu.` });
      }
      setDialogOpen(false);
      setForm(emptyForm);
      setEditing(null);
    } catch (err) {
      toast({
        title: editing ? "Couldn't update item" : "Couldn't add item",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  async function handleDelete(item: MenuItem) {
    try {
      await api.delete(`/api/items/${item.id}`, "staff");
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      toast({ title: "Removed", description: `${item.name} was removed from the menu.` });
    } catch (err) {
      toast({
        title: "Couldn't remove item",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            <UtensilsCrossed className="h-4 w-4" /> Menu
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Add, edit, or remove items from your menu
          </CardDescription>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" variant="outline" className="gap-1.5" onClick={load} data-testid="button-refresh-menu">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </Button>
          <Dialog
            open={dialogOpen}
            onOpenChange={(open) => {
              setDialogOpen(open);
              if (!open) {
                setEditing(null);
                setForm(emptyForm);
              }
            }}
          >
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5" onClick={openAddDialog} data-testid="button-add-menu-item">
                <Plus className="h-3.5 w-3.5" /> Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit menu item" : "Add menu item"}</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                <div>
                  <Label>Name</Label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Paneer Butter Masala"
                    data-testid="input-menu-item-name"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Label>Category</Label>
                    <Input
                      value={form.category}
                      onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                      placeholder="e.g. Main Course"
                      data-testid="input-menu-item-category"
                    />
                  </div>
                  <div>
                    <Label>Price (₹)</Label>
                    <Input
                      type="number"
                      value={form.price}
                      onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))}
                      placeholder="e.g. 90"
                      data-testid="input-menu-item-price"
                    />
                  </div>
                </div>
                <div>
                  <Label>Description</Label>
                  <Textarea
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Short description shown to customers"
                    data-testid="input-menu-item-description"
                  />
                </div>
                <div>
                  <Label>Image URL</Label>
                  <Input
                    value={form.image}
                    onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                    placeholder="https://…"
                    data-testid="input-menu-item-image"
                  />
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={form.veg}
                      onCheckedChange={(v) => setForm((f) => ({ ...f, veg: v }))}
                      data-testid="switch-menu-item-veg"
                    />
                    <Label className="mb-0">Vegetarian</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch
                      checked={form.bestseller}
                      onCheckedChange={(v) => setForm((f) => ({ ...f, bestseller: v }))}
                      data-testid="switch-menu-item-bestseller"
                    />
                    <Label className="mb-0">Bestseller</Label>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleSave} data-testid="button-save-menu-item">
                  {editing ? "Save changes" : "Add item"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-sm text-muted-foreground py-6 text-center">Loading menu…</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">No menu items yet. Add your first one.</p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Item</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => (
                  <TableRow key={item.id} data-testid={`row-menu-item-${item.id}`}>
                    <TableCell className="font-medium text-sm">
                      {item.name}
                      {item.bestseller && (
                        <Badge variant="secondary" className="ml-2 text-xs">Bestseller</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{item.category || "—"}</TableCell>
                    <TableCell className="text-sm font-mono">₹{item.price}</TableCell>
                    <TableCell>
                      {item.veg ? (
                        <Badge variant="secondary" className="text-xs">Veg</Badge>
                      ) : (
                        <Badge variant="destructive" className="text-xs">Non-veg</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() => openEditDialog(item)}
                          data-testid={`button-edit-menu-item-${item.id}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-destructive"
                          onClick={() => handleDelete(item)}
                          data-testid={`button-delete-menu-item-${item.id}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
