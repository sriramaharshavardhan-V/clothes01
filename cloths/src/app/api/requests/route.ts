import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db';
import { verifyToken, getCookie } from '@/lib/auth';

export async function GET(request: Request) {
  try {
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

    const requests = await dbClient.requests.find();
    return NextResponse.json(requests);
  } catch (err: any) {
    console.error("Requests GET Error:", err);
    return NextResponse.json({ error: 'Server error retrieving requests' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { customerNumber, selectedProducts, priority } = body;

    if (!customerNumber || !selectedProducts || !Array.isArray(selectedProducts) || selectedProducts.length === 0) {
      return NextResponse.json({ error: 'Invalid selection data' }, { status: 400 });
    }

    // Map selection details to include rack location details for immediate salesperson reference
    const formattedProducts = [];
    for (const item of selectedProducts) {
      const dbProduct = await dbClient.products.findById(item.productId);
      formattedProducts.push({
        productId: item.productId,
        name: dbProduct?.name || item.name || 'Unknown Clothes',
        image: dbProduct?.images?.[0] || item.image || '',
        size: item.size,
        color: item.color,
        qty: item.qty || 1,
        rack: dbProduct?.rack || 'N/A',
        section: dbProduct?.section || 'N/A',
        floor: dbProduct?.floor || 1
      });
    }

    const callingRequest = await dbClient.requests.create({
      customerNumber,
      selectedProducts: formattedProducts,
      priority: priority || 'Medium',
      status: 'Pending'
    });

    return NextResponse.json({ success: true, request: callingRequest });
  } catch (err: any) {
    console.error("Requests POST Error:", err);
    return NextResponse.json({ error: 'Server error creating request' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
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
    const { id, status } = body;

    if (!id || !status) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const updated = await dbClient.requests.updateStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: 'Request not found or failed' }, { status: 404 });
    }

    return NextResponse.json({ success: true, request: updated });
  } catch (err: any) {
    console.error("Requests PUT Error:", err);
    return NextResponse.json({ error: 'Server error updating request' }, { status: 500 });
  }
}
