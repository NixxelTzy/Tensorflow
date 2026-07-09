import { NextResponse } from 'next/server';
import { groq } from '@/lib/groq';

type RequestBody = {
  code: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as RequestBody;
    const code = body?.code;

    if (!code || typeof code !== 'string') {
      return NextResponse.json({ error: 'code wajib berupa string' }, { status: 400 });
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        { error: 'GROQ_API_KEY belum diset di file .env' },
        { status: 500 }
      );
    }

    const prompt = `Kamu adalah asisten guru Lua untuk Roblox Studio.

Tugas:
- Validasi kode Lua yang user tulis.
- Identifikasi masalah umum: syntax, penggunaan end, typo variabel, dan potensi bug logika.
- Berikan feedback yang mudah dipahami.
- Sertakan perkiraan output variabel (jika bisa) dan log langkah penting.

Format output WAJIB JSON (tanpa markdown):
{
  "status": "pass" | "warn" | "fail",
  "score": number,
  "title": string,
  "feedback": string,
  "tips": string[],
  "log": string[] ,
  "outputVariables": Record<string, any>
}

Aturan:
- score: 0..100
- log: array string yang menjelaskan langkah/cek penting
- outputVariables: hanya variabel yang paling relevan; jika tidak bisa diprediksi, gunakan {}.

Kode user:\n${code}`;

    const completion = await groq.chat.completions.create({
      model: 'llama3-8b-8192',
      messages: [
        { role: 'system', content: 'Kamu selalu mengembalikan JSON valid sesuai schema.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.2,
      response_format: { type: 'json_object' }
    });

    const content = completion.choices?.[0]?.message?.content;
    if (!content) {
      return NextResponse.json({ error: 'AI tidak mengembalikan content' }, { status: 502 });
    }

    // Groq may already return parsed JSON, but keep robust.
    let parsed: any;
    try {
      parsed = typeof content === 'string' ? JSON.parse(content) : content;
    } catch {
      return NextResponse.json({ error: 'AI mengembalikan JSON tidak valid', raw: content }, { status: 502 });
    }

    return NextResponse.json(parsed, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { error: e?.message ?? 'Unknown error' },
      { status: 500 }
    );
  }
}

