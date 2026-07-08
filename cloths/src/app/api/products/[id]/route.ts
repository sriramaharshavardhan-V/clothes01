import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db';
import { verifyToken, getCookie } from '@/lib/auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const product = await dbClient.products.findById(id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json(product);
  } catch (err: any) {
    console.error("Single Product GET Error:", err);
    return NextResponse.json({ error: 'Server error retrieving product' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Authenticate salesperson
    const cookieHeader = request.headers.get('cookie');
    const token = getCookie(cookieHeader, 'token');
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'salesperson') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const body = await request.json();
    const updated = await dbClient.products.update(id, body);
    
    if (!updated) {
      return NextResponse.json({ error: 'Product not found or update failed' }, { status: 404 });
    }

    return NextResponse.json({ success: true, product: updated });
  } catch (err: any) {
    console.error("Single Product PUT Error:", err);
    return NextResponse.json({ error: 'Server error updating product' }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Authenticate salesperson
    const cookieHeader = request.headers.get('cookie');
    const token = getCookie(cookieHeader, 'token');
    
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'salesperson') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const deleted = await dbClient.products.delete(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Product not found or deletion failed' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Product deleted successfully' });
  } catch (err: any) {
    console.error("Single Product DELETE Error:", err);
    return NextResponse.json({ error: 'Server error deleting product' }, { status: 500 });
  }
}
