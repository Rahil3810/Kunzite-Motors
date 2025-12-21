// Disabled API route: project uses static demo data for Razorpay verification.
// Keeping this file to avoid build-time missing-file issues but it intentionally
// returns 404 for any API request so the frontend does not rely on server APIs.

export async function GET() {
  return new Response('API disabled for demo', { status: 404 });
}

export async function POST() {
  return new Response('API disabled for demo', { status: 404 });
}

export async function PUT() {
  return new Response('API disabled for demo', { status: 404 });
}

export async function DELETE() {
  return new Response('API disabled for demo', { status: 404 });
}

export async function PATCH() {
  return new Response('API disabled for demo', { status: 404 });
}
// Disabled API route: project uses static demo data for Razorpay verification.
// This file intentionally returns 404 for all API requests to avoid relying on server APIs.
export async function GET() { return new Response('API disabled for demo', { status: 404 }); }
export async function POST() { return new Response('API disabled for demo', { status: 404 }); }
export async function PUT() { return new Response('API disabled for demo', { status: 404 }); }
export async function DELETE() { return new Response('API disabled for demo', { status: 404 }); }
export async function PATCH() { return new Response('API disabled for demo', { status: 404 }); }
        fuelType: 'Diesel',
        transmission: 'Automatic',
        kmDriven: 18500,
        city: 'Nagpur',
        ownership: 'First Owner',
        description: 'Mahindra XUV700 AX7 with ADAS technology. Premium SUV with all safety features.',
        images: ['https://images.unsplash.com/photo-1619767886645-0ae16581bf6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Aditya Joshi',
        sellerPhone: '+91 9345678012',
        sellerEmail: 'aditya@example.com',
        userId: 'sample-user-15',
        createdAt: new Date('2024-12-13')
      },
      {
        brand: 'Hyundai',
        model: 'i20',
        year: 2021,
        price: 825000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 24000,
        city: 'Bhopal',
        ownership: 'First Owner',
        description: 'Hyundai i20 Sportz with blue link connectivity. Sporty and stylish hatchback.',
        images: ['https://images.unsplash.com/photo-1628573042918-a91e94c2c906?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Kavita Mishra',
        sellerPhone: '+91 9456789023',
        sellerEmail: 'kavita@example.com',
        userId: 'sample-user-16',
        createdAt: new Date('2024-12-06')
      },
      {
        brand: 'Tata',
        model: 'Altroz',
        year: 2022,
        price: 785000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 12000,
        city: 'Coimbatore',
        ownership: 'First Owner',
        description: 'Tata Altroz XZ with turbo engine. 5-star safety rated premium hatchback.',
        images: ['https://images.pexels.com/photos/34968389/pexels-photo-34968389.jpeg'],
        sellerName: 'Murugan S',
        sellerPhone: '+91 9567890134',
        sellerEmail: 'murugan@example.com',
        userId: 'sample-user-17',
        createdAt: new Date('2024-12-17')
      },
      {
        brand: 'Maruti',
        model: 'Vitara Brezza',
        year: 2020,
        price: 925000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kmDriven: 35000,
        city: 'Visakhapatnam',
        ownership: 'First Owner',
        description: 'Maruti Vitara Brezza ZXI+ with sunroof. Compact SUV in excellent condition.',
        images: ['https://images.pexels.com/photos/28302529/pexels-photo-28302529.jpeg'],
        sellerName: 'Ramesh Babu',
        sellerPhone: '+91 9678901245',
        sellerEmail: 'ramesh@example.com',
        userId: 'sample-user-18',
        createdAt: new Date('2024-12-04')
      },
      {
        brand: 'Honda',
        model: 'WR-V',
        year: 2021,
        price: 965000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        kmDriven: 28000,
        city: 'Vadodara',
        ownership: 'First Owner',
        description: 'Honda WR-V VX diesel with excellent ground clearance. Perfect for Indian roads.',
        images: ['https://images.unsplash.com/photo-1692406069831-0bb7ea297645?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHxjYXIlMjBzaG93cm9vbXxlbnwwfHx8fDE3NjU4MDg4MzN8MA&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Jigar Mehta',
        sellerPhone: '+91 9789012356',
        sellerEmail: 'jigar@example.com',
        userId: 'sample-user-19',
        createdAt: new Date('2024-12-10')
      },
      {
        brand: 'Kia',
        model: 'Carens',
        year: 2023,
        price: 1685000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kmDriven: 7500,
        city: 'Gurgaon',
        ownership: 'First Owner',
        description: 'Kia Carens Luxury Plus 7-seater. Premium MPV with captain seats in middle row.',
        images: ['https://images.unsplash.com/photo-1644749700856-a82a92828a1b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwyfHxjYXIlMjBzaG93cm9vbXxlbnwwfHx8fDE3NjU4MDg4MzN8MA&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Rahul Khanna',
        sellerPhone: '+91 9890123467',
        sellerEmail: 'rahul@example.com',
        userId: 'sample-user-20',
        createdAt: new Date('2024-12-21')
      },
      {
        brand: 'Toyota',
        model: 'Glanza',
        year: 2022,
        price: 785000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kmDriven: 14000,
        city: 'Rajkot',
        ownership: 'First Owner',
        description: 'Toyota Glanza V with smart hybrid technology. Fuel efficient and reliable.',
        images: ['https://images.unsplash.com/photo-1622046120199-32f27980473d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwzfHxjYXIlMjBzaG93cm9vbXxlbnwwfHx8fDE3NjU4MDg4MzN8MA&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Bhavesh Patel',
        sellerPhone: '+91 9901234578',
        sellerEmail: 'bhavesh@example.com',
        userId: 'sample-user-21',
        createdAt: new Date('2024-12-15')
      },
      {
        brand: 'Mahindra',
        model: 'Scorpio N',
        year: 2023,
        price: 1775000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        kmDriven: 5500,
        city: 'Bhubaneswar',
        ownership: 'First Owner',
        description: 'Mahindra Scorpio N Z8L with 4x4. Powerful SUV perfect for long drives.',
        images: ['https://images.unsplash.com/photo-1550955295-77d6e18a24da?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHw0fHxjYXIlMjBzaG93cm9vbXxlbnwwfHx8fDE3NjU4MDg4MzN8MA&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Subhash Panda',
        sellerPhone: '+91 9012345689',
        sellerEmail: 'subhash@example.com',
        userId: 'sample-user-22',
        createdAt: new Date('2024-12-22')
      },
      {
        brand: 'Hyundai',
        model: 'Venue',
        year: 2022,
        price: 1085000,
        fuelType: 'Petrol',
        transmission: 'Automatic',
        kmDriven: 16500,
        city: 'Patna',
        ownership: 'First Owner',
        description: 'Hyundai Venue SX Plus with wireless charging. Compact SUV with all features.',
        images: ['https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg'],
        sellerName: 'Prateek Kumar',
        sellerPhone: '+91 9123456790',
        sellerEmail: 'prateek@example.com',
        userId: 'sample-user-23',
        createdAt: new Date('2024-12-08')
      },
      {
        brand: 'Tata',
        model: 'Punch',
        year: 2023,
        price: 765000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 8000,
        city: 'Ranchi',
        ownership: 'First Owner',
        description: 'Tata Punch Adventure with traction modes. Fun micro-SUV with high safety rating.',
        images: ['https://images.pexels.com/photos/2127039/pexels-photo-2127039.jpeg'],
        sellerName: 'Ashok Singh',
        sellerPhone: '+91 9234567891',
        sellerEmail: 'ashok@example.com',
        userId: 'sample-user-24',
        createdAt: new Date('2024-12-18')
      },
      {
        brand: 'Maruti',
        model: 'Ertiga',
        year: 2021,
        price: 975000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 32000,
        city: 'Mysore',
        ownership: 'First Owner',
        description: 'Maruti Ertiga VXI 7-seater. Spacious family car with good fuel economy.',
        images: ['https://images.unsplash.com/photo-1628573044443-a41b85b6f630?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Lakshmi Rao',
        sellerPhone: '+91 9345678902',
        sellerEmail: 'lakshmi@example.com',
        userId: 'sample-user-25',
        createdAt: new Date('2024-12-11')
      },
      {
        brand: 'Honda',
        model: 'Jazz',
        year: 2020,
        price: 725000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 36000,
        city: 'Nashik',
        ownership: 'First Owner',
        description: 'Honda Jazz VX with magic seats. Versatile hatchback with premium features.',
        images: ['https://images.unsplash.com/photo-1629709274075-daed63a1a642?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwyfHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Suresh Patil',
        sellerPhone: '+91 9456789013',
        sellerEmail: 'suresh@example.com',
        userId: 'sample-user-26',
        createdAt: new Date('2024-12-05')
      },
      {
        brand: 'Kia',
        model: 'EV6',
        year: 2023,
        price: 5850000,
        fuelType: 'Electric',
        transmission: 'Automatic',
        kmDriven: 3000,
        city: 'Bangalore',
        ownership: 'First Owner',
        description: 'Kia EV6 GT-Line electric SUV. Ultra-modern with 528 km range. Fast charging support.',
        images: ['https://images.unsplash.com/photo-1619767886645-0ae16581bf6b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHwzfHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Deepak Nair',
        sellerPhone: '+91 9567890145',
        sellerEmail: 'deepak@example.com',
        userId: 'sample-user-27',
        createdAt: new Date('2024-12-23')
      },
      {
        brand: 'Toyota',
        model: 'Urban Cruiser',
        year: 2021,
        price: 895000,
        fuelType: 'Petrol',
        transmission: 'Manual',
        kmDriven: 26000,
        city: 'Thane',
        ownership: 'First Owner',
        description: 'Toyota Urban Cruiser Mid variant. Compact SUV with Toyota reliability.',
        images: ['https://images.unsplash.com/photo-1628573042918-a91e94c2c906?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2MzR8MHwxfHNlYXJjaHw0fHxJbmRpYW4lMjBjYXJzfGVufDB8fHx8MTc2NTgwODgyOHww&ixlib=rb-4.1.0&q=85'],
        sellerName: 'Prakash Thakur',
        sellerPhone: '+91 9678901256',
        sellerEmail: 'prakash@example.com',
        userId: 'sample-user-28',
        createdAt: new Date('2024-12-12')
      },
      {
        brand: 'Mahindra',
        model: 'Bolero',
        year: 2022,
        price: 945000,
        fuelType: 'Diesel',
        transmission: 'Manual',
        kmDriven: 22000,
        city: 'Ludhiana',
        ownership: 'First Owner',
        description: 'Mahindra Bolero B6 Opt. Rugged and reliable MUV for all terrains.',
        images: ['https://images.pexels.com/photos/34968389/pexels-photo-34968389.jpeg'],
        sellerName: 'Harpreet Singh',
        sellerPhone: '+91 9789012367',
        sellerEmail: 'harpreet@example.com',
        userId: 'sample-user-29',
        createdAt: new Date('2024-12-14')
      },
      {
        brand: 'Hyundai',
        model: 'Alcazar',
        year: 2023,
        price: 1895000,
        fuelType: 'Diesel',
        transmission: 'Automatic',
        kmDriven: 9000,
        city: 'Noida',
        ownership: 'First Owner',
        description: 'Hyundai Alcazar Signature 7-seater. Premium 3-row SUV with all comfort features.',
        images: ['https://images.pexels.com/photos/28302529/pexels-photo-28302529.jpeg'],
        sellerName: 'Ankur Gupta',
        sellerPhone: '+91 9890123478',
        sellerEmail: 'ankur@example.com',
        userId: 'sample-user-30',
        createdAt: new Date('2024-12-20')
      }
    ];
    
    await carsCollection.insertMany(sampleCars);
    console.log('Sample cars data initialized');
  }
}

export async function GET(request) {
  const db = await connectDB();
  const { pathname, searchParams } = new URL(request.url);
  const path = pathname.replace('/api/', '');

  try {
    // Get all cars with filters
    if (path === 'cars') {
      await initializeSampleData(db);
      
      const brand = searchParams.get('brand');
      const minPrice = searchParams.get('minPrice');
      const maxPrice = searchParams.get('maxPrice');
      const year = searchParams.get('year');
      const fuelType = searchParams.get('fuelType');
      const city = searchParams.get('city');
      const search = searchParams.get('search');
      
      const query = {};
      if (brand) query.brand = brand;
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = parseInt(minPrice);
        if (maxPrice) query.price.$lte = parseInt(maxPrice);
      }
      if (year) query.year = parseInt(year);
      if (fuelType) query.fuelType = fuelType;
      if (city) query.city = city;
      if (search) {
        query.$or = [
          { brand: { $regex: search, $options: 'i' } },
          { model: { $regex: search, $options: 'i' } },
          { city: { $regex: search, $options: 'i' } }
        ];
      }
      
      const cars = await db.collection('cars')
        .find(query)
        .sort({ createdAt: -1 })
        .toArray();
      
      return NextResponse.json(cars);
    }
    
    // Get single car by ID
    if (path.startsWith('cars/')) {
      const id = path.split('/')[1];
      const car = await db.collection('cars').findOne({ _id: new ObjectId(id) });
      if (!car) {
        return NextResponse.json({ error: 'Car not found' }, { status: 404 });
      }
      return NextResponse.json(car);
    }
    
    // Get current user
    if (path === 'auth/me') {
      const user = verifyToken(request);
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const userData = await db.collection('users').findOne(
        { _id: new ObjectId(user.userId) },
        { projection: { password: 0 } }
      );
      return NextResponse.json(userData);
    }
    
    // Get user's cars
    if (path === 'cars/my') {
      const user = verifyToken(request);
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      const cars = await db.collection('cars')
        .find({ userId: user.userId })
        .sort({ createdAt: -1 })
        .toArray();
      return NextResponse.json(cars);
    }
    
    // Get filter options
    if (path === 'filters') {
      const brands = await db.collection('cars').distinct('brand');
      const cities = await db.collection('cars').distinct('city');
      const fuelTypes = await db.collection('cars').distinct('fuelType');
      const years = await db.collection('cars').distinct('year');
      
      return NextResponse.json({
        brands: brands.sort(),
        cities: cities.sort(),
        fuelTypes: fuelTypes.sort(),
        years: years.sort((a, b) => b - a)
      });
    }
    
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
  } catch (error) {
    console.error('GET Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  const db = await connectDB();
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/', '');
  
  try {
    const body = await request.json();
    
    // User registration
    if (path === 'auth/register') {
      const { name, email, password, phone } = body;
      
      if (!name || !email || !password) {
        return NextResponse.json({ error: 'All fields required' }, { status: 400 });
      }
      
      const existingUser = await db.collection('users').findOne({ email });
      if (existingUser) {
        return NextResponse.json({ error: 'Email already exists' }, { status: 400 });
      }
      
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.collection('users').insertOne({
        name,
        email,
        phone: phone || '',
        password: hashedPassword,
        createdAt: new Date()
      });
      
      const token = jwt.sign({ userId: result.insertedId.toString(), email }, JWT_SECRET, { expiresIn: '30d' });
      
      return NextResponse.json({ token, user: { id: result.insertedId, name, email } });
    }
    
    // User login
    if (path === 'auth/login') {
      const { email, password } = body;
      
      if (!email || !password) {
        return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
      }
      
      const user = await db.collection('users').findOne({ email });
      if (!user) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
      }
      
      const token = jwt.sign({ userId: user._id.toString(), email }, JWT_SECRET, { expiresIn: '30d' });
      
      return NextResponse.json({ token, user: { id: user._id, name: user.name, email: user.email } });
    }
    
    // Create new car listing
    if (path === 'cars') {
      const user = verifyToken(request);
      if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      
      const userData = await db.collection('users').findOne({ _id: new ObjectId(user.userId) });
      
      const carData = {
        ...body,
        userId: user.userId,
        sellerName: userData.name,
        sellerEmail: userData.email,
        sellerPhone: userData.phone || '',
        createdAt: new Date()
      };
      
      const result = await db.collection('cars').insertOne(carData);
      const newCar = await db.collection('cars').findOne({ _id: result.insertedId });
      
      return NextResponse.json(newCar);
    }
    
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
  } catch (error) {
    console.error('POST Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  const db = await connectDB();
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/', '');
  
  try {
    const user = verifyToken(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (path.startsWith('cars/')) {
      const id = path.split('/')[1];
      const body = await request.json();
      
      const car = await db.collection('cars').findOne({ _id: new ObjectId(id) });
      if (!car) {
        return NextResponse.json({ error: 'Car not found' }, { status: 404 });
      }
      
      if (car.userId !== user.userId) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
      
      const { userId, sellerName, sellerEmail, sellerPhone, createdAt, _id, ...updateData } = body;
      
      await db.collection('cars').updateOne(
        { _id: new ObjectId(id) },
        { $set: { ...updateData, updatedAt: new Date() } }
      );
      
      const updatedCar = await db.collection('cars').findOne({ _id: new ObjectId(id) });
      return NextResponse.json(updatedCar);
    }
    
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
  } catch (error) {
    console.error('PUT Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  const db = await connectDB();
  const { pathname } = new URL(request.url);
  const path = pathname.replace('/api/', '');
  
  try {
    const user = verifyToken(request);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    if (path.startsWith('cars/')) {
      const id = path.split('/')[1];
      
      const car = await db.collection('cars').findOne({ _id: new ObjectId(id) });
      if (!car) {
        return NextResponse.json({ error: 'Car not found' }, { status: 404 });
      }
      
      if (car.userId !== user.userId) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
      
      await db.collection('cars').deleteOne({ _id: new ObjectId(id) });
      return NextResponse.json({ message: 'Car deleted successfully' });
    }
    
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
    
  } catch (error) {
    console.error('DELETE Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}