import cars from '../src/data/cars.json';

export default function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

  const carUrls = cars.map((car) => ({
    url: `${baseUrl}/cars/${car.id || car._id}`,
    lastModified: car.updatedAt || car.createdAt || new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date().toISOString(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
  ];

  return [...staticPages, ...carUrls];
}
