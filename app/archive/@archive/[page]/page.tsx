import NewsList from '@/components/NewsList';
import { getNewsForYear } from '@/lib/news';

const FilteredNewsPage = async ({ params }: { params: Promise<{ page: string }> }) => {
    const { page: year } = await params;
    const news = getNewsForYear(year);

    return <NewsList news={news} />
}

export default FilteredNewsPage