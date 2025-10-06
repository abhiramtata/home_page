import React, { useState } from "react";
import QtyControl from "./components/QtyControl";
import Button from "./components/Button";

type Item = { id: number; name: string; price: number };

const ITEMS: Item[] = [
  { id: 1, name: "T-Shirt",  price: 1000 },
  { id: 2, name: "Jeans",    price: 1299 },
  { id: 3, name: "Sneakers", price: 2499 },
  { id: 4, name: "Cap",      price: 299  },
];

export default function App() {
  const [cart, setCart] = useState<Record<number, number>>({});

  const addToCart = (id: number) =>
    setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));

  const updateQty = (id: number, qty: number) =>
    setCart((c) => ({ ...c, [id]: Math.max(1, qty) })); // min = 1

  const removeFromCart = (id: number) =>
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });

  const clearCart = () => setCart({});

  const subtotal = Object.entries(cart).reduce((sum, [idStr, qty]) => {
    const item = ITEMS.find((i) => i.id === Number(idStr));
    return sum + (item ? item.price * qty : 0);
  }, 0);

  // --- tiny style helpers (still beginner-friendly) ---
  const page = { maxWidth: 920, margin: "24px auto", fontFamily: "system-ui, sans-serif" };
  const table = { width: "100%", borderCollapse: "collapse" as const, marginBottom: 16 };
  const thHead = { textAlign: "left" as const, padding: "10px 0", borderBottom: "2px solid #e5e5e5" };
  const row = { borderBottom: "1px solid #ededed" };
  const cell = { padding: "12px 0" };

  return (
    <div style={page}>
      <h1>Simple E-Commerce</h1>

      {/* Items */}
      <h2>Items</h2>
      <table style={table}>
        <thead>
          <tr style={{ ...row, borderBottom: "2px solid #e5e5e5" }}>
            <th style={thHead}>Name</th>
            <th style={thHead}>Price</th>
            <th style={thHead}>Action</th>
          </tr>
        </thead>
        <tbody>
          {ITEMS.map((it) => (
            <tr key={it.id} style={row}>
              <td style={cell}>{it.name}</td>
              <td style={cell}>₹{it.price}</td>
              <td style={cell}>
                <Button onClick={() => addToCart(it.id)}>Add to Cart</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Cart */}
      <h2>Cart</h2>
      {Object.keys(cart).length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          <table style={table}>
            <thead>
              <tr style={{ ...row, borderBottom: "2px solid #e5e5e5" }}>
                <th style={thHead}>Name</th>
                <th style={thHead}>Qty</th>
                <th style={thHead}>Price</th>
                <th style={thHead}>Total</th>
                <th style={thHead}>Action</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(cart).map(([idStr, qty]) => {
                const id = Number(idStr);
                const item = ITEMS.find((i) => i.id === id);
                if (!item) return null;
                return (
                  <tr key={id} style={row}>
                    <td style={cell}>{item.name}</td>
                    <td style={cell}>
                      <QtyControl
                        value={qty}
                        onChange={(v: number) => updateQty(id, v)}
                        min={1}
                      />
                    </td>
                    <td style={cell}>₹{item.price}</td>
                    <td style={cell}>₹{item.price * qty}</td>
                    <td style={cell}>
                      <Button onClick={() => removeFromCart(id)}>Remove</Button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <p style={{ fontWeight: 700, marginTop: 12 }}>Subtotal: ₹{subtotal}</p>
          <div style={{ display: "flex", gap: 8 }}>
            <Button onClick={clearCart}>Clear Cart</Button>
            <Button>Checkout</Button>
          </div>
        </>
      )}
    </div>
  );
}
