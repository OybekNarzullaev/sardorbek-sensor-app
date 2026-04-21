"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

export default function AdminPage() {
  const [temp, setTemp] = useState<string>("25");
  const [hum, setHum] = useState<string>("50");
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    msg: string;
  }>({ type: null, msg: "" });
  const [loading, setLoading] = useState(false);

  const sendData = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, msg: "" });

    try {
      const response = await fetch("/api/sensor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          temperature: parseFloat(temp),
          humidity: parseFloat(hum),
        }),
      });

      if (response.ok) {
        setStatus({
          type: "success",
          msg: "Ma'lumot muvaffaqiyatli yuborildi!",
        });
      } else {
        throw new Error("Xatolik yuz berdi");
      }
    } catch (error) {
      setStatus({ type: "error", msg: "Serverga ulanishda xatolik!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg border-t-4 border-t-blue-600">
        <CardHeader>
          <CardTitle className="text-2xl">Datchik Simulyatori</CardTitle>
          <CardDescription>
            ESP32 qurilmasisiz ma'lumotlarni qo'lda yozish va dashboardni
            tekshirish uchun.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={sendData} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="temp">Harorat (°C)</Label>
              <Input
                id="temp"
                type="number"
                step="0.1"
                value={temp}
                onChange={(e) => setTemp(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hum">Namlik (%)</Label>
              <Input
                id="hum"
                type="number"
                step="0.1"
                value={hum}
                onChange={(e) => setHum(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full gap-2" disabled={loading}>
              {loading ? (
                "Yuborilmoqda..."
              ) : (
                <>
                  {" "}
                  <Send className="h-4 w-4" /> Ma'lumotni yuborish{" "}
                </>
              )}
            </Button>

            {status.type && (
              <div
                className={`p-4 rounded-md flex items-center gap-3 ${
                  status.type === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : (
                  <AlertCircle className="h-5 w-5" />
                )}
                <span className="text-sm font-medium">{status.msg}</span>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
