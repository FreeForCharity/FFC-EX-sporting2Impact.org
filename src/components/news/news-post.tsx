import Image from 'next/image'
import SmartLink from '@/components/smart-link'
import type { NewsBlock, NewsPost as Post } from '@/data/news'
import { formatLongDay } from '@/lib/maryland-time'

function Block({ block }: { block: NewsBlock }) {
  if (typeof block === 'string') return <p>{block}</p>
  if ('list' in block) {
    return (
      <ul>
        {block.list.map(({ term, text }) => (
          <li key={term}>
            <strong>{term}:</strong> {text}
          </li>
        ))}
      </ul>
    )
  }
  return (
    <p>
      <strong>{block.lead}</strong> {block.text}
    </p>
  )
}

export default function NewsPost({ post }: { post: Post }) {
  const { image, link } = post
  return (
    <article id={post.slug} className="news-post">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className={image.logo ? 'news-logo' : 'news-picture'}
        />
      )}
      <p className="news-meta">
        <span className="news-tag">{post.tag}</span>
        <time dateTime={post.date}>{formatLongDay(post.date)}</time>
      </p>
      <h2>{post.title}</h2>
      {post.body.map((block, index) => (
        <Block key={index} block={block} />
      ))}
      {link && (
        <SmartLink href={link.url} className="more-link">
          {link.label} →
        </SmartLink>
      )}
    </article>
  )
}
