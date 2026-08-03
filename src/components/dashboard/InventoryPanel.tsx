import { useEffect, useState } from "react";
import { PackagePlus, RefreshCw, Trash2, AlertTriangle, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { api, ApiError } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { vendors as allVendors } from "@/data/vendors";

type InventoryItem = {
  id: string;
  vendorId: string;
  vendorName?: string;
  itemName: string;
  unit: string;
  quantityAvailable: number;
  reorderLevel: number;
  lastRestockedAt?: string;
};

/** Pass a vendorId to scope this to a single canteen; omit it for the admin's all-vendors view. */
export function InventoryPanel({ vendorId }: { vendorId?: string }) {
  const { toast } = useToast();
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  const [form, setForm] = useState({
    vendorId: vendorId || allVendors[0]?.id || "",
    itemName: "",
    unit: "kg",
    quantityAvailable: "10",
    reorderLevel: "3",
  });

  async function load() {
    setLoading(true);
    try {
      const path = vendorId ? `/api/inventory/vendor/${vendorId}` : "/api/inventory/admin/all";
      const data = await api.get<InventoryItem[]>(path, "staff");
      setItems(data);
    } catch (err) {
      toast({
        title: "Couldn't load inventory",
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

  async function handleAdjust(item: InventoryItem, delta: number) {
    try {
      const updated = await api.patch<InventoryItem>(`/api/inventory/${item.id}/stock`, { delta }, "staff");
      setItems((prev) => prev.map((i) => (i.id === item.id ? updated : i)));
    } catch (err) {
      toast({
        title: "Couldn't update stock",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  async function handleDelete(item: InventoryItem) {
    try {
      await api.delete(`/api/inventory/${item.id}`, "staff");
      setItems((prev) => prev.filter((i) => i.id !== item.id));
      toast({ title: "Removed", description: `${item.itemName} removed from inventory.` });
    } catch (err) {
      toast({
        title: "Couldn't remove item",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  async function handleCreate() {
    if (!form.itemName.trim()) {
      toast({ title: "Item name required", variant: "destructive" });
      return;
    }
    try {
      const vendor = allVendors.find((v) => v.id === form.vendorId);
      const created = await api.post<InventoryItem>("/api/inventory", {
        vendorId: form.vendorId,
        vendorName: vendor?.name,
        itemName: form.itemName,
        unit: form.unit,
        quantityAvailable: Number(form.quantityAvailable),
        reorderLevel: Number(form.reorderLevel),
      }, "staff");
      setItems((prev) => [...prev, created]);
      setDialogOpen(false);
      setForm((f) => ({ ...f, itemName: "", quantityAvailable: "10", reorderLevel: "3" }));
      toast({ title: "Stock item added", description: `${created.itemName} is now tracked.` });
    } catch (err) {
      toast({
        title: "Couldn't add item",
        description: err instanceof ApiError ? err.message : "Please try again.",
        variant: "destructive",
      });
    }
  }

  const lowStockCount = items.filter((i) => i.quantityAvailable <= i.reorderLevel).length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0">
        <div>
          <CardTitle className="text-base sm:text-lg flex items-center gap-2">
            Inventory
            {lowStockCount > 0 && (
              <Badge variant="destructive" className="gap-1 text-xs" data-testid="badge-low-stock-count">
                <AlertTriangle className="h-3 w-3" /> {lowStockCount} low stock
              </Badge>
            )}
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Track raw materials and stock levels{vendorId ? "" : " across all canteens"}
          </CardDescription>
        </div>
        <div className="flex gap-2 shrink-0">
          <Button size="sm" variant="outline" className="gap-1.5" onClick={load} data-testid="button-refresh-inventory">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </Button>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="gap-1.5" data-testid="button-add-inventory-item">
                <PackagePlus className="h-3.5 w-3.5" /> Add Item
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add stock item</DialogTitle>
              </DialogHeader>
              <div className="space-y-3">
                {!vendorId && (
                  <div>
                    <Label>Canteen</Label>
                    <Select value={form.vendorId} onValueChange={(v) => setForm((f) => ({ ...f, vendorId: v }))}>
                      <SelectTrigger data-testid="select-inventory-vendor"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {allVendors.map((v) => (
                          <SelectItem key={v.id} value={v.id}>{v.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <div>
                  <Label>Item name</Label>
                  <Input
                    value={form.itemName}
                    onChange={(e) => setForm((f) => ({ ...f, itemName: e.target.value }))}
                    placeholder="e.g. Basmati Rice"
                    data-testid="input-inventory-item-name"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <Label>Unit</Label>
                    <Input value={form.unit} onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))} />
                  </div>
                  <div>
                    <Label>Quantity</Label>
                    <Input
                      type="number"
                      value={form.quantityAvailable}
                      onChange={(e) => setForm((f) => ({ ...f, quantityAvailable: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label>Reorder at</Label>
                    <Input
                      type="number"
                      value={form.reorderLevel}
                      onChange={(e) => setForm((f) => ({ ...f, reorderLevel: e.target.value }))}
                    />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleCreate} data-testid="button-save-inventory-item">Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <p className="text-sm text-muted-foreground py-6 text-center">Loading inventory…</p>
        ) : items.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">No stock items tracked yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  {!vendorId && <TableHead>Canteen</TableHead>}
                  <TableHead>Item</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Reorder Level</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {items.map((item) => {
                  const low = item.quantityAvailable <= item.reorderLevel;
                  return (
                    <TableRow key={item.id} data-testid={`row-inventory-${item.id}`}>
                      {!vendorId && <TableCell className="text-sm">{item.vendorName || item.vendorId}</TableCell>}
                      <TableCell className="font-medium text-sm">{item.itemName}</TableCell>
                      <TableCell className="text-sm font-mono">
                        {item.quantityAvailable} {item.unit}
                      </TableCell>
                      <TableCell className="text-sm font-mono text-muted-foreground">
                        {item.reorderLevel} {item.unit}
                      </TableCell>
                      <TableCell>
                        {low ? (
                          <Badge variant="destructive" className="text-xs">Low stock</Badge>
                        ) : (
                          <Badge variant="secondary" className="text-xs">In stock</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleAdjust(item, -1)} data-testid={`button-consume-${item.id}`}>
                            <Minus className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="icon" variant="outline" className="h-7 w-7" onClick={() => handleAdjust(item, 5)} data-testid={`button-restock-${item.id}`}>
                            <Plus className="h-3.5 w-3.5" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={() => handleDelete(item)} data-testid={`button-delete-inventory-${item.id}`}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
