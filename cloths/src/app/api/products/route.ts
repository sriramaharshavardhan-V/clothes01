import { NextResponse } from 'next/server';
import { dbClient } from '@/lib/db';
import { verifyToken, getCookie } from '@/lib/auth';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category') || undefined; // Gender
    const type = searchParams.get('type') || undefined; // Clothing Category
    const fabric = searchParams.get('fabric') || undefined;
    const brand = searchParams.get('brand') || undefined;
    const sleeveType = searchParams.get('sleeveType') || undefined;
    const fitType = searchParams.get('fitType') || undefined;
    const patternType = searchParams.get('patternType') || undefined;
    const occasion = searchParams.get('occasion') || undefined;
    const season = searchParams.get('season') || undefined;
    const discountType = searchParams.get('discountType') || undefined;
    const color = searchParams.get('color') || undefined;
    const size = searchParams.get('size') || undefined;
    const search = searchParams.get('search') || undefined;

    const products = await dbClient.products.find({
      category,
      type,
      fabric,
      brand,
      sleeveType,
      fitType,
      patternType,
      occasion,
      season,
      discountType,
      color,
      size,
      search
    });

    return NextResponse.json(products);
  } catch (err: any) {
    console.error("Products GET API Error:", err);
    return NextResponse.json({ error: 'Server error retrieving products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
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
    
    if (Array.isArray(body)) {
      const created = [];
      for (const item of body) {
        if (!item.name || !item.price || !item.category || !item.type || !item.fabric) {
          continue;
        }
        const cleanProduct = {
          name: item.name,
          brand: item.brand || 'Premium Fashion',
          description: item.description || `Premium quality ${item.name}`,
          price: Number(item.price),
          category: item.category,
          type: item.type,
          images: item.images || [
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-1',
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-2',
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-3',
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-4',
            'https://images.unsplash.com/featured/600x800/?fabric&sig=bulk-5',
            'https://images.unsplash.com/featured/600x800/?fashion,model&sig=bulk-6',
            'https://images.unsplash.com/featured/600x800/?fashion,folded&sig=bulk-7'
          ],
          view360: item.view360 || [
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-1',
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-2',
            'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=bulk-3',
            'https://images.unsplash.com/featured/600x800/?fashion,model&sig=bulk-6'
          ],
          sizes: item.sizes || ['M', 'L'],
          colors: item.colors || ['Black'],
          fabric: item.fabric,
          sleeveType: item.sleeveType || 'Full Sleeve',
          fitType: item.fitType || 'Regular Fit',
          patternType: item.patternType || 'Plain',
          occasion: item.occasion || 'Casual',
          season: item.season || 'Summer',
          discountType: item.discountType || 'No Discount',
          stock: Number(item.stock || 10),
          rack: item.rack || 'Rack A-1',
          section: item.section || 'General Area',
          floor: Number(item.floor || 1),
          isNewArrival: !!item.isNewArrival,
          isTrending: !!item.isTrending,
          isBestSeller: !!item.isBestSeller,
          discount: Number(item.discount || 0)
        };
        const p = await dbClient.products.create(cleanProduct);
        created.push(p);
      }
      return NextResponse.json({ success: true, count: created.length, products: created });
    } else {
      const {
        name, brand, description, price, category, type, images, view360,
        sizes, colors, fabric, sleeveType, fitType, patternType, occasion,
        season, discountType, stock, rack, section, floor,
        isNewArrival, isTrending, isBestSeller, discount
      } = body;

      if (!name || !price || !category || !type || !fabric || stock === undefined) {
        return NextResponse.json({ error: 'Required fields missing' }, { status: 400 });
      }

      const p = await dbClient.products.create({
        name,
        brand: brand || 'Premium Fashion',
        description: description || `Premium ${name}`,
        price: Number(price),
        category,
        type,
        images: images || [
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-1',
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-2',
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-3',
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-4',
          'https://images.unsplash.com/featured/600x800/?fabric&sig=new-5',
          'https://images.unsplash.com/featured/600x800/?fashion,model&sig=new-6',
          'https://images.unsplash.com/featured/600x800/?fashion,folded&sig=new-7'
        ],
        view360: view360 || [
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-1',
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-2',
          'https://images.unsplash.com/featured/600x800/?fashion,clothing&sig=new-3',
          'https://images.unsplash.com/featured/600x800/?fashion,model&sig=new-6'
        ],
        sizes: sizes || ['M', 'L'],
        colors: colors || ['Black'],
        fabric,
        sleeveType: sleeveType || 'Full Sleeve',
        fitType: fitType || 'Regular Fit',
        patternType: patternType || 'Plain',
        occasion: occasion || 'Casual',
        season: season || 'Summer',
        discountType: discountType || 'No Discount',
        stock: Number(stock),
        rack: rack || 'Rack A-1',
        section: section || 'General Area',
        floor: Number(floor || 1),
        isNewArrival: !!isNewArrival,
        isTrending: !!isTrending,
        isBestSeller: !!isBestSeller,
        discount: Number(discount || 0)
      });

      return NextResponse.json({ success: true, product: p });
    }
  } catch (err: any) {
    console.error("Products POST API Error:", err);
    return NextResponse.json({ error: 'Server error saving product' }, { status: 500 });
  }
}
