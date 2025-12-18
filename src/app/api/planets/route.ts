import {NextResponse} from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') ?? '1');
  const pageSize = parseInt(searchParams.get('pageSize') ?? '10');

  try {
    const response = await fetch('https://swapi.info/api/planets/');
    if (!response.ok) throw new Error('Failed to fetch from SWAPI');

    const allPlanets = await response.json();

    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    const paginatedPlanets = allPlanets.slice(startIndex, endIndex);

    return NextResponse.json({
      data: paginatedPlanets,
      total: allPlanets.length,
      totalPages: Math.ceil(allPlanets.length / pageSize),
      currentPage: page
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch planets' }, { status: 500 });
  }
}
