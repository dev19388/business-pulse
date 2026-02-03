"use client";

import { useMemo, useState } from "react";
import { inventory } from "@/lib/mockData";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function InventoryPage() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "low") {
      return inventory.filter((item) => item.stock <= item.reorderPoint);
    }
    if (filter === "color") {
      return inventory.filter((item) => item.category === "Color");
    }
    return inventory;
  }, [filter]);

  return (
    <Card className="border-slate-800/80">
      <CardHeader className="space-y-3">
        <CardTitle>Inventory</CardTitle>
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="low">Low stock</TabsTrigger>
            <TabsTrigger value="color">Color</TabsTrigger>
          </TabsList>
        </Tabs>
      </CardHeader>
      <CardContent className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-xs uppercase text-slate-500">
            <tr>
              <th className="pb-3">Product</th>
              <th className="pb-3">SKU</th>
              <th className="pb-3">Category</th>
              <th className="pb-3">Stock</th>
              <th className="pb-3">Reorder</th>
              <th className="pb-3">Supplier</th>
              <th className="pb-3">Days of cover</th>
            </tr>
          </thead>
          <tbody className="text-slate-200">
            {filtered.map((item) => (
              <tr key={item.id} className="border-t border-slate-800">
                <td className="py-3 text-white">{item.product}</td>
                <td className="py-3 text-slate-400">{item.sku}</td>
                <td className="py-3">{item.category}</td>
                <td className="py-3">{item.stock}</td>
                <td className="py-3">{item.reorderPoint}</td>
                <td className="py-3">{item.supplier}</td>
                <td className="py-3">{item.daysOfCover} days</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}
