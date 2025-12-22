import { DUMMY_NEWS } from "@/dummy-news"
import Image from "next/image"
import { notFound } from "next/navigation"

const NewsDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params

    const newsSlug = slug
    const newsItem = DUMMY_NEWS.find(newsItem => newsItem.slug === newsSlug)

    if (!newsItem) {
        notFound() 
    }

    return (
        <article className="news-article">
            <header>
                <Image
                    src={`/images/news/${newsItem.image}`}
                    alt={newsItem.title}
                    width={120}
                    height={120}
                />
                <h1>{newsItem.title}</h1>
                <time dateTime={newsItem.date}>{newsItem.date}</time>
            </header>
            <p> {newsItem.content} </p>

        </article>

    )
}

export default NewsDetailPage