import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

interface SensorData {
  temperature: number;
  humidity: number;
}

export async function POST(request: Request) {
  try {
    const data: SensorData = await request.json();
    const { temperature, humidity } = data;

    if (typeof temperature !== "number" || typeof humidity !== "number") {
      return NextResponse.json(
        { error: "Ma'lumot noto'g'ri formatda yoki to'liq emas" },
        { status: 400 },
      );
    }

    // Firestore'dagi "sensorData" kolleksiyasiga yangi hujjat (document) qo'shish
    await addDoc(collection(db, "sensorData"), {
      temperature,
      humidity,
      timestamp: serverTimestamp(), // Baza vaqti bo'yicha yozish
    });

    console.log("Ma'lumot bazaga saqlandi:", { temperature, humidity });

    return NextResponse.json(
      { success: true, message: "Ma'lumot saqlandi" },
      { status: 200 },
    );
  } catch (error) {
    console.error("API xatosi:", error);
    return NextResponse.json({ error: "Server ichki xatosi" }, { status: 500 });
  }
}
