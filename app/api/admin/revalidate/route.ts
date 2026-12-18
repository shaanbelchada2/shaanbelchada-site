import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

export async function POST() {
  revalidatePath('/');
  revalidatePath('/photos');
  revalidatePath('/press-kit');
  revalidatePath('/admin');
  return NextResponse.json({ ok: true });
}
